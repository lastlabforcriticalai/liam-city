'use strict';
const assert=require('node:assert/strict');
module.exports=async function coast35({scene}){
 const close=async p=>{if(await p.isVisible('#liam30TipClose'))await p.click('#liam30TipClose');};
 await scene('coast35/beaches-and-existing-boat',async p=>{
  await close(p);
  await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge;q.build("road",490,527);const data=b.exportSource().value;
   data.activeTerrainPreset='coast';b.importPayload(data);
   if(!document.querySelector('#timeToggle').innerText.includes('Reanudar'))document.querySelector('#timeToggle').click();
   const place=(t,x,z)=>{if(!q.build(t,x,z))throw Error([t,x,z].join(' '));};
   for(let x=491;x<513;x++)place('road',x,527);
   place('palmBeach',495,531);place('lido',499,528);place('marina',503,528);
   if(q.build('road',500,529)||q.build('marina',439,410))throw Error('Aceptó una parcela inválida');
   place('boatlaunch',506,541);
   q.step23SetCamera({tx:502,tz:531,yaw:-.23,pitch:.54,distance:14});
   q.hour28(11,'diorama');q.forceDraw();
  });
  const state=()=>p.evaluate(()=>window.__liamQA.coast35());
  const first=await state();assert.equal(first.ports.length,1);assert(first.ports[0].access);
  await p.tap('[data-dock="tourism"]');await p.tap('#port35Manage');
  await p.selectOption('#marine25Type','owned-1');
  assert.match(await p.innerText('#marine25Cost'),/sin cargo/);
  await p.tap('#marine25Start');
  const after=await state();assert.equal(after.boats.length,1);assert.equal(after.boats[0].id,1);assert(after.money>=first.money);
  const a=after.boats[0];assert.equal(a.from,first.ports[0].key);assert.equal(a.to,a.from);assert.equal(a.angle,Math.PI/2);
  const details=await p.evaluate(()=>{
   const q=window.__liamQA;q.step25MarineRun(14);
   const moving=q.coast35().boats[0];
   if(!q.save()||!q.load())throw Error('save/load');
   const saved=q.coast35().boats[0];let returned=false;
   for(let i=0;i<110;i++){q.step25MarineRun(1);if(q.coast35().boats[0].status==='En puerto'){returned=true;break;}}
   q.hour28(22,'classic');q.forceDraw();
   return {travel:moving.z,restored:saved.z,returned,beaches:[q.inspect(495,528).cell,q.inspect(499,528).cell]};
  });
  assert.deepEqual(details.beaches,['palmBeach','lido']);assert(details.travel>a.z);assert.equal(details.restored,details.travel);assert(details.returned);
  return details;
 },{viewport:{width:1024,height:768},hasTouch:true},'empty');
 await scene('coast35/phone-sand-and-undo',async p=>{
  await close(p);
  const point=await p.evaluate(()=>{
   const q=window.__liamQA;q.build('beach',500,500);q.step23SetCamera({tx:501.5,tz:501.5,pitch:.76,yaw:0,distance:11});q.forceDraw();return q.point25(500,500);
  });
  await p.tap('[data-dock="tourism"]');await p.tap('#tourism [data-tool="lido"]');
  await p.touchscreen.tap(point.x,point.y);await p.tap('#footprintBuild');
  const r=await p.evaluate(()=>{
   const q=window.__liamQA,cell=()=>q.inspect(500,500).cell;
   const built=cell();q.build('erase',501,501);const cleared=cell();document.querySelector('#undo').click();
   return {built,cleared,undo:cell()};
  });
  assert.deepEqual(r,{built:'lido',cleared:'beach',undo:'lido'});return r;
 },{viewport:{width:390,height:844},hasTouch:true,isMobile:true},'empty');
 await scene('coast35/ports-and-save',async p=>{
  const r=await p.evaluate(()=>{
   const q=window.__liamQA,scene=q.step25MarineScene(),started=q.step25MarineStart();
   q.step25MarineRun(10);return {scene,started,save:q.step25MarineSave()};
  });
  assert(r.started.ok);assert.equal(r.save.loaded,1);return r;
 },{viewport:{width:1200,height:800}},'empty');
 await scene('coast35/fleet-and-four-shores',async p=>{
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge;
   const types=['boatlaunch','boatsail','boatcat','boatferry','boatcruise'];
   const sites=[[410,420,0,1],[446,420,0,-1],[482,420,1,0],[518,420,-1,0],[554,420,0,1]];
   const state=b.exportSource().value;
   for(const [x,z,dx,dz] of sites){
    for(let d=0;d<22;d++)for(let k=-3;k<9;k++){
     const i=dx===0?x+k:dx<0?x-1-d:x+6+d,j=dz===0?z+k:dz<0?z-1-d:z+4+d;
     state.world.push([i+','+j,'water']);state.elev.push([i+','+j,-1]);
    }
    state.world.push([((dx?x:x+3))+','+(dx?z-1:dz>0?z-1:z+4),'road']);
   }
   b.importPayload(state);
   for(const [n,[x,z]] of sites.entries()){
    if(!q.build('marina',x,z)||!q.build(types[n],x+1,z+2))throw Error('falló '+types[n]+' en '+x);
   }
   q.forceDraw();q.step25MarineRun(8);
   return q.coast35().boats.map((boat,n)=>{
    const [x,z,dx,dz]=sites[n];
    return [boat.type,Math.abs(Math.cos(boat.angle)-dx)<.0001&&Math.abs(Math.sin(boat.angle)-dz)<.0001,
     boat.path.every(([i,j])=>q.inspect(i,j).cell==='water'),boat.status];
   });
  });
  assert.equal(result.length,5);
  for(const [,direction,water,status] of result){assert(direction&&water);assert.equal(status,'Navegando');}
  return result;
 });

};
