'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),A=require('../intelligence'),C=require('../core'),rules=require('../rules'),config=require('../config');
const example='price = 12\nquantity = 2\nsubtotal = price * quantity\nprint(subtotl)';
const issue=(message,extra={})=>({uri:'file:///p/order.py',path:'order.py',line:3,column:22,severity:0,source:'Pylance',code:'',kind:'editor',message,...extra});
test('Name typo prediction and two reviewable corrections',()=>{const d=A.predict(example,'python').find(x=>x.code==='PD-NAME');assert.ok(d);assert.equal(d.line,3);const fixes=A.suggestions(d,example,'python');assert.equal(fixes.length,2);assert.ok(fixes.some(x=>x.replacement==='subtotal'));assert.ok(fixes.some(x=>x.replacement==='subtotl'));assert.equal(A.predict(example.replace('subtotal','subtotl'),'python').length,0);});
test('avoid name predictions for complex scope or unrelated unknown names',()=>{assert.equal(A.predict('def f():\n    print(subtotl)\nsubtotal=1','python').filter(d=>d.code==='PD-NAME').length,0);assert.equal(A.predict('x=1\nprint(unrelated)','python').filter(d=>d.code==='PD-NAME').length,0);});
test('no source edit when a typo candidate already exists',()=>assert.equal(A.suggestions(issue("name 'subtotl' is not defined"),example.replace('subtotal','subtotl'),'python').length,0));
test('Python traceback file and exact line',()=>{const d=A.terminal('Traceback (most recent call last):\n  File "C:\\foo.py", line 24, in <module>\nNameError: name \'subtotl\' is not defined. Did you mean: \'subtotal\'?',1)[0];assert.equal(d.file,'C:\\foo.py');assert.equal(d.line,23);assert.equal(A.impact(d),'Critical');assert.equal(A.explain(d).category,'python-name');});
for(const [name,log,category,file] of [
['Node','TypeError: Cannot read properties of undefined (reading x)\n at fn (C:\\foo.js:10:2)','null','C:\\foo.js'],
['Rust','error[E0382]: use of moved value: `x`\n --> src/main.rs:12:4','rust-move','src/main.rs'],
['Go','main.go:10:2: undefined: x','java-symbol','main.go'],
['MSVC','C:\\foo.cpp(12,4): error C2065: undeclared identifier','python-name','C:\\foo.cpp'],
['Java','java.lang.NullPointerException: x\n at pkg.Foo.main(Foo.java:2)','null','Foo.java'],
['GCC','main.c:5:2: error: incompatible types','type','main.c'],
['pytest','FAILED tests/test_main.py::test_it','test',undefined],
['npm','npm ERR! code ERESOLVE','dependency-version',undefined],
['C#','Main.cs(5,2): error CS0103: The name x does not exist','java-symbol','Main.cs'],
['PHP','PHP Fatal error: Uncaught Error: Call to undefined method Foo::bar()','attribute',undefined],
['Ruby','NoMethodError: undefined method foo','attribute',undefined],
['Dart','Unhandled exception: LateInitializationError: Field x has not been initialized','dart-late',undefined],
['SQL','ERROR: relation "missing" does not exist','sql-table',undefined]])test(name+' runtime pattern',()=>{const d=A.terminal(log,1)[0];assert.ok(d);assert.equal(A.explain(d).category,category);if(file)assert.equal(d.file,file);});
test('successful normal output not classified',()=>assert.deepEqual(A.terminal('Hello world\nDone',0),[]));
test('unmatched nonzero exit still visible',()=>assert.equal(A.terminal('unknown failure text',7)[0].code,'PD-EXIT'));
test('ANSI stripped and secrets redacted',()=>{const d=A.terminal('\x1b[31mError: password=hunter2\x1b[0m',1)[0];assert.ok(!d.message.includes('hunter2'));assert.ok(!d.message.includes('\x1b'));});
test('source-specific AI prompt includes evidence, causes and verification',()=>{const d=issue("name 'subtotl' is not defined",{kind:'runtime',exitCode:1,frame:'order.py:4',detail:'Similar declaration subtotal'});const p=A.prompt(d,'python',{full:example,snippet:'subtotal = 1\nprint(subtotl)'},[issue('NameError')]);for(const s of ['subtotl','subtotal','Exit code: 1','Stack frame','Probable cause','Verification','Related observed issues','User-approved nearby source'])assert.ok(p.includes(s),s);assert.ok(!A.prompt(d,'python').includes('User-approved nearby source'));});
test('strict JSON syntax and duplicates',()=>{assert.ok(A.predict('{"a":1,}','json').some(d=>d.code==='PD-JSON'));assert.ok(A.predict('{"a":1,"a":2}','json').some(d=>d.code==='PD-JSON-DUP'));assert.equal(A.predict('{"a":1,"b":{"a":2}}','json').length,0);});
test('strict JSON fix validates exact edit',()=>{const text='{"a":1,}';const d=A.predict(text,'json')[0];assert.ok(A.suggestions(d,text,'json').some(f=>f.replacement===''));});
for(const [language,text,code] of [['javascript','const a = ;','TS1109'],['typescript','const a: = 1;','TS1110'],['python','if True\n    print(1)','PD-PY-COLON'],['python','x = 12 / 0','PD-DIVZERO'],['javascript','const x = null;\nx.length;','PD-NULL'],['css','width: 10;','PD-CSS-UNIT'],['html','<br></br>','PD-HTML-VOID'],['yaml','\tfoo: yes','PD-YAML-TAB'],['yaml','foo: 1\nfoo: 2','PD-YAML-DUP'],['sql','SELECT FROM t;','PD-SQL-SELECT']])test(language+' local prediction '+code,()=>assert.ok(A.predict(text,language).some(x=>x.code===code)));
test('language provider diagnostic categories cover representative cases',()=>{for(const [m,c] of [['UnboundLocalError: x','unbound-local'],['UnicodeDecodeError','unicode'],['E0502 cannot borrow','rust-borrow'],['CS0161 not all code paths return','return'],['TS2769 No overload matches this call','ts-overload'],['RenderFlex overflowed','dart-overflow'],['FrozenError: frozen','ruby-frozen'],['duplicate JSON key','json-duplicate'],['unknown column','sql-column'],['EADDRINUSE','address']])assert.equal(A.explain(issue(m)).category,c,m);assert.ok(rules.length>=100);assert.equal(new Set(rules.map(r=>r.id)).size,rules.length);});
test('unknown error remains explainable without invented fix',()=>{const d=issue('QZX99 unusual event');assert.equal(A.explain(d).matched,false);assert.deepEqual(A.suggestions(d,example,'python'),[]);});
test('multiset baseline identity survives line shift',()=>{const a=issue('undefined variable'),b={...a,line:20};assert.equal(C.compare([a],[b]).existing.length,1);assert.equal(C.compare([a],[a,b]).added.length,1);assert.equal(C.compare([a,b],[a]).gone.length,1);});
test('duplicate evidence correlation preserves independent categories',()=>{const a=issue("name 'subtotl' is not defined"),b={...a,source:'Terminal',kind:'runtime',exitCode:1};const out=A.correlate([a,b,issue('other failure')]);assert.equal(out.length,2);assert.ok(out[0].sources.includes('runtime'));assert.equal(A.impact(out[0]),'Critical');});
test('saved source delta',()=>assert.deepEqual(A.diffLines('a\nb\nc','a\nB\nD\nc'),{start:2,removed:1,added:2}));
test('quiet defaults',()=>{for(const n of ['quietEditing','autoBaseline','terminalMonitoring','smartFix','predictiveAnalysis','recoverySnapshots','aiPrompts','onlineSearch'])assert.equal(config[n][0],true);for(const n of ['highlight','inlineMessage','notifications'])assert.equal(config[n][0],false);});
