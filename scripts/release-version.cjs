'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const version=process.argv[2];
assert(/^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/.test(version||''),'Usage: npm run release -- 1.0.0-rc.23');
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));pkg.version=version;
fs.writeFileSync('package.json',JSON.stringify(pkg,null,2)+'\n');
const lock=JSON.parse(fs.readFileSync('package-lock.json','utf8'));lock.version=version;lock.packages[''].version=version;
fs.writeFileSync('package-lock.json',JSON.stringify(lock,null,2)+'\n');
let html=fs.readFileSync('index.html','utf8').replace(/const GAME_BUILD='[^']+';/,`const GAME_BUILD='${version}';`).replace(/(<meta name="liam-city-build" content=")[^"]+/,`$1${version}`);
fs.writeFileSync('index.html',html);
let pwa=fs.readFileSync('pwa.js','utf8').replace(/const version = '[^']+';/,`const version = '${version}';`);fs.writeFileSync('pwa.js',pwa);
const files=['index.html','pwa.js','pwa.css','manifest.webmanifest','icon-192.png','icon-512.png'];
const hash=crypto.createHash('sha256');for(const f of files){hash.update(f+'\0');hash.update(fs.readFileSync(f));}
let worker=fs.readFileSync('sw.js','utf8').replace(/const VERSION = '[^']+';/,`const VERSION = '${version}';`);
hash.update('sw.js\0');hash.update(worker.replace(/const REVISION = '[^']+';/,"const REVISION = '';"));
const revision=hash.digest('hex').slice(0,20);
worker=worker.replace(/const REVISION = '[^']+';/,`const REVISION = '${revision}';`);
fs.writeFileSync('sw.js',worker);console.log(`Prepared ${version}, bundle ${revision}. Run npm run check and browser tests before publication.`);
