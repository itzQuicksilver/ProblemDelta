'use strict';
const {compare,counts}=require('./core');
const rules=[
 [/unexpected indent|unindent does not match|indentationerror|expected an indented block|inconsistent use of tabs/i,'Indentation','The spacing at the beginning of a line does not match the surrounding code structure.','Check the previous block and align the line with statements in the same block. Python requires indentation after a colon.'],
 [/undefined variable|not defined|cannot find name|undeclared|reportundefinedvariable/i,'Unknown name','The program refers to a name that the checker cannot find.','Check its spelling, define it before use, or import it from the correct module.'],
 [/no module named|import.*could not be resolved|cannot find module|module not found|modulenotfounderror|reportmissingimports|unresolved import/i,'Dependency or import','The checker cannot locate the requested module.','Check the import spelling, selected interpreter or environment, and whether the dependency is installed.'],
 [/trailing whitespace|trailing spaces|no-trailing-spaces/i,'Whitespace','There are extra spaces at the end of the line.','Remove only the unwanted trailing spaces, if they are not part of a string.'],
 [/semicolon|';' expected|missing ;/i,'Missing punctuation','The checker expects a statement separator or other punctuation.','Check the preceding statement and add a semicolon only if the language and statement require one.'],
 [/type.*(assign|mismatch|incompatible)|not assignable|argument of type|typeerror/i,'Type mismatch','A value has a different type from the one the code expects.','Check the required type and the value you are passing. Convert or validate it if appropriate.'],
 [/syntaxerror|syntax error|unexpected token|invalid syntax|expected.*[)\]}]/i,'Syntax','The checker cannot understand the structure of the code.','Check the indicated line and preceding lines for missing punctuation, brackets, quotes or incorrect syntax.'],
 [/unused|never read|never used/i,'Unused code','A name or value is defined but the checker does not see it being used.','Check whether you intended to use it. Remove it only if it is genuinely unnecessary.'],
 [/division by zero|zerodivisionerror/i,'Division by zero','The program attempted to divide by zero.','Check the denominator and handle zero before dividing.'],
 [/indexerror|out of bounds|index out of range/i,'Index error','The requested position may not exist in the collection.','Check the collection length and index before accessing it.']
];
function explain(d){const r=rules.find(r=>r[0].test(`${d.message} ${d.code||''}`));return r?{category:r[1],why:r[2],how:r[3],matched:true}:{category:'Other diagnostic',why:'A language tool reported a problem at this location. No specific offline explanation matched.',how:'Read the original message, inspect the nearby code and use your language tool’s documentation or quick fixes.',matched:false};}
function prompt(d,language,context=''){const e=explain(d);return [`I am debugging a ${language||'software'} project. A diagnostic is newly reported relative to my saved baseline.`,`File: ${d.path}`,`Line: ${d.line+1}, column: ${d.column+1}`,`Severity: ${d.severity===0?'Error':'Warning'}`,`Diagnostic: ${d.message}`,`Provider: ${d.source||'unknown'} ${d.code||''}`,`Possible category: ${e.category}`,context?`\nRelevant code (review for secrets):\n${context}`:'','Explain the cause in plain English, propose the smallest safe fix, and state how to verify it. Do not change unrelated code or assume the diagnostic is necessarily correct.'].filter(Boolean).join('\n');}
function safeFix(d,lines,language){
 const text=lines[d.line];if(typeof text!=='string')return null;
 // A deliberately narrow standalone Python case; refuse ambiguous surroundings.
 const simple=/^(?:print\((?:"[^"\\]*"|'[^'\\]*'|\d+)\)|[A-Za-z_]\w*\s*=\s*\d+)\s*$/;
 if(language==='python' && /unexpected indent/i.test(d.message) && /^[ \t]+/.test(text) && simple.test(text.trimStart())){
  const prior=lines.slice(0,d.line).filter(x=>x.trim()&&!/^\s*#/.test(x));
  const next=lines.slice(d.line+1).find(x=>x.trim()&&!/^\s*#/.test(x));
  if(prior.every(x=>simple.test(x)) && (!next||simple.test(next))) return {line:d.line,start:0,end:text.match(/^[ \t]+/)[0].length,replacement:'',label:'Remove unexpected leading indentation'};
 }
 // Other fixes are delegated to existing language-provider code actions and reviewed before application.
 return null;
}
function summary(items){const c=counts(items);return {...c,indentation:items.filter(d=>explain(d).category==='Indentation').length,dependencies:items.filter(d=>explain(d).category==='Dependency or import').length};}
function snapshot(previous,current,at,reason){const diff=compare(previous,current);return {at,reason,added:diff.added.length,gone:diff.gone.length,errors:counts(current).errors,warnings:counts(current).warnings,files:[...new Set([...diff.added,...diff.gone].map(d=>d.path))].slice(0,12)};}
function terminal(text){
 const plain=String(text).replace(/\x1b\[[0-?]*[ -/]*[@-~]/g,'');const results=[];let frame='';
 for(const line of plain.split(/\r?\n/)){const t=line.trim();if(!t||t.length>2000)continue;let type;
  if(/^Traceback \(most recent call last\):/.test(t)){frame='';continue;}
  if(/^File "[^"\n]+", line \d+/.test(t)){frame=t;continue;}
  if(/^at\s+.+:\d+:\d+\)?$/.test(t)){const last=results.at(-1);if(last?.type==='Runtime / build'&&!last.frame)last.frame=t;continue;}
  if(/(?:ModuleNotFoundError|Cannot find module|ERR_MODULE_NOT_FOUND|No module named|could not resolve dependency|ERESOLVE)/i.test(t))type='Dependency';
  else if(/^(?:FAILED\s+\S+|FAIL\s+\S+|not ok\s+\d+|✗\s+|×\s+)/.test(t))type='Test failure';
  else if(/(?:^|\s)(?:(?:[A-Z]\w*)?(?:Error|Exception):|panic:|error\[E\d+\]:|error TS\d+:)/.test(t))type='Runtime / build';
  if(type){if(!results.some(x=>x.type===type&&x.message===t))results.push({type,message:t,...(frame&&type!=='Test failure'?{frame}:{})});frame='';}
  if(results.length>=100)break;
 }return results;
}
function newTerminal(before,after){const old=new Set(before.map(x=>x.type+'\0'+x.message));return after.filter(x=>!old.has(x.type+'\0'+x.message));}
module.exports={explain,prompt,safeFix,summary,snapshot,terminal,newTerminal};
