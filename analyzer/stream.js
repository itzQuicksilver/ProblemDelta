'use strict';
// Read only output passed to us by a supported shell execution or an explicitly managed run.
// Retain a bounded in-memory tail; split chunks and ANSI sequences are parsed together.
class Stream {
 constructor(parse,emit){this.parse=parse;this.emit=emit;this.text='';this.seen=new Map();this.finished=false;this.last='';}
 append(chunk){if(this.finished)return;this.text=(this.text+String(chunk)).slice(-150000);const end=this.text.lastIndexOf('\n');if(end>=0)this.inspect(this.text.slice(0,end+1),undefined,false);}
 inspect(text,exit,final){for(const d of this.parse(text,exit)){const id=JSON.stringify([d.file||'',d.line??-1,d.code||'',d.baseMessage||d.message]);if(this.seen.get(id)===d.message&&!final)continue;this.seen.set(id,d.message);this.emit(d,final);}}
 finish(exit){if(this.finished)return;this.finished=true;this.inspect(this.text,exit,true);this.text='';this.seen.clear();}
}
module.exports={Stream};
