'use strict';
// Installation is tested in a disposable, regular Chrome profile under Xvfb.
const fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto');
const assert=require('node:assert/strict'),{chromium}=require('playwright');
const version=require('../package.json').version;
const base=process.env.BASE_URL||'https://lastlabforcriticalai.github.io/liam-city/';
const output=path.resolve('test-results');fs.mkdirSync(output,{recursive:true});
const report={url:base,version,started:new Date().toISOString(),passed:false};
let context;
async function launch(cdp){
 const waiting=context.waitForEvent('page');
 const result=await cdp.send('PWA.launch',{manifestId:base,url:base+'?liam_qa=1'});
 const page=await waiting;await page.waitForLoadState('load');
 await page.waitForFunction(()=>!!window.__liamQA&&!!window.__liamPWA);
 assert(await page.evaluate(()=>matchMedia('(display-mode: standalone)').matches),'App did not launch in standalone mode');
 return{page,targetId:result.targetId};
}
async function play(page){
 await page.locator('#startHeroContinue').click();await page.locator('[data-start-mode="railplay"]').click();
 await page.locator('#startModeContinue').click();await page.locator('#startNewGame').click();
 await page.waitForFunction(()=>document.querySelector('#startScreen').hidden);
 const state=await page.evaluate(()=>({trains:window.__liamQA.snapshot().trainCount,renderer:window.__liamQA.performance().renderer}));
 assert(state.trains>0);return state;
}
(async()=>{
 let ready=false;
 const expectedHash=crypto.createHash('sha256').update(fs.readFileSync('index.html')).digest('hex');
 for(let attempt=0;attempt<24;attempt++){
  const response=await fetch(base,{cache:'no-store'});
  if(response.ok&&/text\/html/.test(response.headers.get('content-type')||'')){
   const hash=crypto.createHash('sha256').update(Buffer.from(await response.arrayBuffer())).digest('hex');
   if(hash===expectedHash){report.https=base.startsWith('https://');report.finalUrl=response.url;report.contentType=response.headers.get('content-type');report.sha256=hash;ready=true;break;}
  }
  await new Promise(resolve=>setTimeout(resolve,10000));
 }
 assert(ready,'The published bytes do not yet match the tested release');
 context=await chromium.launchPersistentContext(fs.mkdtempSync(path.join(os.tmpdir(),'liam-city-pwa-')),{headless:false,viewport:{width:1024,height:768},args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 const browser=context.browser(),cdp=await browser.newBrowserCDPSession();
 const page=await context.newPage();await page.goto(base+'?liam_qa=1');
 await page.waitForFunction(()=>window.__liamPWA?.getState().ready,{timeout:60000});
 const pageCDP=await context.newCDPSession(page);await pageCDP.send('Page.enable');
 const manifest=await pageCDP.send('Page.getAppManifest',{manifestId:base});
 report.appIdentity=manifest.manifest||{id:new URL(JSON.parse(manifest.data).id,new URL(base).origin).href};
 assert.equal(new URL(JSON.parse(manifest.data).id,new URL(base).origin).href,base,'Public PWA identity is not Liam City');
 report.installability=await pageCDP.send('Page.getInstallabilityErrors');
 assert.equal(report.installability.installabilityErrors.length,0);
 // Use the already loaded manifest in its associated WebContents.
 // Chrome DevTools' own client retries the transient fetch-info failure once.
 try {await pageCDP.send('PWA.install',{manifestId:base});}
 catch(error){
  if(!error.message.includes("Couldn't fetch install info"))throw error;
  await pageCDP.send('PWA.install',{manifestId:base});
 }
 report.installMethod='current-page';
 await cdp.send('PWA.changeAppUserSettings',{manifestId:base,displayMode:'standalone'});
 report.installed=true;report.osState=await cdp.send('PWA.getOsAppState',{manifestId:base});
 const online=await launch(cdp);report.online=await play(online.page);
 await online.page.waitForFunction(()=>window.__liamPWA?.getState().ready);
 assert(await online.page.evaluate(()=>window.__liamQA.save()));
 await online.page.screenshot({path:path.join(output,'published-installed-online.png')});
 await context.setOffline(true);await online.page.close();
 const offline=await launch(cdp);
 await offline.page.locator('#startHeroToSaves').click();await offline.page.locator('#continueSaved').click();
   await offline.page.locator('#liamStartCitySelect').selectOption('quick');
   await offline.page.locator('#liamStartCityPicker button').click();
 await offline.page.waitForFunction(()=>document.querySelector('#startScreen').hidden);
 report.offline=await offline.page.evaluate(()=>({trains:window.__liamQA.snapshot().trainCount,online:navigator.onLine,standalone:matchMedia('(display-mode: standalone)').matches}));
 assert.equal(report.offline.online,false);assert(report.offline.trains>0);assert(report.offline.standalone);
 await offline.page.screenshot({path:path.join(output,'published-installed-offline.png')});
 report.passed=true;console.log('PASS published HTTPS, exact release bytes, PWA installation, standalone launch and offline relaunch with saved city');
})().catch(error=>{report.error=error.stack;console.error(error.stack);process.exitCode=1;}).finally(async()=>{
 report.finished=new Date().toISOString();console.log('PUBLISHED_REPORT_JSON '+JSON.stringify(report));fs.writeFileSync(path.join(output,'published-report.json'),JSON.stringify(report,null,2));
 if(context)await context.close();
});
