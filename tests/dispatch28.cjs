'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
// A number drawn in screen space can be correct even if the windshield is
// mirrored. Project the first corner of each actual LED segment onto the
// reader's horizontal axis. "159" has 2, 5 and 6 lit segments, respectively.
function checkBusFront(){
 const src=require('node:fs').readFileSync(path.join(__dirname,'../index.html'),'utf8');
 const begin=src.indexOf('const digitMasks28='),end=src.indexOf('function drawNumbers28(',begin);
 assert(begin>0&&end>begin);
 const segments=[];
 const api={rgb:v=>v,lightColor28:()=>true,bulb28:()=>{},
  quad:(_,a,b,c,d,led)=>{if(led===true)segments.push(a)}};
 require('node:vm').runInNewContext(src.slice(begin,end),api);
 for(const [x,z] of [[1,0],[-1,0],[0,1],[0,-1]]){
  segments.length=0;
  api.destination28([],0,0,0,x,z,159);
  const cols=segments.map(([u,,v])=>Math.round((z*u-x*v)*3/.224)||0);
  assert.deepEqual(cols,[-1,-1,0,0,0,0,0,1,1,1,1,1,1],'Bus sign faces the reader');
 }
}
module.exports=async function rc28({scene,fixture,pick,browserName,output}){
 const shot=(p,name)=>p.screenshot({path:path.join(output,browserName+'-rc28-'+name+'.png'),timeout:40000});
 const closeTip=async p=>{if(await p.locator('#liam30TipClose').isVisible())await p.locator('#liam30TipClose').click()};
 const aim=async(p,kind,last=false,distance=9)=>{
  const target=await p.evaluate(({kind,last,distance})=>{
   const q=window.__liamQA;
   q.forceDraw();
   const all=q.transport27().units.filter(v=>v.id.startsWith(kind+'/')&&v.at);
   const item=all.at(last?-1:0);if(!item)return;
   q.step23SetCamera({tx:item.at.x,tz:item.at.z,distance,pitch:.88,yaw:.37});
   q.forceDraw();return q.targets28().find(v=>v.id===item.id);
  },{kind,last,distance});
  assert(target,'A visible '+kind+' is required');
  return target;
 };
 const drive=async(p,kind,touch=false,last=false)=>{
  const t=await aim(p,kind,last);
  if(touch)await p.touchscreen.tap(t.x,t.y);else await p.mouse.click(t.x,t.y);
  const read=n=>p.evaluate(n=>{const q=window.__liamQA;if(n)q.simulate(n);return q.transport27().selection;},n);
  const taken=await read(0);
  assert.equal(taken?.id,t.id,'Single map tap should take '+t.id+' directly');
  assert(await p.locator('#roadPane27').isVisible());
  await p.locator('[data-ride="stop"]').click();
  const stop=await read(15);assert.equal(stop.power,0);assert.deepEqual(stop.at,taken.at);
  await p.locator('[data-ride="up"]').click();const moved=await read(30);
  assert.equal(moved.power,.2);assert.notDeepEqual(moved.at,stop.at,'Vehicle should move after throttle');
  await shot(p,kind);await p.locator('[data-ride="auto"]').click();
  assert.equal(await read(0),null);return t.id;
 };
 await scene('city28/connected-transit-and-lighting',async p=>{
  checkBusFront();
  await closeTip(p);
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge;
   const state=()=>{const s=b.exportSource().value;return {tram:s.vehicles.filter(t=>t.type==='tram').map(t=>[t.progress,t.roundtrips,t.status]),bus:s.busLines.map(l=>[l.id,l.vehicles[0].progress,l.path.length])}};
   for(const x of [496,506])q.build('tramstop',x,501);
   q.build('busstop',496,504);q.build('busstop',506,504);
   const missing=state();
   for(let x=496;x<=506;x++){q.build('tram',x,501);q.build('road',x,504);}
   const through=q.build('road',496,501);
   for(const [x,id] of [[498,'house'],[499,'villa'],[500,'house'],[502,'office'],[504,'house']])q.build(id,x,505);
   const start=state();q.simulate(125);const moved=state();
   q.simulate(565);const returned=state(),save=b.exportSource().value;
   b.importPayload(save);document.querySelector('#timeToggle').click();
   q.simulate(5);q.step23SetCamera({tx:501,tz:503,pitch:.68,yaw:2.7,distance:10.8});q.forceDraw();
   return {through,platform:q.inspect(496,501).cell,missing,start,moved,returned,reloaded:state()};
  });
  assert(result.through);assert.equal(result.platform,'tramstop');
  assert.deepEqual(result.missing,{tram:[],bus:[]});
  assert.equal(result.start.tram.length,1);assert.equal(result.start.bus.length,1);
  assert(result.moved.tram[0][0]>0&&result.moved.bus[0][1]>0);
  assert(result.returned.tram[0][1]>=1);
  assert.equal(result.reloaded.tram.length,1);assert.equal(result.reloaded.bus.length,1);
  const phase=async(hour,style)=>p.evaluate(([h,s])=>window.__liamQA.hour28(h,s),[hour,style]);
  const day=await phase(12,'diorama');await shot(p,'day');
  const night=await phase(22,'diorama');await shot(p,'night');
  assert.equal(day.light.day,1);assert.equal(night.light.day,0);assert.equal(night.clock.hour,22);
  assert(night.lamps>0);assert.equal(night.lamps,day.lamps);
  const classic=await phase(23,'classic');assert.equal(classic.light.night,1);await shot(p,'classic');
  const bus=await drive(p,'bus',true);
  return {result,bus,lamps:night.lamps};
 },{viewport:{width:844,height:650},hasTouch:true},'empty');
 await scene('city28/direct-car-fire-and-train',async p=>{
  await closeTip(p);
  const car=await drive(p,'car');
  await fixture(p,'emergency');await p.locator('#rapidEmergency').click();
  const trucks=await p.evaluate(()=>window.__liamQA.response25(3200)[0].trucks.length);
  assert.equal(trucks,2);
  const fire=await drive(p,'fire',false,true);assert.match(fire,/\/1$/);
  await fixture(p,'parallel');await pick(p,2);
  const labels=await p.locator('#trainActions button:not(.close-action)').evaluateAll(a=>a.map(b=>b.dataset.short));
  assert.equal(new Set(labels).size,12);assert(labels.includes('Acelerar')&&labels.includes('Frenar')&&labels.includes('Circular'));
  assert.match(await p.locator('#trainState27').innerText(),/km\/h/);await shot(p,'controls');
  await p.locator('#quickTrainClose').click();
  await p.setViewportSize({width:844,height:390});
  await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  await pick(p,2);
  const separate=await p.evaluate(()=>{
   const r=document.querySelector('#trainActions').getBoundingClientRect();
   return ['#toggleLabels','#rc13Header','#toolDock'].every(selector=>{
    const element=document.querySelector(selector);
    if(!element)return true;
    const b=element.getBoundingClientRect();
    return !b.width||r.right<=b.left||r.left>=b.right||r.top>=b.bottom||r.bottom<=b.top;
   });
  });
  assert(separate,'The horizontal command bar should clear the toolbar and label toggle');
  await shot(p,'horizontal');
  return {car,fire,trucks,labels,separate};
 },{viewport:{width:936,height:680}});
 await scene('city28/airfield-upgrade-flight',async p=>{
  await closeTip(p);
  const built=await p.evaluate(()=>{
   const b=window.__liam31Bridge,q=window.__liamQA;
   for(let x=496;x<=513;x++)q.build('road',x,542);
   const ok=q.build('airfield',498,536);q.simulate(65);
   q.step23SetCamera({tx:505,tz:539,distance:14,pitch:.78,yaw:.28});q.hour28(12);
   const before=b.exportSource().value;
   return {ok,start:before.money,progress:before.flights28[0][1].progress,spaces:before.plots.length};
  });
  assert(built.ok);assert(built.progress>.122);assert.equal(built.spaces,83);await shot(p,'airfield');
  const air=await p.evaluate(()=>{
   const b=window.__liam31Bridge,q=window.__liamQA;
   const ok=q.build('airport',503,538);const s=b.exportSource().value;
   const old=s.flights28[0][1].progress;b.importPayload(s);document.querySelector('#timeToggle').click();
   q.step23SetCamera({tx:505,tz:539,distance:14,pitch:.78,yaw:.28});q.hour28(22);q.forceDraw();
   return {ok,after:s.money,old,loaded:b.exportSource().value.flights28[0][1].progress,
    type:q.inspect(498,536).cell,street:q.inspect(500,542).cell};
  });
  assert(air.ok);assert.equal(air.old,air.loaded);assert.equal(air.loaded,built.progress);
  assert.equal(air.type,'airport');assert.equal(air.street,'road');assert.equal(built.start-air.after,3350);
  await shot(p,'airport');
  const plane=await drive(p,'air',true);
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,read=()=>q.transport27().units.find(t=>t.id.startsWith('air/'))?.at;
   q.simulate(295);const height=read().lift;
   q.simulate(755);const landed=read().lift;
   q.build('erase',504,537);const gone=!read();
   document.querySelector('#undo').click();
   return {height,landed,gone,back:!!read()};
  });
  assert(result.height>4&&result.landed<.1&&result.gone&&result.back);
  return {built,air,plane,result};
 },{viewport:{width:900,height:680},hasTouch:true});
};
