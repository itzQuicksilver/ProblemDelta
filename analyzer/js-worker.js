'use strict';
const {Worker,isMainThread,parentPort,workerData}=require('node:worker_threads');
if(!isMainThread){try{parentPort.postMessage(require('./jscheck').check(workerData.text,workerData.language));}catch{parentPort.postMessage(null);}}
function check(text,language){if(text.length>120000)return Promise.resolve([]);return new Promise(resolve=>{let w,done=false,t;const finish=r=>{if(done)return;done=true;clearTimeout(t);w?.terminate().catch(()=>{});resolve(r);};try{w=new Worker(__filename,{workerData:{text,language},resourceLimits:{maxOldGenerationSizeMb:192,maxYoungGenerationSizeMb:32}});}catch{return finish(null);}t=setTimeout(()=>finish(null),5000);w.once('message',finish);w.once('error',()=>finish(null));w.once('exit',()=>finish(null));});}
module.exports={check};
