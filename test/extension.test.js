'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),Module=require('node:module');
// A narrow VS Code API fake verifies activation and command wiring; it is not an extension host.
test('activation, baseline capture, regression, dashboard, clear and disposal in mocked VS Code',async()=>{
 const cmds=new Map(),store=new Map(),registered=[];let diagnostics=[],html='',tree,status,notice=[],selectDashboard=false;const noop=()=>{},disposable=()=>({dispose:noop});
 class EventEmitter{constructor(){this.event=()=>disposable();}fire(){}dispose(){}}
 class TreeItem{constructor(label,state){this.label=label;this.collapsibleState=state;}}
 class ThemeIcon{constructor(name){this.id=name;}}class ThemeColor{constructor(id){this.id=id;}}
 const uri={scheme:'file',toString:()=> 'file:///workspace/main.py'};
 const api={EventEmitter,TreeItem,ThemeIcon,ThemeColor,StatusBarAlignment:{Left:1},OverviewRulerLane:{Right:4},ViewColumn:{One:1},FileDecoration:class{},
  languages:{getDiagnostics:()=>[[uri,diagnostics]],onDidChangeDiagnostics:disposable},
  workspace:{workspaceFolders:[{uri}],getWorkspaceFolder:()=>({uri}),asRelativePath:()=> 'main.py',getConfiguration:()=>({get:(_,fallback)=>fallback}),onDidChangeConfiguration:disposable,onDidChangeWorkspaceFolders:disposable,onDidChangeTextDocument:disposable,isTrusted:true},
  commands:{registerCommand:(name,fn)=>{cmds.set(name,fn);registered.push(name);return disposable();},executeCommand:async(name,...args)=>cmds.has(name)?cmds.get(name)(...args):undefined},
  window:{visibleTextEditors:[],createStatusBarItem:()=>status={show:noop,hide:noop,dispose:noop},createTextEditorDecorationType:disposable,createTreeView:(_,opt)=>{tree=opt.treeDataProvider;return disposable();},registerFileDecorationProvider:disposable,onDidChangeVisibleTextEditors:disposable,showInformationMessage:async(...args)=>{notice=args;if(selectDashboard&&args.includes('Open Dashboard'))return 'Open Dashboard';},showWarningMessage:async(...args)=>args.at(-1),showErrorMessage:async m=>{throw new Error(m);},createWebviewPanel:()=>({webview:{set html(s){html=s;},onDidReceiveMessage:disposable},onDidDispose:disposable,dispose:noop,reveal:noop})}
 };
 const original=Module._load;Module._load=function(id,...args){return id==='vscode'?api:original.call(this,id,...args);};let ext;try{ext=require('../extension');}finally{Module._load=original;}
 const context={subscriptions:[],workspaceState:{get:(k,fallback)=>store.has(k)?store.get(k):fallback,update:async(k,v)=>{store.set(k,v);}}};ext.activate(context);
 assert.match(status.text,/Set baseline/);assert.equal(tree.getChildren().length,0);assert.deepEqual([...registered].sort(),require('../package.json').contributes.commands.map(x=>x.command).sort());
 selectDashboard=true;await cmds.get('problemdelta.capture')();await new Promise(resolve=>setImmediate(resolve));assert.match(html,/ProblemDelta Dashboard/);selectDashboard=false;assert.deepEqual(store.get('problemdelta.baseline.v1').issues,[]);assert.match(notice[0],/Captured 0 diagnostics/);assert.equal(notice[1],'Open Dashboard');
 diagnostics=[{severity:0,range:{start:{line:1,character:0},end:{line:1,character:2}},message:'Unexpected indent',source:'Pylance'}];await cmds.get('problemdelta.refresh')();assert.match(status.text,/1E 0W/);assert.match(tree.getTreeItem(tree.getChildren()[0]).label,/New \(1\)/);
 await cmds.get('problemdelta.dashboard')();assert.match(html,/ProblemDelta Dashboard/);assert.match(html,/Unexpected indent|Indentation issues/);
 diagnostics=[];await cmds.get('problemdelta.refresh')();assert.match(status.text,/0E 0W/);await cmds.get('problemdelta.clear')();assert.equal(store.get('problemdelta.baseline.v1'),undefined);for(const x of context.subscriptions)x.dispose();
});
