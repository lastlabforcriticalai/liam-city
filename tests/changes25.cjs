'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
module.exports=async function verify25({scene,fixture,browserName,output}){
 const shot=(page,tag)=>page.screenshot({path:path.join(output,browserName+'-rc25-'+tag+'.png'),timeout:30000});
 const state=(page,ms=0)=>page.evaluate(ms=>window.__liamQA.response25(ms),ms);
 const point=(page,x,z)=>page.evaluate(([x,z])=>window.__liamQA.point25(x,z),[x,z]);
 const drag=async(page,a,b)=>{
  await page.mouse.move(a.x,a.y);await page.mouse.down();
  await page.mouse.move(b.x,b.y,{steps:9});await page.mouse.up();
 };
 await scene('emergency/accept-queue-and-release',async page=>{
  await fixture(page,'emergency');
  await page.evaluate(()=>{
   const api=window.__liam31Bridge,s=api.exportSource().value;
   const a=s.incidents[0];
   s.incidents.push({...a,id:2,x:507.5,z:499.5,derailed:false,trainIds:[],label:'Segundo siniestro'});
   s.nextIncidentId=3;api.importPayload(s);document.querySelector('#timeToggle').click();
  });
  const button=page.locator('#rapidEmergency'),status=page.locator('#rescueStatus');
  assert.match(await button.innerText(),/2 alertas/);await button.click();
  const s=await state(page);
  assert.equal(s[0].stage,'enroute');assert(s[1].queued&&s[1].reason==='busy');
  assert(await button.isHidden());assert.match(await status.innerText(),/en espera/);
  assert.match(await status.innerText(),/pausa/i);
  const moved=await state(page,1600);assert.notDeepEqual(s[0].trucks,moved[0].trucks);
  await shot(page,'alertas');
  await status.click();
  assert(await page.locator('#dispatchFireAll').isVisible());
  assert(await page.locator('#dispatchFireAll').isDisabled());
  await page.locator('#mobileCloseMenu').click();
  assert(await page.evaluate(()=>window.__liamQA.save()&&window.__liamQA.load()));
  assert((await state(page))[1].queued);
  const delivered=await page.evaluate(()=>{
   const q=window.__liamQA;
   for(let n=0;n<245;n++){
    const s=q.response25(1000);
    if(s[1].stage==='enroute')return {first:s[0],second:s[1],elapsed:n+1};
   }
   throw Error('Queue blocked: '+JSON.stringify(q.response25()));
  });
  assert(!delivered.second.queued);assert(delivered.second.trucks.length);
  return delivered;
 },{viewport:{width:844,height:390},hasTouch:true});
 await scene('emergency/request-before-station',async page=>{
  await page.evaluate(()=>{
   const api=window.__liam31Bridge,s=api.exportSource().value;
   s.vehicles=[];s.plots=[];s.elev=[];s.overpasses=[];s.busLines=[];s.groundCrossings=[];s.stationTrackTiles=[];
   s.world=[['500,499','road'],['501,499','road'],['502,499','road'],['503,499','road']];
   s.incidents=[{id:1,kind:'building',x:503.5,z:498.5,stage:'burning',elapsed:0,fireActive:true,label:'Casa'}];
   s.nextIncidentId=2;api.importPayload(s);document.querySelector('#timeToggle').click();
  });
  await page.locator('#rapidEmergency').click();
  assert.match(await page.locator('#rescueStatus').innerText(),/cuartel/i);
  assert((await state(page))[0].queued);
  const result=await page.evaluate(()=>{
   const q=window.__liamQA;q.build('fire',500,498);return q.response25(2400)[0];
  });
  assert.equal(result.stage,'enroute');assert(result.trucks.length);return result;
 },{viewport:{width:390,height:844},hasTouch:true});
 await scene('bridge/street-first-rail-first-and-train',async page=>{
  const r=await page.evaluate(()=>{
   const q=window.__liamQA,api=window.__liam31Bridge,s=api.exportSource().value;
   s.world=[['480,480','park']];s.busLines=[];s.plots=[];s.elev=[];s.overpasses=[];s.groundCrossings=[];s.stationTrackTiles=[];
   s.vehicles=[{...s.vehicles[0],id:1,type:'roca_csr',status:'paused',progress:15,cars:3,autoService:false,
    route:Array.from({length:29},(_,i)=>[486+i,500]),origin:'486,500',destination:'514,500',speed:.0008}];
   api.importPayload(s);document.querySelector('#timeToggle').click();
   for(let i=493;i<=507;i++)q.build('road',497,i);
   for(let x=486;x<=514;x++)q.build(x>=489&&x<=511?'bridge':'rail',x,500);
   for(let i=493;i<=507;i++)q.build('avenue',505,i);
   for(let i=492;i<=508;i++)q.build('bridge',516,i);
   for(let x=513;x<=519;x++)q.build('road',x,500);
   // RC52 requires a transverse street on both sides of a real rail segment.
   for(let x=518;x<=520;x++)q.build('rail',x,501);
   for(let z=501;z<=503;z++)q.build('road',519,z);
   q.setLightPreset('day');q.step23SetCamera({tx:500.5,tz:500.5,yaw:-.32,pitch:.34,distance:18});q.forceDraw();
   const profile=Array.from({length:29},(_,i)=>q.bridge25(486+i,500));
   const r={profile,verticalRamp:Array.from({length:19},(_,i)=>q.bridge25(516,491+i)),normal:q.bridge25(519,501),vertical:q.bridge25(516,500),picks:q.scene23().picks.length};
   if(!q.save()||!q.load())throw Error('bridge save failed');
   q.forceDraw();r.loaded=q.bridge25(497,500);return r;
  });
  const p=r.profile;
  for(const cross of [p[11],p[19],r.vertical,r.loaded]){
   assert(cross.road&&!cross.gate&&cross.rise>1.5&&!cross.pier,JSON.stringify(cross));
  }
  assert(r.normal.gate,'a regular crossing must retain its barrier');
  assert(p[3].rise<.1&&p[25].rise<.1&&p[5].grade>0&&p[22].grade<0);
  assert(r.picks>0&&p[11].carY>1.65);
  for(let i=1;i<p.length;i++)assert(Math.abs(p[i-1].right-p[i].left)<.002,JSON.stringify([p[i-1],p[i]]));
  for(const [i,t] of r.verticalRamp.entries()){
   if(i)assert(Math.abs(r.verticalRamp[i-1].south-t.north)<.002,JSON.stringify([r.verticalRamp[i-1],t]));
   assert(Math.abs(t.left-t.right)<.002);
  }
  const piers=p.filter(c=>c.pier).map(c=>c.x);
  assert(piers.length>=2&&piers.every((x,i)=>!i||x-piers[i-1]>=4));
  await shot(page,'puente');
  return {piers,street:p[11],avenue:p[19],vertical:r.vertical,picks:r.picks,ramp:p.slice(3,11).map(t=>t.rise)};
 },{viewport:{width:1200,height:800}});
 for(const fallback of [false,true])await scene('metro/'+(fallback?'2d':'3d')+'-build-from-toolbar-and-run',async page=>{
  const renderer=await page.evaluate(fallback=>{
   const q=window.__liamQA;
   if(fallback&&q.performance().renderer==='WebGL')q.rescue20Activate();
   for(let x=494;x<=506;x++)q.build('road',x,526);
   q.step23SetCamera({tx:500.5,tz:526.5,yaw:0,pitch:1.12,distance:14});q.forceDraw();
   return q.performance().renderer;
  },fallback);
  if(fallback)assert.equal(renderer,'Canvas 2D');
  const bar=page.locator('#subwayTools'),toggle=page.locator('#metroViewToggle');
  const guide=page.locator('#metroViewInfo');
  const tip=page.locator('#liam30TipClose');if(await tip.isVisible())await tip.click();
  if(!await toggle.isVisible())await page.locator('.rc23-views').click();
  await toggle.click();assert(await bar.isVisible());
  await page.locator('#subwayExit').click();assert(await bar.isHidden());
  await page.locator('[data-dock="infra"]').click();
  await page.locator('#infra [data-tool="metroRail"]').click();assert(await bar.isVisible());
  await drag(page,await point(page,496,526),await point(page,504,526));
  const read=()=>page.evaluate(()=>{
   const s=window.__liam31Bridge.exportSource().value;
   return {track:s.metroTiles,entries:s.metroEntrances,roads:s.world.filter(([k,t])=>t==='road'&&k.endsWith(',526')).length};
  });
  const track=await read();assert.equal(track.track.length,9,JSON.stringify(track));
  for(const [tool,z] of [['metroStation',526],['metroEntrance',525]]){
   await bar.locator('[data-subway="'+tool+'"]').click();
   if(tool==='metroEntrance'){
    assert.match(await guide.innerText(),/casilla dorada/);
    await shot(page,fallback?'entradas-2d':'entradas');
   }
   for(const x of [496,504]){
    const pos=await point(page,x,z);await page.mouse.click(pos.x,pos.y);
   }
  }
  const built=await read();assert.equal(built.roads,13);assert.equal(built.entries.length,2,JSON.stringify(built));
  assert.equal(built.track.filter(v=>v[1]==='station').length,2);
  // Automatic service starts with the second accessible platform.
  assert.match(await guide.innerText(),/1 línea activa/);
  const auto=await page.evaluate(()=>window.__liam31Bridge.exportSource().value.metroLines);
  assert.equal(auto.length,1);assert(auto[0].autoGenerated&&!auto[0].suspended&&auto[0].vehicles.length);
  assert.equal(auto[0].path.length,9);
  await bar.locator('#subwayLine').click();
  const from=await page.locator('#metroFrom').inputValue(),to=await page.locator('#metroTo').inputValue();
  assert(from&&to&&from!==to);
  await page.locator('#metroCreate').click();
  const result=await page.evaluate(()=>{
   const q=window.__liamQA,api=window.__liam31Bridge;
   q.simulate(45);q.forceDraw();
   const line=api.exportSource().value.metroLines[0];
   if(!line||line.suspended||!line.vehicles.some(v=>v.progress>0))throw Error('Service not moving '+JSON.stringify(line));
   if(!q.save()||!q.load())throw Error('Subway save failed');
   q.forceDraw();const s=api.exportSource().value;
   return {tiles:s.metroTiles.length,entries:s.metroEntrances.length,lines:s.metroLines.length,visible:s.metroVisible,path:line.path.length,progress:line.vehicles[0].progress};
  });
  assert(result.visible&&result.tiles===9&&result.lines===1&&result.entries===2&&result.path===9);
  assert.match(await guide.innerText(),/1 línea activa/);
  assert.doesNotMatch(await guide.innerText(),/Abrí Línea/);
  await page.waitForFunction(()=>document.getElementById('mobileDrawer').getBoundingClientRect().right<=0);
  await shot(page,fallback?'subte-2d':'subte-3d');
  await page.locator('#subwayExit').click();assert(await bar.isHidden());
  return {renderer,...result};
 },{viewport:fallback?{width:768,height:1024}:{width:1024,height:768},hasTouch:true});
};
