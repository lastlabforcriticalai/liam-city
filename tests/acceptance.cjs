'use strict';
const fs=require('node:fs'), path=require('node:path'), http=require('node:http');
const assert=require('node:assert/strict');
const pw=require('playwright');
const releaseVersion=require('../package.json').version, trialVersion=releaseVersion+'-qa-next';
const root=path.resolve(__dirname,'..'), output=path.join(root,'test-results');
fs.mkdirSync(output,{recursive:true});
const browserName=process.env.BROWSER||'chromium';
const report={browser:browserName,started:new Date().toISOString(),cases:[],failures:[]};
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.webmanifest':'application/manifest+json'};
let nextVersion=false, failUpdate=false;
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://localhost');
 if(!u.pathname.startsWith('/liam-city/')){res.writeHead(404).end();return;}
 let file=decodeURIComponent(u.pathname.slice('/liam-city/'.length))||'index.html';
 if(file.includes('..')){res.writeHead(400).end();return;}
 try{
  let body=fs.readFileSync(path.join(root,file));
  if(nextVersion&&['sw.js','pwa.js','index.html'].includes(file))body=Buffer.from(body.toString().replaceAll(releaseVersion,trialVersion));
  if(nextVersion&&failUpdate&&file==='pwa.css'){res.writeHead(503).end();return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(body);
 }catch{res.writeHead(404).end();}
});
const profiles=[
 {name:'desktop',viewport:{width:1366,height:900}},
 {name:'phone-portrait',viewport:{width:390,height:844},hasTouch:true},
 {name:'phone-landscape',viewport:{width:844,height:390},hasTouch:true},
 {name:'tablet-portrait',viewport:{width:768,height:1024},hasTouch:true},
 {name:'tablet-landscape',viewport:{width:1024,height:768},hasTouch:true}
];
const modes=['railplay','town','rail','empty'];
let browser,base;
async function disconnect(context){
 await context.setOffline(true);
}
async function diagnostics(page){
 try{console.log('PWA_DIAGNOSTIC',JSON.stringify(await page.evaluate(async()=>({
   readyState:document.readyState,secure:isSecureContext,pwa:window.__liamPWA?.getState(),
   status:document.querySelector('#pwaStatus')?.textContent,message:document.querySelector('#message')?.textContent,
   hidden:document.hidden,startHidden:document.querySelector('#startScreen')?.hidden,
   buses:document.querySelector('#startScreen')?.hidden?window.__liam31Bridge?.exportSource()?.value?.busLines:undefined,
   registrations:await navigator.serviceWorker.getRegistrations().then(rs=>rs.map(r=>({scope:r.scope,installing:r.installing?.state,waiting:r.waiting?.state,active:r.active?.state}))),
   caches:await caches.keys(),perf:window.__liamQA?.performance()
 }))));}catch(error){console.log('PWA_DIAGNOSTIC_ERROR',error.message);}
}
async function begin(page,mode,inspectTerrain){
 const response=await page.goto(base+'?liam_qa=1',{waitUntil:'load',timeout:60000});
 assert.equal(response.status(),200);assert.match(response.headers()['content-type']||'',/text\/html/);
 await page.waitForFunction(()=>!!window.__liamQA,{timeout:30000});
 await page.locator('#startHeroContinue').click();
 await page.locator(`[data-start-mode="${mode}"]`).click();
 await page.locator('#startModeContinue').click();
 if(inspectTerrain)await inspectTerrain(page);
 await page.locator('#startTerrain').selectOption('flat');
 await page.locator('#startNewGame').click();
 await page.waitForFunction(()=>document.querySelector('#startScreen').hidden,{timeout:30000});
}
async function run(name,fn){
 try{const details=await fn();report.cases.push({name,pass:true,details});console.log('PASS',name);}
 catch(e){report.failures.push({name,error:e.stack});console.error('FAIL',name,e.message);}
}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 base=process.env.BASE_URL||`http://127.0.0.1:${server.address().port}/liam-city/`;
 const options={headless:process.env.HEADLESS!=='false'};
 if(browserName==='chromium')options.args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'];
 if(process.env.BROWSER_CHANNEL)options.channel=process.env.BROWSER_CHANNEL;
 if(process.env.BROWSER_EXECUTABLE)options.executablePath=process.env.BROWSER_EXECUTABLE;
 browser=await pw[browserName].launch(options);
 if(!['pwa','controls','desktop'].includes(process.env.RUN_SCOPE))for(const profile of profiles)for(const mode of modes){
 if(process.env.RUN_SCOPE==='town'&&!(profile.name.startsWith('tablet')&&mode==='town'))continue;
 await run(`${profile.name}/${mode}`,async()=>{
  const {name,...config}=profile;const context=await browser.newContext(config),page=await context.newPage(),errors=[];
  await page.addInitScript(()=>{
   const original=console.error.bind(console);
   console.error=(...args)=>original(...args.map(value=>value?.stack||value));
  });
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  try{
   await begin(page,mode);
   await page.evaluate(()=>window.__liamQA.forceDraw());
   const before=await page.evaluate(()=>({snapshot:window.__liamQA.snapshot(),camera:window.__liamQA.step23Touch(),perf:window.__liamQA.performance()}));
   if(mode!=='empty')assert(before.snapshot.world.length>0);
   if(mode==='railplay')assert(before.snapshot.trainCount>0);
   if(mode==='empty'){
    const coast=['palmBeach','lido','beachClub','beachSport','beachCove'];
    assert.deepEqual(await page.evaluate(ids=>{
     const q=window.__liamQA;
     for(let i=0;i<20;i++)q.build('water',490+i,504);
     ids.forEach((id,i)=>q.build(id,490+4*i,500));
     q.step23SetCamera({tx:500,tz:502,distance:16,pitch:.72,yaw:.18});
     q.forceDraw();
     return ids.map((_,i)=>q.inspect(490+4*i,500).cell);
    },coast),coast);
    await page.screenshot({path:path.join(output,browserName+'-'+profile.name+'-coast.png')});
    assert(await page.evaluate(()=>{
     const q=window.__liamQA;
     q.build('erase',499,501);
     return !q.inspect(498,500).cell && q.inspect(494,500).cell==='lido' &&
      q.inspect(502,500).cell==='beachSport' && q.build('beachClub',498,500);
    }),'Coastal lots must be independently replaceable');
   }
   const built=await page.evaluate(()=>{
    const q=window.__liamQA;const before=q.step23Touch();
    const road=q.build('road',550,530),rail=q.build('rail',550,535);q.forceDraw();
    return{road,rail,roadCell:q.inspect(550,530).cell,railCell:q.inspect(550,535).cell,before,after:q.step23Touch()};
   });
   assert.equal(built.roadCell,'road');assert.equal(built.railCell,'rail');assert.equal(built.before.pitch,built.after.pitch,'construction changed camera pitch');
   if(mode==='town'){
    // A second, independent street must get its own service, without
    // duplicating Puerto Azul or dispatching buses to fictitious endpoints.
    await page.evaluate(()=>{
     const q=window.__liamQA;
     for(let x=550;x<=557;x++)q.build('road',x,530);
     q.build('busstop',550,530);q.build('busstop',557,530);
    });
    await page.waitForFunction(()=>window.__liam31Bridge.exportSource().value.busLines.some(line=>line.autoGenerated),undefined,{timeout:15000});
    assert(await page.evaluate(()=>window.__liam31Bridge.exportSource().value.busLines.every(line=>line.vehicles.every(bus=>Number.isFinite(bus.progress)))),'Automatic bus fleet contains invalid positions');
   }
   assert(await page.evaluate(()=>window.__liamQA.save()),'save failed');
   const saved=await page.evaluate(()=>window.__liam31UI.exportJson());assert(saved.length>100);
   assert(await page.evaluate(()=>window.__liamQA.load()),'load failed');
   if(mode==='town')assert(await page.evaluate(()=>{
    const bridge=window.__liam31Bridge,source=bridge.exportSource().value;
    const fleet=source.busLines.find(line=>line.autoGenerated).vehicles;
    const broken=fleet[0];const preserved=new Map(source.busLines.flatMap(l=>l.vehicles).filter(v=>v.id!==broken.id).map(v=>[v.id,v.progress]));
    broken.progress=null;bridge.importPayload(source);
    const restored=bridge.exportSource().value.busLines.flatMap(l=>l.vehicles);
    const valid=restored.every(v=>Number.isFinite(v.progress)&&(!preserved.has(v.id)||v.progress===preserved.get(v.id)));
    window.__liamQA.simulate(20);
    return valid&&bridge.exportSource().value.busLines.every(l=>l.vehicles.every(v=>Number.isFinite(v.progress)));
   }),'Legacy bus recovery changed valid positions or retained an invalid position');
   await page.locator('#timeToggle').click();
   for(const rate of ['2','4','8','1'])await page.locator(`[data-time-rate="${rate}"]`).click();
   await page.locator('#timeToggle').click();
   const views=page.getByRole('button',{name:'Vistas',exact:true});
   if(await views.isVisible()&&!(await page.locator('#rc17Top').isVisible()))await views.click();
   await page.locator('#rc17Top').click();await page.locator('#rc17Iso').click();
   const touch=await page.evaluate(()=>window.__liamQA.step25Gesture('smart',0,0,0,1.3));
   assert.notEqual(touch.before.distance,touch.after.distance,'two-finger zoom has no effect');
   if(profile.hasTouch&&browserName==='chromium'){
    const cdp=await context.newCDPSession(page);const box=await page.locator('#scene').boundingBox();
    const y=Math.min(profile.viewport.height-70,box.y+box.height*.65),x=box.x+box.width*.5;
    await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:x-30,y},{x:x+30,y}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x-55,y},{x:x+55,y}]});
    await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   }
   const layout=await page.evaluate(()=>{
    const ids=['timeToggle','rc17Iso','rc17Top','mobileZoomIn','mobileZoomOut'];
    const tip=document.getElementById('liam30Tip').getBoundingClientRect(),labels=document.getElementById('toggleLabels').getBoundingClientRect();
    const tipOverlap=tip.width>0&&labels.width>0&&tip.left<labels.right&&tip.right>labels.left&&tip.bottom>labels.top&&tip.top<labels.bottom;
    return {tipVisible:tip.width>0,tipOverlap,overflow:document.documentElement.scrollWidth>innerWidth+2,buttons:ids.map(id=>{const e=document.getElementById(id),r=e.getBoundingClientRect();return{id,x:r.x,y:r.y,w:r.width,h:r.height,visible:r.width>0&&r.height>0,onScreen:r.left>=-1&&r.right<=innerWidth+1&&r.top>=-1&&r.bottom<=innerHeight+1};})};
   });
   assert(!layout.overflow,'horizontal page overflow');
   assert(!layout.tipOverlap,'welcome tip overlaps labels control');
   for(const b of layout.buttons.filter(x=>x.visible))assert(b.onScreen,`${b.id} outside viewport`);
   await page.bringToFront();
   assert.equal(errors.length,0,errors.join('; '));
   await page.waitForFunction(()=>window.__liamQA.performance().realFrames>2);
   await page.screenshot({path:path.join(output,`${browserName}-${name}-${mode}.png`)});
   assert.equal(errors.length,0,errors.join('; '));
   return{renderer:before.perf.renderer,initialTiles:before.snapshot.world.length,trains:before.snapshot.trainCount,layout,construction:true,saveLoad:true,touchZoom:true};
  }catch(e){console.log('PAGE_ERRORS',JSON.stringify(errors));await diagnostics(page);await page.screenshot({path:path.join(output,`${browserName}-${name}-${mode}-failed.png`)}).catch(()=>{});throw e;}
  finally{await context.close();}
 });}
 if(!process.env.RUN_SCOPE||['controls','desktop'].includes(process.env.RUN_SCOPE))await require('./controls.cjs')({browser,browserName,begin,run,output,base});
 if(['controls','desktop'].includes(process.env.RUN_SCOPE))return;
 await run('PWA/offline/cold-reopen',async()=>{
  const context=await browser.newContext(),page=await context.newPage();
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('PAGE_CONSOLE',m.text());});
  page.on('pageerror',e=>console.log('PAGE_ERROR',e.message));
  try{
   await begin(page,'railplay');
   await page.waitForFunction(()=>window.__liamPWA?.getState().ready,{timeout:30000});
   await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
   const pwa=await page.evaluate(()=>window.__liamPWA.getState());
   let installability=null;
   if(browserName==='chromium'){
    const cdp=await context.newCDPSession(page);await cdp.send('Page.enable');
    installability=await cdp.send('Page.getInstallabilityErrors');
    assert.equal(installability.installabilityErrors.length,0,JSON.stringify(installability));
    const app=await cdp.send('Page.getAppManifest',{manifestId:base});
    assert.equal(new URL(JSON.parse(app.data).id,new URL(base).origin).href,base,'App identity must be scoped to Liam City');
   }
   assert(await page.evaluate(()=>window.__liamQA.save()));
   await disconnect(context);await page.close();
   const reopened=await context.newPage();await reopened.goto(base+'?liam_qa=1');
   await reopened.waitForFunction(()=>!!window.__liamQA);
   await reopened.locator('#startHeroToSaves').click();
   await reopened.locator('#continueSaved').click();
   await reopened.locator('#liamStartCitySelect').selectOption('quick');
   await reopened.locator('#liamStartCityPicker button').click();
   await reopened.waitForFunction(()=>document.querySelector('#startScreen').hidden);
   const state=await reopened.evaluate(()=>window.__liamQA.snapshot());assert(state.trainCount>0);
   await reopened.screenshot({path:path.join(output,`${browserName}-offline.png`)});
   return{pwa,installability,trains:state.trainCount,coldReopen:true,outage:'browser-offline'};
  }catch(error){await diagnostics(page);throw error;}finally{await context.close();}
 });
 if(!process.env.BASE_URL)await run('PWA/update/reject-broken-bundle/activate',async()=>{
  const context=await browser.newContext(),page=await context.newPage();
  page.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('PAGE_CONSOLE',m.text());});
  try{
   await page.goto(base+'?liam_qa=1');await page.waitForFunction(()=>window.__liamPWA?.getState().ready);
   await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
   assert.equal(await page.evaluate(()=>window.__liamPWA.getState().waiting),false,'initial installation offered as an update');
   assert.equal(await page.locator('#pwaUpdate').textContent(),'Buscar actualización');
   await page.evaluate(()=>localStorage.setItem('liam-qa-update-sentinel','preserve-me'));
   nextVersion=true;failUpdate=true;
   await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
   await page.waitForFunction(async()=>{const r=await navigator.serviceWorker.getRegistration();return !r.installing;});
   assert.equal(await page.evaluate(async()=>!!(await navigator.serviceWorker.getRegistration()).waiting),false,'broken update became installable');
   failUpdate=false;
   await page.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();await r.update();});
   await page.waitForFunction(()=>window.__liamPWA.getState().waiting&&!document.querySelector('#pwaUpdate').hidden);
   let accepted=false;
   page.once('dialog',async d=>{accepted=true;await d.accept();});
   await page.locator('#pwaUpdate').click();
   assert(accepted,'the update confirmation did not open');
   await page.waitForFunction(v=>window.__liamPWA?.version===v,trialVersion,{timeout:30000});
   await page.waitForFunction(()=>window.__liamPWA?.getState().ready);
   assert.equal(await page.evaluate(()=>localStorage.getItem('liam-qa-update-sentinel')),'preserve-me');
   await disconnect(context);await page.reload();
   await page.waitForFunction(v=>window.__liamPWA?.version===v,trialVersion);
   return{brokenUpdateRejected:true,updatedOffline:true,savesPreserved:true};
  }catch(error){await diagnostics(page);throw error;}finally{nextVersion=false;failUpdate=false;await context.close();}
 });
})().catch(e=>{report.failures.push({name:'runner',error:e.stack});console.error(e.message);}).finally(async()=>{
 report.finished=new Date().toISOString();fs.writeFileSync(path.join(output,`${browserName}-report.json`),JSON.stringify(report,null,2));
 if(browser)await browser.close();server.close();
 if(report.failures.length)process.exitCode=1;
});
