'use strict';
const cp=require('node:child_process'),path=require('node:path');
const helper=path.join(__dirname,'python_check.py');
function candidates(preferred){return [...(preferred?[{exe:preferred,args:[]}]:[]),...(process.platform==='win32'?[{exe:'py',args:['-3']},{exe:'python',args:[]}]:[{exe:'python3',args:[]},{exe:'python',args:[]}])];}
function invoke(c,text,timeout=4000){return new Promise(resolve=>{let p,done=false,stdout='',timer;const finish=x=>{if(done)return;done=true;clearTimeout(timer);resolve(x);};try{p=cp.spawn(c.exe,[...c.args,'-I','-S',helper],{cwd:__dirname,stdio:['pipe','pipe','ignore'],windowsHide:true,shell:false});}catch{return finish(null);}timer=setTimeout(()=>{p.kill();finish(null);},timeout);p.on('error',()=>finish(null));p.stdout.on('data',chunk=>{stdout+=chunk;if(stdout.length>1000000){p.kill();finish(null);}});p.on('close',code=>{if(code!==0)return finish(null);try{const parsed=JSON.parse(stdout);finish(Array.isArray(parsed.issues)?parsed:null);}catch{finish(null);}});p.stdin.on('error',()=>{});p.stdin.end(text,'utf8');});}
let last;
async function analyzePython(text,preferred){if(typeof text!=='string'||Buffer.byteLength(text)>600000)return null;const cs=candidates(preferred);if(last&&!preferred)cs.unshift(last);const tested=new Set();for(const c of cs){const key=JSON.stringify(c);if(tested.has(key))continue;tested.add(key);const r=await invoke(c,text);if(r){last=c;return {...r,interpreter:c};}}return null;}
module.exports={analyzePython,candidates,invoke};
