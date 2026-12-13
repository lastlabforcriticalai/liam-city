'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
module.exports=async function qa27({scene,fixture,pick,browserName,output}){
 const shot=(p,name)=>p.screenshot({path:path.join(output,browserName+'-rc27-'+name+'.png'),timeout:30000});
 const tick=(page,n=0)=>page.evaluate(n=>{const q=window.__liamQA;if(n)q.simulate(n);q.forceDraw();return q.transport27()},n);
 const closeTip=async p=>{if(await p.locator('#liam30TipClose').isVisible())await p.locator('#liam30TipClose').click()};
 const take=async(p,kind)=>{
  if(!await p.locator('#roadTab27').isVisible())await p.locator('#mobileTrain').click({timeout:browserName==='webkit'?60000:20000});
  assert(await p.locator('#roadTab27').isVisible());
  // Allow the same initial map upload as the adjacent Mandos button on software WebKit.
  await p.locator('#roadTab27').click({timeout:browserName==='webkit'?60000:20000});
  assert.equal(await p.locator('#roadTab27').getAttribute('aria-pressed'),'true');
  const opts=await p.locator('#vehicleList27 option').evaluateAll(all=>all.map(o=>o.value));
  const id=opts.find(id=>id.startsWith(kind+'/'));assert(id,JSON.stringify({kind,opts}));
  await p.selectOption('#vehicleList27',id);await p.locator('#takeRide27').click();
  const active=(await tick(p)).selection;assert.equal(active?.id,id);
  const doCmd=cmd=>p.locator('[data-ride="'+cmd+'"]').click();
  await doCmd('stop');const still=(await tick(p,12)).selection;assert.equal(still.power,0);assert.deepEqual(still.at,active.at);
  await doCmd('up');await doCmd('up');await doCmd('down');
  const moved=(await tick(p,25)).selection;assert.equal(moved.power,.2);assert.notDeepEqual(moved.at,still.at,kind+' must move after throttle');
  if(kind==='fire'||kind==='crane')assert(await p.locator('[data-ride="reverse"]').isDisabled());
  if(kind==='bus'||kind==='fire')await shot(p,kind);
  await doCmd('auto');assert.equal((await tick(p)).selection,null);
  return id;
 };
 await scene('dispatch/depot-quick-controls',async p=>{
  await closeTip(p);
  await p.evaluate(()=>{
   const b=window.__liam31Bridge,s=b.exportSource().value;
   s.vehicles=s.vehicles.filter(t=>t.id===3||t.id===5);for(const t of s.vehicles)t.status='depot';
   s.selectedFleetId=3;b.importPayload(s);document.querySelector('#timeToggle').click();document.querySelector('#autoTrains').checked=false;
   window.__liamQA.step23SetCamera({tx:495,tz:501.5,distance:19,pitch:1.12,yaw:.3});
  });
  await pick(p,3);assert.equal(await p.locator('#trainActions button').count(),13);
  await shot(p,'depot');await p.locator('#quickTrainRun').click();
  let s=await tick(p,110);assert.equal(s.trains[0].stage,'running');
  await pick(p,3);await p.locator('[data-cmd=stop]').click();
  s=await tick(p,5);assert(s.trains[0].owned);assert.equal(s.trains[0].speed,0);
  await p.locator('[data-cmd=accel]').click();s=await tick(p,10);assert(s.trains[0].speed>0);
  await p.locator('[data-cmd=reverse]').click();assert.equal((await tick(p)).trains[0].dir,-1);
  await p.locator('[data-cmd=reverse]').click();await p.locator('[data-cmd=auto]').click();
  await pick(p,5);await p.locator('#quickTrainDrive').click();
  assert(await p.locator('#hudRun27').isVisible());s=await tick(p,78);
  assert(s.trains[1].owned||s.incidents.some(i=>i.ids.includes(5)),JSON.stringify(s.trains));
  return {icons:13,forcedWithOccupiedTrack:true};
 },{viewport:{width:1024,height:768},hasTouch:true});
 await scene('dispatch/touch-train-6-phone',async p=>{
  // Use the depot from the city, with a clear exit so the player can keep driving.
  const at=await p.evaluate(()=>{
   const b=window.__liam31Bridge,s=b.exportSource().value,q=window.__liamQA;
   s.vehicles=s.vehicles.filter(t=>t.id===6);s.vehicles[0].status='depot';
   b.importPayload(s);document.querySelector('#timeToggle').click();document.querySelector('#autoTrains').checked=false;
   document.querySelector('#liam30Tip').hidden=false;
   q.step23SetCamera({tx:495,tz:501.5,distance:19,pitch:1.12,yaw:.3});q.forceDraw();
   return q.scene23().picks.find(t=>t.id===6&&t.hit===6&&document.elementFromPoint(t.x,t.y)?.id==='scene');
  });
  assert(at,'touch the sixth train on the depot track');
  await p.touchscreen.tap(at.x,at.y);
  await p.locator('#quickTrainDrive').waitFor({state:'visible'});
  assert(!await p.locator('#liam30Tip').isVisible());
  await shot(p,'phone');
  await p.locator('#quickTrainDrive').tap();const s=await tick(p,105);
  assert(s.trains[0].owned&&s.trains[0].stage==='running',JSON.stringify(s.trains));
  const appearance=await p.locator('#hudTrainSelect').evaluate(el=>getComputedStyle(el).appearance);
  assert.equal(appearance,'none','the closed field must use the contrasting game palette');
  for(const [width,height] of [[390,844],[844,390]]){
   await p.setViewportSize({width,height});
   await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
   const checks=await p.evaluate(()=>{
    const rect=id=>document.getElementById(id).getBoundingClientRect(),r=rect('trainDriveHUD'),l=rect('toggleLabels');
    return {tip:rect('liam30Tip').width>0,labels:r.left<l.right&&r.right>l.left&&r.top<l.bottom&&r.bottom>l.top,
     available:['hudAccel','hudBrake','hudStop','hudReverse'].every(id=>{
      const b=rect(id);return b.width>0&&document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)?.id===id;
     })};
   });
   assert.deepEqual(checks,{tip:false,labels:false,available:true},width+' '+JSON.stringify(checks));
  }
  await p.locator('#hudStop').tap();assert.equal((await tick(p,4)).trains[0].speed,0);
  await p.locator('#hudAccel').tap();assert((await tick(p,4)).trains[0].speed>0);
  await shot(p,'landscape');
  return {touch:true,portrait:true,landscape:true,throttle:true};
 },{viewport:{width:390,height:844},hasTouch:true});
 await scene('dispatch/impact-from-depot-and-reverse-gap',async p=>{
  await closeTip(p);
  await p.evaluate(()=>{
   const b=window.__liam31Bridge,s=b.exportSource().value;
   s.vehicles=s.vehicles.filter(t=>t.id===3||t.id===6);
   Object.assign(s.vehicles[0],{status:'depot',autoService:false});
   Object.assign(s.vehicles[1],{status:'running',progress:13,autoService:true});
   s.selectedFleetId=3;b.importPayload(s);document.querySelector('#timeToggle').click();document.querySelector('#autoTrains').checked=false;
   window.__liamQA.step23SetCamera({tx:495,tz:501.5,distance:19,pitch:1.12,yaw:.3});
  });
  // Let the newly imported depot and camera reach the display before picking.
  await p.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))));
  await pick(p,3);await p.locator('#quickTrainCrash').click();
  const started=await tick(p,80);
  assert.equal(started.trains[0].stage,'running',JSON.stringify(started.trains));
  const result=await tick(p,290);assert.deepEqual(result.incidents[0]?.ids,[3,6],JSON.stringify(result));
  await p.evaluate(()=>window.__liamQA.step23SetCamera({tx:505.5,tz:501,distance:15,pitch:.8,yaw:.1}));
  await tick(p);await shot(p,'impact');
  await fixture(p,'encounter');
  const reverse=await p.evaluate(()=>{
   const q=window.__liamQA,b=window.__liam31Bridge,s=b.exportSource().value;
   const t=s.vehicles.find(v=>v.id===2);s.vehicles=[t];
   Object.assign(t,{status:'running',cruiseSpeed:.0012,cruiseDirection:-1,cruiseMode:true});
   b.importPayload(s);document.querySelector('#timeToggle').click();document.querySelector('#autoTrains').checked=false;
   q.build('erase',502,501);q.simulate(150);return q.transport27().trains[0];
  });
  assert.equal(reverse.cause,'vía cortada');assert.equal(reverse.hit,2);
  return {impact:result.incidents[0],reverseCar:reverse.hit};
 },{viewport:{width:930,height:680}});
 await scene('dispatch/contact-tow-cut-and-no-false-impact',async p=>{
  const out=await p.evaluate(()=>{
   const b=window.__liam31Bridge,q=window.__liamQA,s=b.exportSource().value,t=s.vehicles[1];
   Object.assign(t,{status:'running',autoService:false,speed:.001,progress:7,cruiseSpeed:.001,cruiseMode:true,cars:2});
   const load=()=>{b.importPayload(s);document.querySelector('#timeToggle').click();document.querySelector('#autoTrains').checked=false};
   s.vehicles=[t];load();q.build('erase',508,501);q.simulate(180);const cut=q.transport27();
   load();q.build('erase',501,501);q.simulate(3);const rear=q.transport27();
   load();q.build('erase',508,501);q.build('rail',508,501);q.simulate(180);const restored=q.transport27();
   const a={...t,id:3,progress:13,status:'rescueReturn',repairTowSpeed:.00024,rescueBlendElapsed:8000,cruiseMode:false};
   s.vehicles=[t,a];load();q.simulate(340);const impact=q.transport27();
   return {cut:cut.incidents,rear:rear.trains[0].hit,restored:restored.trains[0].stage,impact:impact.incidents};
  });
  assert(out.cut[0]?.derailed&&out.cut[0]?.kind==='vía cortada',JSON.stringify(out));
  assert.equal(out.rear,2);assert.equal(out.restored,'running');assert.deepEqual(out.impact[0].ids,[2,3]);return out;
 });
 await scene('dispatch/pad-secondary-and-level-stroke',async p=>{
  await closeTip(p);
  const camera=()=>p.evaluate(()=>window.__liamQA.step23Touch());
  await p.mouse.click(540,370,{button:'right'});assert((await camera()).orbitMode);
  await p.mouse.click(540,370,{button:'right'});assert((await camera()).panMode);
  const before=await camera();
  await p.evaluate(()=>{const c=document.querySelector('#scene');for(const [type,buttons,x,y] of [['pointerdown',2,510,360],['pointermove',2,552,386],['pointerup',0,552,386]]){
   c.dispatchEvent(new PointerEvent(type,{pointerType:'touch',pointerId:100,button:2,buttons,clientX:x,clientY:y,bubbles:true,cancelable:true}));
  }});
  const after=await camera();assert(after.panMode&&!after.orbitMode&&after.pointers===0);assert.notEqual(before.yaw,after.yaw);assert.notEqual(before.pitch,after.pitch);
  await p.evaluate(()=>{const q=window.__liamQA;q.step23SetCamera({tx:570.5,tz:550.5,distance:17,pitch:1.45,yaw:0});q.forceDraw()});
  for(const tool of ['raise','lower']){
   await p.locator('[data-dock=terrain]').click();await p.locator('#terrain [data-tool="'+tool+'"]').click();
   const [a,b]=await p.evaluate(()=>[567,573].map(x=>window.__liamQA.point25(x,550)));
   await p.mouse.move(a.x,a.y);await p.mouse.down();await p.mouse.move(b.x,b.y,{steps:12});await p.mouse.move(a.x,a.y,{steps:12});await p.mouse.up();
   const values=await p.evaluate(()=>{
    const e=new Map(window.__liam31Bridge.exportSource().value.elev);return Array.from({length:11},(_,i)=>[548,549,550,551,552].map(z=>e.get((565+i)+','+z)||0)).flat()
   });
   assert(values.every(n=>n===(tool==='raise'?1:0)),tool+' '+values);
  }
  await p.evaluate(()=>{
   const q=window.__liamQA;
   for(let x=565;x<=575;x++){if(!q.build('rail',x,549)||!q.build('road',x,551))throw Error('failed construction on leveled ground')}
  });
  const ground=await p.evaluate(()=>{
   const b=window.__liam31Bridge,s=b.exportSource().value,q=window.__liamQA;
   // Mixed elevations outside the flat city centre. Include the levels that
   // already match the target but still have a natural height offset.
   for(let x=594;x<=602;x++)for(let z=547;z<=555;z++)s.elev.push([x+','+z,(x+z+1)%3]);
   b.importPayload(s);document.querySelector('#timeToggle').click();
   document.querySelector('#gradeWidth27').value='4';
   q.step23SetCamera({tx:598.5,tz:551.5,distance:16,pitch:1.02,yaw:.19});
   const flat=height=>{
    for(let x=594;x<=602;x++)for(let z=547;z<=555;z++){
     const g=q.grade27(x,z);
     if(!g.leveled||g.base!==height||g.vertices.length<6||g.vertices.some(v=>v!==height))return false;
    }
    return true;
   };
   if(!q.build('raise',598,551)||!flat(1))throw Error('Non-planar terrain after raising');
   if(!q.save()||!q.load()||!flat(1))throw Error('Grading lost on reload');
   document.querySelector('#timeToggle').click();
   for(const level of [.5,0,-.5])if(!q.build('lower',598,551)||!flat(level))throw Error('Non-planar terrain at '+level);
   if(!q.build('rail',598,549)||!q.build('road',598,553))throw Error('Failed to build below original level');
   return {mixedCells:81,vertices:true,reloaded:true,belowZero:true};
  });
  return {secondary:true,cells:55,railAndStreet:true,ground};
 });
 await scene('drive/cars-bus-boats-and-subway',async p=>{
  await closeTip(p);
  const car=await take(p,'car'),bus=await take(p,'bus');
  await p.evaluate(()=>{
   const q=window.__liamQA;
   for(let x=553;x<=557;x++)for(let z=546;z<=550;z++)q.build('water',x,z);
   q.build('boatlaunch',554,548);
   for(let x=494;x<=506;x++){q.build('road',x,526);q.build('metroRail',x,526);}
   for(const x of [496,504]){q.build('metroStation',x,526);q.build('metroEntrance',x,525);}
   document.querySelector('#metroFrom').selectedIndex=0;document.querySelector('#metroTo').selectedIndex=1;
   document.querySelector('#metroCreate').click();
  });
  const boat=await take(p,'boat'),metro=await take(p,'metro');
  return {car,bus,boat,metro};
 });
 await scene('drive/car-stop-in-backup-map',async p=>{
  await closeTip(p);
  const renderer=await p.evaluate(()=>{
   const q=window.__liamQA;
   if(q.performance().renderer==='WebGL')q.rescue20Activate();
   q.forceDraw();return q.performance().renderer;
  });
  assert.equal(renderer,'Canvas 2D');
  const car=await take(p,'car');
  return {renderer,car,stoppedAcrossFrames:true};
 });
 await scene('drive/fire-convoy-and-crane',async p=>{
  await fixture(p,'emergency');await p.locator('#rapidEmergency').click();
  const fire=await take(p,'fire');
  const state=await p.evaluate(()=>{const q=window.__liamQA;let a=q.response25()[0];for(let i=0;i<240&&a.stage!=='craneEnroute';i++)a=q.response25(1000)[0];return a.stage;});
  assert.equal(state,'craneEnroute');
  const crane=await take(p,'crane');return {fire,crane};
 });
};
