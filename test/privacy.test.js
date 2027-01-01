'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),P=require('../privacy');
test('mandatory path filter excludes environment, Git ignore, credentials and keys',()=>{
 for(const name of ['.env','.env.local','.ENV.PROD','.env-example','test.env','.gitignore','.git/config','.ssh/id_ed25519','.aws/credentials','secrets.json','secrets/anything.py','service-account.json','prod.credentials.yaml','.npmrc','.pypirc','private.pem','cert.p12','terraform.tfstate.backup','C:\\demo\\.env.production','file:///demo/%2Eenv','file:///demo/.gitignore'])assert.ok(P.sensitivePath(name),name);
 for(const name of ['main.py','src/app.ts','package.json','src/config.js','README.md','src/tokenizer.py','src/secretary.py'])assert.equal(P.sensitivePath(name),false,name);
});
test('recognizable embedded credential patterns are excluded from recovery',()=>{
 for(const text of ['{"password":"example-value"}','API_KEY="fake-value"','client_secret: placeholder','-----BEGIN PRIVATE KEY-----\nfake\n-----END PRIVATE KEY-----','https://user:pass@example.invalid','const x="ghp_'+'a'.repeat(32)+'";'])assert.ok(P.containsSecrets(text),text);
 assert.equal(P.containsSecrets('subtotal=1\nprint(subtotl)'),false);
});
test('stored snapshot validation rejects previously captured protected paths and credential text',()=>{
 const base={uri:'file:///demo/main.py',path:'main.py',text:'print(1)'};
 assert.ok(P.safeSnapshot(base));assert.equal(P.safeSnapshot({...base,uri:'file:///demo/.env'}),false);assert.equal(P.safeSnapshot({...base,path:'.gitignore'}),false);assert.equal(P.safeSnapshot({...base,text:'PASSWORD="example-value"'}),false);
});
