'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
module.exports=async function({scene,fixture}){
 const html=fs.readFileSync(require.resolve('../index.html'),'utf8');
 const pump=Function('return '+html.slice(html.indexOf('function pump56('),html.indexOf('function simulateStep56(')))();
 for(const hz of [60,90,120])for(const rate of [1,2,4,8]){
  let rest=0,ms=0;
  for(let i=0;i<360*hz/rate;i++)rest=pump(rest,1000/hz,rate,dt=>ms+=dt);
  assert(Math.abs(ms-360000)<41,[hz,rate,ms]);
 }
 await scene('rc56/gate-and-save',async p=>{
  const out=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge;
   const t=b.exportSource().value.vehicles[0];
   const route=Array.from({length:45},(_,i)=>[497+i,501]);
   function sample(progress,status,dir=1){
    q.setTrains([{...t,route,cars:2,progress,status,cruiseDirection:dir,cruiseMode:true}]);
    return q.gate56(517,501,1500);
   }
   const states=[sample(8,'running'),sample(16,'running'),sample(22,'paused'),sample(26,'running'),sample(26,'running',-1)];
   q.setTrains([]);q.gate56(517,501,1500);
   q.build('road',563,561);q.build('rail',563,562);q.build('road',564,561);q.build('rail',564,562);
   const parallel=q.gate56(563,562,1500);
   document.querySelector('[data-time-rate="4"]').click();
   q.simulate(12);
   const before=q.timing56();if(!q.save())throw Error('save');
   q.simulate(13);if(!q.load())throw Error('load');
   return {states,parallel,before,after:q.timing56()};
  });
  assert.deepEqual(out.states.map(v=>v[2]),[false,true,true,false,true],JSON.stringify(out));
  assert(!out.parallel[0]);assert.equal(out.before.sim,out.after.sim);assert.equal(out.after.rate,4);
  assert.equal(out.after.renderFailures,0);assert(!out.after.fatalRenderFailure);
  return out;
 });
 await scene('rc56/portable-roundtrip',async p=>{
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge,u=window.__liam31UI;
   const old=b.exportSource().value;delete old.clock56;
   const lot=old.world.find(([,v])=>v==='house')[0];
   old.names.push([lot,'Casa de prueba RC56']);
   old.construction31=[[lot,{type:'house',target:2,total:1080000,remaining:947200}]];
   b.importPayload(old);
   const select=s=>({names:[...new Map(s.names)],money:s.money,works:s.construction31,
    trains:s.vehicles.map(t=>[t.id,t.type,t.cars,t.status,t.progress,t.route]),
    buses:s.busLines.map(l=>[l.id,l.path,l.vehicles.map(v=>v.progress)])});
   const file=JSON.parse(u.exportJson());
   u.importGame(file);
   return {before:select(old),after:select(b.exportSource().value),version:file.gameVersion,build:q.buildVersion};
  });
  assert.equal(result.version,result.build);
  assert.deepEqual(result.after,result.before);
  return {trains:result.after.trains.length,lines:result.after.buses.length,works:result.after.works.length};
 });
 await scene('rc56/reconnect-and-release',async p=>{
  await fixture(p,'emergency');
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge,s=b.exportSource().value;
   s.incidents.push({...s.incidents[0],id:2,x:507.5,z:499.5,derailed:false,trainIds:[]});s.nextIncidentId=3;
   b.importPayload(s);document.querySelector('#rapidEmergency').click();
   const held=q.response25(290000);
   if(!q.save()||!q.load())throw Error('save while waiting');
   for(let z=502;z<=503;z++)q.build('rail',497,z);
   const done=q.response25(60000);
   return {held,done,trains:q.transport27().trains};
  });
  assert.equal(result.held[0].stage,'railWait56',JSON.stringify(result));
  assert.equal(result.held[1].stage,'resolved',JSON.stringify(result));
  assert(result.done.every(r=>r.stage==='resolved'),JSON.stringify(result));
  assert(result.trains.some(t=>t.stage==='rescueReturn'));
  return result;
 });
};
