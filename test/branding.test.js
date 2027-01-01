'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.join(__dirname,'..'),hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const expected={
  "media/icon.png": "4c5719af81a96e990f0969da5baa2af15fcd55ad893274902934d5bbca67be64",
  "media/activity.svg": "6629de45f507a9fbc8467261b74d7393fb48aea014652cf0fe02002f0d1c603b",
  "media/previews/ai-fix-prompt.png": "5c2fdab47f6232d5a79dc73d17be2500ca8f846560bc25b9d43fe1e811f6304f",
  "media/previews/dashboard.png": "49f4f2bf1a1ede8129e9e4c36441d034efff8ef851c1a50e82082386be4f8ae4",
  "media/previews/smart-fix.png": "615e1455b6e71353e7b2dca6e3d490bbae2ca52108797f28e249042f0f92ee9c"
};
for(const [file,digest] of Object.entries(expected))test('original 0.3.2 asset unchanged: '+file,()=>assert.equal(hash(fs.readFileSync(path.join(root,file))),digest));
test('original changelog entries retained verbatim',()=>{const log=fs.readFileSync(path.join(root,'CHANGELOG.md'),'utf8');assert.match(log,/## v0\.4\.2/);assert.match(log,/## v0\.4\.0/);assert.equal(hash(log.slice(log.indexOf('## v0.3.2'))),'02c465a039eca841062c16654133f02c3cf8d944bf6b3db0d47c07cd30b7d208');});
test('dashboard and documentation identify the patch version',()=>{assert.match(require('../dashboard').html('nonce','dashboard'),/v0\.4\.2/);assert.match(fs.readFileSync(path.join(root,'README.md'),'utf8'),/v0\.4\.2/);});
