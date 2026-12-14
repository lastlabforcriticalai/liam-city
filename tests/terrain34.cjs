'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');

module.exports=async function terrain34({scene,browserName,output}){
 const shot=(p,name)=>p.screenshot({path:path.join(output,browserName+'-rc34-'+name+'.png'),timeout:40000});
 const closeTip=async p=>{if(await p.isVisible('#liam30TipClose'))await p.click('#liam30TipClose');};
 const tablet={viewport:{width:1024,height:768},hasTouch:true};
 await scene('terrain34/dip-hill-bend-and-crossing',async p=>{
  await closeTip(p);
  const report=await p.evaluate(()=>{
   const q=window.__liamQA,bridge=window.__liam31Bridge;
   const at=(x,z)=>q.surface34(x+.5,z+.5);
   const build=(t,x,z)=>{if(!q.build(t,x,z))throw Error(t+' at '+x+','+z);};
   // Simulate a saved street that predates automatic grading, including
   // both a depression and a raised cell. Loading must not rewrite the survey.
   build('road',490,476);
   const legacy=bridge.exportSource().value;
   for(let x=493;x<=507;x++)legacy.world.push([x+',478','avenue']);
   legacy.elev=[['498,478',1],['500,478',-1]];delete legacy.leveled27;
   bridge.importPayload(legacy);document.getElementById('timeToggle').click();
   const dip=Array.from({length:15},(_,i)=>at(493+i,478).y);
   const survey=bridge.exportSource().value.elev;
   // A large step needs multiple passes to spread the rise onto the approaches.
   const high=bridge.exportSource().value;
   for(let x=480;x<=520;x++){
    high.world.push([x+',470','road']);
    if(x>=500)high.elev.push([x+',470',8]);
   }
   bridge.importPayload(high);document.getElementById('timeToggle').click();
   const slope=Math.max(...Array.from({length:40},(_,i)=>Math.abs(at(481+i,470).y-at(480+i,470).y)));
   if(slope>.220001||at(520,470).y-at(480,470).y<3.99)throw Error('Steep approach '+slope);
   build('hill',500,503);
   for(let x=481;x<=522;x++)build('avenue',x,503);
   for(let z=494;z<=511;z++)if(z!==503)build('road',491,z);
   for(let x=492;x<503;x++)build('road',x,511);
   for(const x of [486,514])build('busstop',x,503);
   for(const x of [487,489,493,498,501,505])build('house',x,502);
   build('rail',508,503);
   const rail=at(508,503);
   let edges=0,largestGap=0,largestJump=0;
   const testEdge=(a,b)=>{edges++;largestGap=Math.max(largestGap,Math.abs(a-b));};
   for(let z=494;z<=511;z++)for(let x=481;x<=522;x++){
    const a=at(x,z).grade;if(!a)continue;
    const e=at(x+1,z).grade,s=at(x,z+1).grade;
    if(e){testEdge(a[1],e[0]);testEdge(a[2],e[3]);}
    if(s){testEdge(a[3],s[0]);testEdge(a[2],s[1]);}
   }
   const heights=[];
   for(let x=481;x<=522;x++){
    heights.push(at(x,503).y);
    if(x>481)for(const pos of [.35,.5,.65]){
     const atEdge=t=>q.surface34(x+t,503+pos).y;
     largestJump=Math.max(largestJump,Math.abs(atEdge(-1e-5)-atEdge(1e-5)));
    }
   }
   q.simulate(200);q.step23SetCamera({tx:499,tz:503.5,distance:19,yaw:-.16,pitch:.23});
   q.hour28(12,'diorama');
   const result={edges,largestGap,largestJump,slope,peak:Math.max(...heights),ends:[heights[0],heights.at(-1)],dip,survey,rail,
    bus:bridge.exportSource().value.busLines.some(l=>l.vehicles.some(v=>v.progress>0)),renderer:q.performance().renderer};
   if(!q.save()||!q.load())throw Error('save/load');
   result.same=heights.every((h,i)=>at(481+i,503).y===h);q.forceDraw();
   return result;
  });
  assert(report.dip.every(h=>h===0));assert.deepEqual(report.survey,[['498,478',1],['500,478',-1]]);
  assert(report.peak>1.7&&report.ends.every(y=>y<.2));assert(report.edges>120);
  assert.equal(report.largestGap,0);assert(report.largestJump<.0001);
  assert(report.rail.grade.every(v=>v===report.rail.base));
  assert(report.same&&report.bus);
  await shot(p,'hill');
  await p.evaluate(()=>{const q=window.__liamQA;q.step23SetCamera({tx:492,tz:510.5,distance:9,yaw:.5,pitch:.32});q.hour28(13,'classic');});
  await shot(p,'bend');return report;
 },tablet,'empty');
 await scene('terrain34/buildings-runway-and-undo',async p=>{
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge;
   const state=()=>b.exportSource().value;
   q.build('hill',500,500);
   for(let x=482;x<=522;x++)q.build('road',x,500);
   const before=state(),ready=q.build('rowHomes',491,499);
   const both=state(),afterHeights=new Map(both.elev);
   const front=q.surface34(491.5,500).y;
   const pad=[491,492].map(x=>afterHeights.get(x+',499')*.5);
   document.getElementById('undo').click();
   const restored=state();
   const undone=before.money===restored.money&&JSON.stringify(before.elev)===JSON.stringify(restored.elev)
    &&JSON.stringify(before.leveled27)===JSON.stringify(restored.leveled27)&&!q.inspect(491,499).cell;
   const ok=q.build('airfield',495,501),air=state(),area=[];
   for(let i=495;i<509;i++)for(let j=501;j<507;j++){
    const k=i+','+j;if(air.leveled27.includes(k))area.push(new Map(air.elev).get(k)||0);
   }
   const cash=air.money,blocked=q.build('rowHomes',495,501);
   const unchanged=cash===state().money&&!blocked;
   q.step23SetCamera({tx:502,tz:503,distance:16,pitch:.7,yaw:.3});q.forceDraw();
   return {ready,pad,front,undone,ok,cells:area.length,levels:new Set(area).size,unchanged,price:before.money-both.money};
  });
  assert(result.ready&&result.undone&&result.unchanged&&result.ok);assert.equal(result.price,210);
  assert.deepEqual(result.pad,[result.front,result.front]);
  assert.equal(result.cells,84);assert.equal(result.levels,1);await shot(p,'foundation');return result;
 },tablet,'empty');
 await scene('terrain34/phone-brush-and-road',async p=>{
  await closeTip(p);
  const at=(x,z)=>p.evaluate(([x,z])=>window.__liamQA.point25(x,z),[x,z]);
  await p.evaluate(()=>{
   const q=window.__liamQA;
   q.build('hill',501,500);q.build('house',500,499);
   q.step23SetCamera({tx:500.5,tz:500.5,pitch:.65,yaw:0,distance:10});q.forceDraw();
  });
  await p.tap('[data-dock=terrain]');await p.tap('#terrain [data-tool=flatten]');
  await p.locator('#gradeWidth27').selectOption('1');
  const point=await at(500,500);
  const before=await p.evaluate(()=>window.__liamQA.surface34(500.5,500.5).base);
  await p.touchscreen.tap(point.x,point.y);
  const values=await p.evaluate(()=>{
   const q=window.__liamQA,heights=[];
   for(let x=499;x<=501;x++)for(let z=499;z<=501;z++)if(x!==500||z!==499)heights.push(q.surface34(x+.5,z+.5).base);
   return {heights,house:q.inspect(500,499).cell,tool:q.snapshot().selectedTool};
  });
  assert.equal(values.house,'house');assert.equal(values.tool,'flatten');
  assert(values.heights.every(h=>h===before));
  await shot(p,'brush');
  await p.tap('[data-dock=infra]');await p.tap('#infra [data-tool=road]');
  const a=await at(498,501),b=await at(502,501);
  await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(b.x,b.y,{steps:9});await p.mouse.up();
  const cells=await p.evaluate(()=>Array.from({length:5},(_,i)=>window.__liamQA.inspect(498+i,501).cell));
  assert(cells.every(t=>t==='road'),JSON.stringify(cells));await shot(p,'trace');
  return {...values,cells};
 },{viewport:{width:390,height:844},hasTouch:true},'empty');
};
