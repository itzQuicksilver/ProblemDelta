'use strict';
const vscode=require('vscode');
const {compare,counts,report}=require('./core');
const STORAGE='problemdelta.baseline.v1';
const MAX=30000;
function collect() {
  const issues=[];
  for (const [uri, diagnostics] of vscode.languages.getDiagnostics()) {
    if (!vscode.workspace.getWorkspaceFolder(uri) || !['file','vscode-remote'].includes(uri.scheme)) continue;
    for(const d of diagnostics) {
      if(d.severity!==0 && d.severity!==1) continue;
      const code=typeof d.code==='object' && d.code!==null?d.code.value:d.code;
      issues.push({uri:uri.toString(),path:vscode.workspace.asRelativePath(uri,true),line:d.range.start.line,column:d.range.start.character,severity:d.severity,source:d.source||'',code:code===undefined?'':String(code),message:d.message});
    }
  }
  return issues;
}
function activate(context) {
  let baseline=context.workspaceState.get(STORAGE);
  let delta={added:[],gone:[],existing:[]};
  let timer, busy=false, disposed=false;
  const change=new vscode.EventEmitter();
  const settings=()=>vscode.workspace.getConfiguration('problemdelta');
  const warnings=()=>settings().get('includeWarnings',true);
  const status=vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Left,45);
  status.command='problemdelta.show'; status.name='ProblemDelta';
  const labels={added:'New',gone:'No longer reported',existing:'Existing'};
  const provider={
    onDidChangeTreeData:change.event,
    getChildren(node) {
      if(!baseline) return [];
      if(!node) return ['added','gone',...(settings().get('showExisting',false)?['existing']:[])].map(k=>({kind:'group',key:k}));
      if(node.kind==='group') {
        const files=new Map();
        for(const d of delta[node.key]) { if(!files.has(d.uri)) files.set(d.uri,{kind:'file',key:node.key,uri:d.uri,path:d.path,issues:[]}); files.get(d.uri).issues.push(d); }
        return [...files.values()];
      }
      if(node.kind==='file') return node.issues.map(d=>({kind:'issue',key:node.key,d}));
      return [];
    },
    getTreeItem(node) {
      if(node.kind==='group') {
        const items=delta[node.key]; const c=counts(items);
        const item=new vscode.TreeItem(`${labels[node.key]} (${items.length})`,items.length?(node.key==='added'?vscode.TreeItemCollapsibleState.Expanded:vscode.TreeItemCollapsibleState.Collapsed):vscode.TreeItemCollapsibleState.None);
        item.id='group:'+node.key;item.description=`${c.errors} errors · ${c.warnings} warnings`;
        item.iconPath=new vscode.ThemeIcon(node.key==='added'?(items.length?'diff-added':'check'):node.key==='gone'?'diff-removed':'history');
        item.tooltip=node.key==='gone'?'Previously reported, but not currently reported. May reflect language server coverage or refresh rather than an actual fix.':labels[node.key];return item;
      }
      if(node.kind==='file') {
        const item=new vscode.TreeItem(node.path,vscode.TreeItemCollapsibleState.Expanded);
        item.id=node.key+':'+node.uri;item.description=String(node.issues.length);item.iconPath=vscode.ThemeIcon.File;return item;
      }
      const d=node.d;
      const item=new vscode.TreeItem(d.message.replace(/\s+/g,' '),vscode.TreeItemCollapsibleState.None);
      item.description=`${d.line+1}:${d.column+1}${d.source?' · '+d.source:''}${d.code?' '+d.code:''}`;
      item.tooltip=`${d.path}:${d.line+1}:${d.column+1}\n${d.message}${node.key==='gone'?'\nHistorical location; may have moved.':''}`;
      item.iconPath=new vscode.ThemeIcon(node.key==='gone'?'history':d.severity===0?'error':'warning',node.key==='gone'?undefined:new vscode.ThemeColor(d.severity===0?'problemsErrorIcon.foreground':'problemsWarningIcon.foreground'));
      if(node.key!=='gone') item.command={command:'problemdelta.open',title:'Open Problem',arguments:[d]};
      return item;
    }
  };
  const view=vscode.window.createTreeView('problemdelta.results',{treeDataProvider:provider,showCollapseAll:true});
  function refresh() {
    if(disposed) return;
    if(timer){clearTimeout(timer);timer=undefined;}
    if(!vscode.workspace.workspaceFolders?.length){status.hide();return;}
    status.show();status.backgroundColor=undefined;
    if(!baseline) {
      status.text='$(bookmark) ProblemDelta: Set baseline';status.tooltip='Capture diagnostics before editing';status.command='problemdelta.capture';view.description=undefined;view.message=undefined;view.badge=undefined;
    } else {
      delta=compare(baseline.issues,collect(),warnings());const c=counts(delta.added);
      status.text=`$(diff-added) ${c.errors}E ${c.warnings}W · Delta`;
      status.tooltip=`ProblemDelta: ${c.errors} new errors, ${c.warnings} new warnings. ${delta.gone.length} no longer reported. Click to review. Not a full build.`;
      if(c.errors)status.backgroundColor=new vscode.ThemeColor('statusBarItem.errorBackground');
      status.command='problemdelta.show';view.description=new Date(baseline.at).toLocaleString();
      view.message=`${delta.added.length} new · ${delta.gone.length} no longer reported · ${delta.existing.length} existing. Editor diagnostics only.`;
      view.badge=delta.added.length?{value:delta.added.length,tooltip:'New reported diagnostics'}:undefined;
    }
    change.fire(undefined);
  }
  function schedule(){if(timer)clearTimeout(timer);timer=setTimeout(refresh,Math.min(3000,Math.max(100,settings().get('refreshDelay',400))));}
  async function capture(){
    if(busy)return;busy=true;
    try {
      if(!vscode.workspace.workspaceFolders?.length){vscode.window.showInformationMessage('ProblemDelta: Open a workspace folder first.');return;}
      if(baseline && await vscode.window.showWarningMessage('Replace the current ProblemDelta baseline? Existing comparison history will be lost.',{modal:true},'Replace')!=='Replace')return;
      const issues=collect();
      if(issues.length>MAX){vscode.window.showWarningMessage(`ProblemDelta: ${issues.length} diagnostics exceeds the ${MAX} baseline limit. Baseline unchanged.`);return;}
      if(!issues.length && await vscode.window.showWarningMessage('No errors or warnings are currently reported. Language servers may still be loading. Capture an empty baseline?',{modal:true},'Capture empty baseline')!=='Capture empty baseline')return;
      const next={at:new Date().toISOString(),issues};
      await context.workspaceState.update(STORAGE,next);baseline=next;
      await vscode.commands.executeCommand('setContext','problemdelta.hasBaseline',true);refresh();
      vscode.window.showInformationMessage(`ProblemDelta: Captured ${issues.length} diagnostics.`);
    }catch(e){vscode.window.showErrorMessage('ProblemDelta: Could not save baseline.');}finally{busy=false;}
  }
  async function clear(){
    if(!baseline||busy)return;busy=true;
    try{if(await vscode.window.showWarningMessage('Delete the saved ProblemDelta baseline?',{modal:true},'Clear')!=='Clear')return;
      await context.workspaceState.update(STORAGE,undefined);baseline=undefined;await vscode.commands.executeCommand('setContext','problemdelta.hasBaseline',false);refresh();
    }catch(e){vscode.window.showErrorMessage('ProblemDelta: Could not clear baseline.');}finally{busy=false;}
  }
  async function copy(){
    if(!baseline){vscode.window.showInformationMessage('ProblemDelta: Capture a baseline first.');return;}
    refresh();
    if(await vscode.window.showWarningMessage('Copy new diagnostic messages and relative paths? Messages may contain sensitive code or data. Review before sharing.','Copy report')!=='Copy report')return;
    if(!baseline)return;refresh();
    try{await vscode.env.clipboard.writeText(report(baseline,delta,warnings()));vscode.window.showInformationMessage('ProblemDelta: Regression report copied.');}catch(e){vscode.window.showErrorMessage('ProblemDelta: Could not copy report.');}
  }
  async function open(d){
    if(!d||typeof d.uri!=='string')return;
    try{const uri=vscode.Uri.parse(d.uri);if(!vscode.workspace.getWorkspaceFolder(uri))return;const doc=await vscode.workspace.openTextDocument(uri);const p=doc.validatePosition(new vscode.Position(d.line,d.column));const editor=await vscode.window.showTextDocument(doc);editor.selection=new vscode.Selection(p,p);editor.revealRange(new vscode.Range(p,p),vscode.TextEditorRevealType.InCenterIfOutsideViewport);}catch(e){vscode.window.showWarningMessage('ProblemDelta: File is no longer available.');}
  }
  context.subscriptions.push(change,status,view,{dispose(){disposed=true;if(timer)clearTimeout(timer);}},
    vscode.commands.registerCommand('problemdelta.capture',capture),vscode.commands.registerCommand('problemdelta.clear',clear),vscode.commands.registerCommand('problemdelta.copy',copy),vscode.commands.registerCommand('problemdelta.open',open),vscode.commands.registerCommand('problemdelta.refresh',refresh),vscode.commands.registerCommand('problemdelta.show',()=>{refresh();return vscode.commands.executeCommand('problemdelta.results.focus');}),
    vscode.languages.onDidChangeDiagnostics(schedule),vscode.workspace.onDidChangeConfiguration(e=>{if(e.affectsConfiguration('problemdelta'))refresh();}),vscode.workspace.onDidChangeWorkspaceFolders(refresh));
  vscode.commands.executeCommand('setContext','problemdelta.hasBaseline',Boolean(baseline));refresh();
}
function deactivate(){}
module.exports={activate,deactivate};
