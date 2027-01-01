'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),cp=require('node:child_process'),A=require('../intelligence'),Python=require('../analyzer/runner'),{Stream}=require('../analyzer/stream'),{createManagedTerminal}=require('../analyzer/managed');
const positive=[
 ['undefined argument','import math\nmath.sqrt(missing_value)','PD-NAME'],
 ['invalid standard member','import math as m\nm.squrt(9)','PD-PY-ATTRIBUTE','sqrt'],
 ['misspelled keyword','improt math\nprint(math.pi)','PD-PY-KEYWORD','import'],
 ['function scope typo','def calculate(amount):\n    return amuont * 2','PD-NAME','amount'],
 ['class method unknown','class A:\n    def f(self):\n        return unbound_name','PD-NAME'],
 ['builtin typo','pritn("hello")','PD-NAME','print'],
 ['missing colon','def example(x)\n    return x','PD-PY-COLON',':'],
 ['invalid indentation','if True:\nprint(1)','PD-PY-SYNTAX'],
 ['unclosed expression','print("hello"','PD-PY-SYNTAX'],
 ['literal divisor','x=3//0','PD-DIVZERO'],
 ['literal sequence index','x=[1,2][5]','PD-PY-INDEX'],
 ['literal dictionary key','x={"a":1}["b"]','PD-PY-KEY'],
 ['invalid conversion','int("abc")','PD-PY-CONVERSION'],
 ['literal addition mismatch','x="total"+5','PD-PY-TYPE'],
 ['invalid argument count','import random\nrandom.randint(1)','PD-PY-ARGUMENTS'],
 ['invalid math domain','import math\nmath.sqrt(-2)','PD-PY-DOMAIN'],
 ['invalid sleep argument','import time\ntime.sleep("long")','PD-PY-ARGUMENT-TYPE'],
 ['list method typo','items=[]\nitems.apend(1)','PD-PY-ATTRIBUTE','append'],
 ['from import typo','from math import squrt','PD-PY-IMPORT','sqrt'],
 ['use before assignment','print(total)\ntotal=5','PD-PY-BEFORE-ASSIGN']
];
for(const [label,source,code,replacement] of positive)test('Python parser: '+label,async()=>{const r=await Python.analyzePython(source);assert.ok(r,'Python interpreter required for full test suite');const d=r.issues.find(x=>x.code===code);assert.ok(d,JSON.stringify(r.issues));if(replacement!==undefined)assert.ok(A.suggestions(d,source,'python').some(f=>f.replacement===replacement),JSON.stringify(A.suggestions(d,source,'python')));});
for(const [label,source] of [
 ['valid imports and methods','import math as m\nfrom time import sleep\nprint(m.sqrt(9))\nsleep(0)'],
 ['valid function and closure','def outer(a):\n    def inner(b):\n        return a+b\n    return inner(1)\nprint(outer(3))'],
 ['valid comprehension','nums=[n*2 for n in range(5)]\nprint(nums)'],
 ['valid third-party member','import unknown_package\nunknown_package.custom_member(1)'],
 ['valid shadowed built-in','def int(value):\n    return value\nint("abc")'],
 ['valid module name in comments and strings','import math\n# math.squrt(4)\nprint("math.squrt(4)")'],
 ['valid wildcard import','from some_module import *\nfoo()'],
 ['valid dynamically assigned receiver','import math\nmath=custom_factory()\nmath.some_method()'],
 ['valid globals declared in enclosing scope','def f():\n    return item\nitem=2\nprint(f())']
])test('Python no false typo report: '+label,async()=>{const r=await Python.analyzePython(source);assert.ok(r);const unexpected=r.issues.filter(d=>!(label==='valid dynamically assigned receiver'&&d.message.includes('custom_factory')));assert.deepEqual(unexpected,[],JSON.stringify(unexpected));});
const native={kind:'runtime',message:"AttributeError: module 'math' has no attribute 'squrt'. Did you mean: 'sqrt'?",line:2,column:0,severity:0,language:'python'};const code='import math\nprint(math.sqrt(4))\nprint(math.squrt(9))';
test('runtime suggested spelling produces exact source edit and specific explanation',()=>{const fix=A.suggestions(native,code,'python').find(x=>x.replacement==='sqrt');assert.ok(fix);assert.equal(code.split('\n')[2].slice(fix.start,fix.end),'squrt');const e=A.explain(native,code,'python');assert.match(e.why,/squrt/);assert.match(e.why,/sqrt/);assert.ok(e.steps.some(s=>s.includes('Nearby source')));assert.ok(!e.why.includes('different type'));});
test('no stale runtime suggestion if token no longer present',()=>assert.deepEqual(A.suggestions(native,code.replace('squrt','sqrt'),'python'),[]));
test('no fix if diagnostic name occurs only in a string/comment',()=>assert.deepEqual(A.suggestions(native,'import math\nprint(1)\nprint("math.squrt(9)") # math.squrt(9)','python'),[]));
test('compiler native name suggestion is an actionable edit',()=>{const d={kind:'runtime',language:'cpp',line:0,message:"main.cpp:1:6: error: 'coutt' was not declared in this scope; did you mean 'cout'?"};const f=A.suggestions(d,'std::coutt << 1;','cpp');assert.ok(f.some(x=>x.replacement==='cout'));});
test('native traceback and prediction correlate on same member without losing runtime evidence',()=>{const pred={...native,kind:'predicted',source:'ProblemDelta',message:"Potential AttributeError: math has no known member 'squrt'. Did you mean 'sqrt'?",uri:'file:///sample/demo.py',severity:1};const runtime={...native,uri:pred.uri,exitCode:1};const rows=A.correlate([pred,runtime]);assert.equal(rows.length,1);assert.equal(rows[0].kind,'runtime');assert.ok(rows[0].sources.includes('predicted'));assert.match(rows[0].runtimeEvidence,/sqrt/);});
test('split terminal chunks yield an error before execution exits and final exit evidence',()=>{const a=[],stream=new Stream(A.terminal,(d,final)=>a.push({d,final}));stream.append('Traceback (most recent call last):\n  File "C:\\demo\\main.py", line 7, in <module>\n');stream.append('AttributeError: module \'math\' has no attr');assert.equal(a.length,0);stream.append("ibute 'squrt'. Did you mean: 'sqrt'?\n");assert.equal(a.length,1);assert.equal(a[0].d.line,6);assert.equal(a[0].final,false);stream.finish(1);assert.equal(a.at(-1).d.exitCode,1);assert.equal(a.at(-1).final,true);});
test('successful stream emits no failure',()=>{const a=[],s=new Stream(A.terminal,x=>a.push(x));s.append('All checks complete\n');s.finish(0);assert.deepEqual(a,[])});
test('JS/TS checker identifies name, property, argument and type errors using bundled declarations',async()=>{const {check}=require('../analyzer/js-worker');const issues=await check('const total = 1; console.lgo(total); console.log(totla); Math.sqrt("no");','javascript');assert.ok(issues);for(const needle of ['lgo','totla','string'])assert.ok(issues.some(d=>d.message.includes(needle)),JSON.stringify(issues));const d=issues.find(d=>d.message.includes('lgo'));assert.ok(A.suggestions(d,'const total = 1; console.lgo(total); console.log(totla); Math.sqrt("no");','javascript').some(f=>f.replacement==='log'));const good=await check('const total = 1; console.log(total); Math.sqrt(4);','javascript');assert.deepEqual(good,[]);});
test('managed terminal real subprocess captures output without clipboard or shell integration',async()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'pd-test-'));const source=path.join(dir,'demo.py');fs.writeFileSync(source,'import math\nmath.squrt(9)\n');const events=[],output=[];const r=await Python.analyzePython('');assert.ok(r?.interpreter);class E{constructor(){this.listeners=[];this.event=cb=>{this.listeners.push(cb);return{dispose(){}}};}fire(x){this.listeners.forEach(cb=>cb(x));}}let terminal;try{const exit=await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>{terminal?.close();reject(Error('managed run timeout'));},10000);const stream=new Stream(A.terminal,(d,final)=>events.push({d,final}));terminal=createManagedTerminal({EventEmitter:E},{exe:r.interpreter.exe,args:[...r.interpreter.args,'-u',source],cwd:dir,stream,done(code){clearTimeout(timeout);resolve(code)}});terminal.onDidWrite(s=>output.push(s));terminal.open();});assert.equal(exit,1);assert.ok(output.join('').includes('AttributeError'));assert.ok(events.some(e=>e.d.file===source&&e.d.line===1&&e.d.message.includes('squrt')));}finally{fs.rmSync(dir,{recursive:true,force:true});}});
test('javac multi-line diagnostic supplies exact member correction',()=>{const out=A.terminal('Main.java:3: error: cannot find symbol\n System.out.pritnln("hello");\n ^\n symbol: method pritnln(String)\n location: variable out of type PrintStream',1);assert.equal(out.length,1);assert.match(out[0].message,/symbol: method/);const d={...out[0],line:0,language:'java'};assert.ok(A.suggestions(d,'System.out.pritnln("hello");','java').some(f=>f.replacement==='println'));});
test('Go compiler undefined standard member supplies source correction',()=>{const d={...A.terminal('main.go:2:5: undefined: fmt.Prinln',1)[0],line:0,language:'go'};assert.ok(A.suggestions(d,'fmt.Prinln("hello")','go').some(f=>f.replacement==='Println'));});
test('compiler warnings are not classified as fatal failures',()=>{const d=A.terminal('sample.c:3:1: warning: unused variable x',0)[0];assert.equal(d.severity,1);assert.equal(A.impact(d),'Medium');});
test('enriched streaming compiler diagnostic updates its stable base message',()=>{const a=[],s=new Stream(A.terminal,d=>a.push(d));s.append('Main.java:3: error: cannot find symbol\n');s.append(' symbol: method pritnln(String)\n location: variable out of type PrintStream\n');assert.equal(a.length,2);assert.equal(a[0].baseMessage,a[1].baseMessage);assert.match(a[1].message,/PrintStream/);});
test('protected dotenv shell config and direnv path are excluded',()=>{const p=require('../privacy');assert.ok(p.sensitivePath('/demo/.envrc'));assert.ok(p.sensitivePath('/demo/.direnv/cache'));});
