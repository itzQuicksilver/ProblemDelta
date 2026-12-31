'use strict';

// Diagnostic identity deliberately excludes position so inserted lines do not
// turn existing errors into new ones. Duplicate identities are a multiset.
function key(d) {
  return JSON.stringify([d.uri, d.severity, d.source || '', d.code || '', d.message]);
}
function locationOrder(a,b) { return a.line-b.line || a.column-b.column; }
function sortIssues(a,b) {
  return a.severity-b.severity || a.path.localeCompare(b.path) || locationOrder(a,b) || a.message.localeCompare(b.message);
}
function groups(items) {
  const map = new Map();
  for (const d of items) { const k=key(d); if (!map.has(k)) map.set(k,[]); map.get(k).push(d); }
  return map;
}
function compare(before, after, includeWarnings=true) {
  const allowed = d => d.severity === 0 || (includeWarnings && d.severity === 1);
  const old=groups(before.filter(allowed)), now=groups(after.filter(allowed));
  const added=[], gone=[], existing=[];
  for (const k of new Set([...old.keys(),...now.keys()])) {
    const a=[...(old.get(k)||[])].sort(locationOrder), b=[...(now.get(k)||[])].sort(locationOrder);
    // Pair closest positions if counts differ. Equal counts avoid a quadratic
    // scan for the common case; cap duplicate matching work for large groups.
    if(a.length===b.length) { existing.push(...b); continue; }
    const smaller=a.length<b.length?a:b, larger=a.length<b.length?b:a;
    if (smaller.length * larger.length > 100000) {
      existing.push(...b.slice(0,Math.min(a.length,b.length)));
      added.push(...b.slice(a.length)); gone.push(...a.slice(b.length)); continue;
    }
    const available=[...larger];
    for (const d of smaller) {
      let best=0, distance=Infinity;
      for(let i=0;i<available.length;i++) {
        const diff=Math.abs(d.line-available[i].line)*100000+Math.abs(d.column-available[i].column);
        if(diff<distance){best=i;distance=diff;}
      }
      const matched=available.splice(best,1)[0];
      existing.push(a.length<b.length?matched:d);
    }
    if(a.length<b.length) added.push(...available); else gone.push(...available);
  }
  return {added:added.sort(sortIssues), gone:gone.sort(sortIssues), existing:existing.sort(sortIssues)};
}
function counts(items) { return {errors:items.filter(d=>d.severity===0).length,warnings:items.filter(d=>d.severity===1).length}; }
function report(baseline, delta, includeWarnings=true, limit=100) {
  const c=counts(delta.added);
  const lines=['# ProblemDelta — diagnostic comparison','',`Baseline: ${baseline.at}`,`Scope: workspace diagnostics (${includeWarnings?'errors and warnings':'errors only'})`,'',`New: ${c.errors} error(s), ${c.warnings} warning(s).`,`No longer reported: ${delta.gone.length}. Existing: ${delta.existing.length}.`,'','## New diagnostics'];
  if(!delta.added.length) lines.push('None reported.');
  const clean=s=>String(s).replace(/[\r\n\t]+/g,' ').replace(/[\x00-\x1f\x7f]/g,'').replace(/([\\`*_\[\]<>])/g,'\\$1');
  for(const d of delta.added.slice(0,limit)) lines.push(`- ${d.severity===0?'Error':'Warning'} — ${clean(d.path)}:${d.line+1}:${d.column+1} — ${clean(d.message)}${d.source||d.code?` (${clean([d.source,d.code].filter(Boolean).join(' / '))})`:''}`);
  if(delta.added.length>limit) lines.push(`- ${delta.added.length-limit} more not included.`);
  lines.push('','Review new diagnostics first. Existing diagnostics were present at baseline.','This is a comparison of reported editor diagnostics, not a full build or test result. No longer reported does not necessarily mean fixed.');
  return lines.join('\n');
}
module.exports={compare,counts,report,key};
