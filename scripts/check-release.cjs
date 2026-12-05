'use strict';
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict');
const version=require('../package.json').version;
const hash=require('node:crypto').createHash('sha256');
for(const f of ['index.html','pwa.js','pwa.css','manifest.webmanifest','icon-192.png','icon-512.png']){hash.update(f+'\0');hash.update(fs.readFileSync(f));}
hash.update('sw.js\0');hash.update(fs.readFileSync('sw.js','utf8').replace(/const REVISION = '[^']+';/,"const REVISION = '';"));
assert(fs.readFileSync('sw.js','utf8').includes("const REVISION = '"+hash.digest('hex').slice(0,20)+"';"),'Bundle changed: run npm run release -- '+version);
const html=fs.readFileSync('index.html','utf8');
let n=0;
for(const [,attrs,code]of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
 if(!/\bsrc=/.test(attrs)){new vm.Script(code,{filename:`inline-${++n}.js`});}
}
for(const path of ['sw.js','pwa.js']){
 const code=fs.readFileSync(path,'utf8');new vm.Script(code,{filename:path});
 assert(code.includes("'"+version+"'"),`${path}: release identifier mismatch`);
}
assert(html.includes(`const GAME_BUILD='${version}'`));
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));
assert.equal(manifest.id,'/liam-city/');
assert.equal(manifest.start_url,'./');assert.equal(manifest.scope,'./');assert.equal(manifest.display,'standalone');
for(const icon of manifest.icons){
 const b=fs.readFileSync(icon.src);assert.equal(b.toString('hex',0,8),'89504e470d0a1a0a');
 assert.equal(`${b.readUInt32BE(16)}x${b.readUInt32BE(20)}`,icon.sizes);
}
console.log(`Release ${version}: ${n} inline scripts parsed; worker, PWA and icon dimensions valid.`);
