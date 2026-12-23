'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const mouse26=require('./mouse26.cjs');

async function fixture(page,kind){
 await page.evaluate(kind=>{
  const b=window.__liam31Bridge,s=b.exportSource().value,template=s.vehicles.find(t=>t.type==='roca_csr')||s.vehicles[0]||{onboardPassengers:0,roundtrips:0};
  const world=new Map(),crossings=[],overpasses=[],route=z=>Array.from({length:45},(_,i)=>[497+i,z]);
  for(const z of [501,504])for(const [x] of route(z))world.set(x+','+z,'rail');
  for(let x=496;x<=525;x++)world.set(x+',499','road');
  for(let z=496;z<=506;z++){
   const k='518,'+z;
   if(world.has(k)&&world.get(k)==='rail'){crossings.push(k);overpasses.push([k,'road']);}
   else world.set(k,'road');
  }
  world.set('500,498','fire');world.set('519,502','house');world.set('527,508','house');
  const train=(id,z,progress,status)=>({...template,id,cars:2,type:'roca_csr',model:'Roca',route:route(z),
    origin:'497,'+z,destination:'541,'+z,at:'497,'+z,progress,status,speed:.0012,railCurrentSpeed:.0012,
    autoService:true,manualSpeed:.0013,manualDirection:1,cruiseMode:false,terminalReached:false,yardBound:false,
    loopService:false,localShuttle:false,intermediateStops:[],nextStopIndex:0});
  const cars=['emergency','moving-crossing'].includes(kind)?[train(2,501,21,'paused'),train(3,504,21,'crashed')]:
   kind==='yard'?[train(2,501,7,'running')]:[train(2,501,13,'blockedWreck'),train(7,504,13,'running'),train(3,kind==='parallel'?504:501,22,kind==='encounter'?'paused':'crashed')];
  if(kind==='parallel')cars[1].progress=35;
  if(kind==='moving-crossing'){cars[0].status='running';cars[0].progress=9;cars[0].speed=.00155;}
  if(kind==='yard'){world.set('498,501','yard');cars[0].route.reverse();cars[0].origin='541,501';cars[0].destination='497,501';cars[0].progress=37;}
  if(kind==='damage'){
   const wreck=cars[2];wreck.wreckMotionElapsed=0;wreck.wreckOffsets=[{side:1.25,along:0,yaw:.28},{side:0,along:0,yaw:0},{side:0,along:0,yaw:0}];
   wreck.crashSeverity='grave';wreck.wreckHitCar=0;
  }
  const wreck=cars.find(t=>t.status==='crashed');
  const incidents=wreck?[{id:1,kind:'train',x:['emergency','moving-crossing'].includes(kind)?518.5:519.5,z:kind==='moving-crossing'?505.5:kind==='emergency'?503.5:wreck.route[0][1]+.5,
   trainIds:[wreck.id],stage:'burning',elapsed:0,fireEmit:0,label:'Accidente',severity:'grave',derailed:true,fireActive:true}]:[];
  if(kind==='reverse'){cars[2].progress=5;incidents[0].x=502.5;}
  Object.assign(s,{vehicles:cars,nextTrainId:20,selectedFleetId:2,incidents,nextIncidentId:2,damagedSites:[],world:[...world],
    groundCrossings:crossings,overpasses,plots:[],elev:[],railSwitches:[],stationTrackTiles:[],busLines:[],metroLines:[],
    tx:kind==='yard'?504:513,tz:501,distance:22,yaw:.45,pitch:.8,liam26AccidentsEnabled:true});
  b.importPayload(s);
  // Opening an imported city resumes its clock. These fixtures advance it explicitly.
  document.querySelector('#timeToggle').click();
  document.querySelector('#autoTrains').checked=false;
  window.__liamQA.forceDraw();
 },kind);
}
async function pick(page,id){
 const p=await page.evaluate(id=>{
  const qa=window.__liamQA;qa.forceDraw();
  return qa.scene23().picks.find(p=>p.id===id&&p.hit===id&&document.elementFromPoint(p.x,p.y)?.id==='scene');
 },id);
 assert(p,'A visible carriage must be selectable on the map for #'+id);
 await page.mouse.click(p.x,p.y);
 // A new city can still be uploading its meshes in a software renderer.
 // Use the regular action deadline and verify the full panel for this train.
 await page.locator('#trainActions').waitFor({state:'visible'});
 assert.equal(await page.locator('#trainActionId').innerText(),'#'+id);
 assert.equal(await page.locator('#trainActions button:not(.close-action)').count(),12);
}
async function sim(page,n){return page.evaluate(n=>{window.__liamQA.simulate(n);return window.__liamQA.scene23();},n);}
const byId=(s,id)=>s.trains.find(t=>t.id===id);

module.exports=async function controls({browser,browserName,begin,run,output,base}){
 async function inspectTerrain(page){
  const menu=page.locator('#startTerrain');await menu.selectOption('flat');
  if(process.platform==='darwin'){
   await menu.focus();await page.keyboard.press('l');
   assert.equal(await menu.inputValue(),'hills','select a landscape using native type-ahead');
   await page.screenshot({path:path.join(output,'terrain-selection-macos.png'),timeout:20000});
   return;
  }
  await menu.click();
  await page.screenshot({path:path.join(output,'terrain-options-'+process.platform+'-'+browserName+'.png')});
  await page.keyboard.press('Home');await page.keyboard.press('ArrowDown');await page.keyboard.press('Enter');
  assert.notEqual(await menu.inputValue(),'flat','landscape must be selectable with the keyboard');
 }
 async function scene(name,fn,config={viewport:{width:1200,height:800}},mode='railplay'){
  if(process.env.RUN_SCOPE==='desktop'&&name!=='map/contrast-mouse-trackpad'&&!name.startsWith('rc56/'))return;
  await run(name,async()=>{
   console.log('START',name);
   const context=await browser.newContext(config),page=await context.newPage(),errors=[];
   page.setDefaultTimeout(browserName==='webkit'?60000:20000);page.setDefaultNavigationTimeout(60000);
   page.on('pageerror',e=>errors.push(e.message));
   page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url());});
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
   try{
    await begin(page,mode,name==='map/contrast-mouse-trackpad'?inspectTerrain:null);
    // Software WebGL can spend the first seconds uploading a large city.
    await page.locator('#timeToggle').click({timeout:browserName==='webkit'?55000:20000});
    assert.match(await page.locator('#timeToggle').innerText(),/Reanudar/);
    const result=await fn(page,context);
    assert.deepEqual(errors,[]);return result;
   }catch(e){await page.screenshot({path:path.join(output,browserName+'-'+name.replaceAll('/','-')+'-failed.png')}).catch(()=>{});throw e;}
   finally{await context.close();}
  });
 }
 await require('./stability56.cjs')({scene,fixture});
 if(process.env.RUN_SCOPE!=='desktop'){

  await require('./coast35.cjs')({scene});
  await require('./terrain34.cjs')({scene,browserName,output});
  await require('./integration33.cjs')({scene,browserName,output});
  await require('./dispatch28.cjs')({scene,fixture,pick,browserName,output});
  await require('./dispatch27.cjs')({scene,fixture,pick,browserName,output});
  await mouse26.construction({scene,fixture,pick,browserName,output});
  await require('./changes25.cjs')({scene,fixture,browserName,output});
  await require('./sculptures.cjs')({scene,begin,browserName,output});
 }
 await scene('map/contrast-mouse-trackpad',async (page,context)=>{
  const samples=await page.locator('select option').evaluateAll(opts=>opts.map(o=>{
   const st=getComputedStyle(o);
   const luminance=color=>color.match(/[\d.]+/g).slice(0,3).map(Number).map(v=>v/255)
    .map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
   const a=luminance(st.color),b=luminance(st.backgroundColor);
   return {option:o.textContent,color:st.color,background:st.backgroundColor,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
  }));assert.deepEqual(samples.filter(o=>o.ratio<4.5||o.background==='rgba(0, 0, 0, 0)'),[]);
  const camera=()=>page.evaluate(()=>window.__liamQA.step23Touch());
  const x=590,y=400,buttons=await mouse26.desktopButtons(page);
  const autoZoom=await page.locator('#scene').evaluate(canvas=>{
   const snapshot=()=>window.__liamQA.step23Touch(),tested=[];
   for(const delta of [-53,-80,-96,100,120,150,40,-42]){
    const a=snapshot();
    const consumed=!canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:delta,bubbles:true,cancelable:true}));
    const b=snapshot();
    if(!consumed||Math.sign(b.distance-a.distance)!==Math.sign(delta)||a.tx!==b.tx||a.tz!==b.tz)throw Error('auto wheel '+delta);
    tested.push(delta);
   }
   const prev=snapshot();
   for(const deltaY of [3,11,24,42,65,65,84,22,11]){
    canvas.dispatchEvent(new WheelEvent('wheel',{deltaY,bubbles:true,cancelable:true}));
    if(snapshot().distance!==prev.distance)throw Error('pad switched to zoom during swipe');
   }
   if(Math.hypot(snapshot().tx-prev.tx,snapshot().tz-prev.tz)<.01)throw Error('pad swipe did not pan');
   const before=snapshot();
   for(const dy of [-12,12]){
    canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:dy,ctrlKey:true,bubbles:true,cancelable:true}));
    if(dy<0&&snapshot().distance>=before.distance)throw Error('Chrome pad pinch');
   }
   const gesture=(type,scale)=>canvas.dispatchEvent(Object.assign(new Event(type,{cancelable:true}),{scale,rotation:0}));
   gesture('gesturestart',1);gesture('gesturechange',1.5);
   if(snapshot().distance>=before.distance*.75)throw Error('native pinch');
   gesture('gesturechange',1);gesture('gestureend',1);
   if(Math.abs(snapshot().distance-before.distance)>.001)throw Error('pinch did not restore distance');
   return tested;
  });
  const scroll=async(dx,dy)=>{
   const before=await camera();await page.mouse.wheel(dx,dy);
   await page.waitForFunction(o=>{
    const s=window.__liamQA.step23Touch();return Math.hypot(s.tx-o.tx,s.tz-o.tz)>.005;
   },before,{timeout:12000});
   const after=await camera();assert.equal(after.distance,before.distance,'pad scroll changed the zoom');
   return [after.tx-before.tx,after.tz-before.tz];
  };
  const vertical=await scroll(0,19),horizontal=await scroll(23,0);
  const up=await scroll(0,-19),left=await scroll(-23,0);
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
  assert(Math.abs(dot(vertical,horizontal))<.05*Math.hypot(...vertical)*Math.hypot(...horizontal),'pad axes should be perpendicular');
  assert(dot(up,vertical)<0&&dot(left,horizontal)<0,'reversing the scroll should reverse the pan');
  const panStart=await camera();await page.mouse.wheel(9,18);
  await page.waitForFunction(o=>Math.hypot(window.__liamQA.step23Touch().tx-o.tx,window.__liamQA.step23Touch().tz-o.tz)>.01,panStart);
  const padPan=await camera();assert.equal(padPan.distance,panStart.distance);
  await page.keyboard.down('Shift');await page.mouse.wheel(12,14);await page.keyboard.up('Shift');
  await page.waitForFunction(o=>Math.abs(window.__liamQA.step23Touch().yaw-o.yaw)>.01,padPan);
  const wheelSetting=page.locator('#wheelCamera'),sideSetting=page.locator('#cameraSideButtons');
  const setControls=async(choice,side)=>{
   await page.locator('#mobileMenu').click();
   const section=page.locator('#mobileDrawerContent > details').filter({has:wheelSetting});
   if(!await section.evaluate(e=>e.open))await section.locator('summary').first().click();
   await wheelSetting.selectOption(choice);if(side!==undefined)await sideSetting.setChecked(side);
   await page.locator('#mobileCloseMenu').click();await page.mouse.move(x,y);
  };
  await setControls('wheel',true);
  const wheelStart=await camera();await page.mouse.wheel(0,-120);
  await page.waitForFunction(v=>window.__liamQA.step23Touch().distance<v,wheelStart.distance);
  const wheelIn=await camera();assert.equal(wheelIn.tx,wheelStart.tx);assert.equal(wheelIn.tz,wheelStart.tz);
  await page.mouse.wheel(0,120);await page.waitForFunction(v=>window.__liamQA.step23Touch().distance>v,wheelIn.distance);
  await scroll(38,0); // lateral tilt on a mouse in wheel mode
  await page.locator('#scene').evaluate(canvas=>{
   canvas.dispatchEvent(new WheelEvent('wheel',{deltaY:-3,deltaMode:1,bubbles:true,cancelable:true}));
  });
  const lines=await camera();assert(lines.distance<wheelStart.distance,'line-based wheels must zoom');
  const sideStep=async(button)=>page.locator('#scene').evaluate((canvas,button)=>{
   const init={button,pointerType:'mouse',bubbles:true,cancelable:true,clientX:590,clientY:400};
   const handled=!canvas.dispatchEvent(new PointerEvent('pointerdown',init));
   canvas.dispatchEvent(new PointerEvent('pointerup',init));return handled;
  },button);
  assert(await sideStep(4));const forward=await camera();assert(forward.distance<lines.distance);
  assert(await sideStep(3));const back=await camera();assert(Math.abs(back.distance-lines.distance)<.00001);
  await setControls('pad',false);
  assert.equal(await sideStep(4),false,'side buttons must remain available to the browser when disabled');
  await scroll(0,120); // ambiguous notch-sized pad scroll in the explicit pad profile
  const saved=await page.evaluate(()=>Object.values(localStorage).some(raw=>{
   try {const p=JSON.parse(raw);return p?.wheel==='pad'&&p?.sideButtons===false;}catch{return false;}
  }));assert(saved,'camera preferences must survive a session');
  return {autoZoom,acceleratingPadPan:true,controlPinch:true,nativePinch:true,platform:process.platform,version:browser.version(),minimumContrast:Math.min(...samples.map(o=>o.ratio)),options:await page.locator('select option').count(),...buttons,padVertical:true,padHorizontal:true,padDiagonal:true,shiftScrollOrbit:true,wheelZoom:true,tiltWheelPan:true,lineWheel:true,optionalSideButtons:true,preferencesSaved:true};
 });
 await scene('rail/manual-clear-track-and-reimpact',async page=>{
  await fixture(page,'parallel');const clear=await sim(page,50);
  assert(byId(clear,2).progress>14,'an unrelated wreck on the parallel track stopped the automatic');
  await fixture(page,'forward');const held=await sim(page,320);
  assert.notEqual(byId(held,2).status,'crashed');assert(byId(held,2).progress>13&&byId(held,2).progress<19);
  const later=await sim(page,40);assert(Math.abs(byId(later,2).progress-byId(held,2).progress)<.02,'automatic should wait only for the occupied block');
  await fixture(page,'forward');await pick(page,2);
  await page.getByRole('button',{name:'Conducir tren',exact:true}).click();
  await page.locator('#trainDriveHUD').waitFor({state:'visible'});
  await page.screenshot({path:path.join(output,browserName+'-driving.png')});
  const impact=await sim(page,230);
  assert.equal(byId(impact,2).status,'crashed');assert.equal(byId(impact,3).status,'crashed');
  assert.notEqual(byId(impact,7).status,'crashed');
  assert(impact.incidents.some(a=>a.ids.includes(2)&&a.ids.includes(3)));
  return {clearProgress:byId(clear,2).progress,impactIds:impact.incidents[0].ids};
 });
 await scene('rail/reverse-impact',async page=>{
  await fixture(page,'reverse');await pick(page,2);await page.locator('#quickTrainDrive').click();
  await page.getByRole('button',{name:/Invertir marcha/}).filter({visible:true}).first().click();
  const end=await sim(page,230);assert.equal(byId(end,2).status,'crashed');assert.equal(byId(end,3).status,'crashed');
  return {ids:end.incidents[0].ids};
 });
 await scene('rail/context-encounter-and-yard',async page=>{
  await fixture(page,'encounter');await pick(page,2);await page.screenshot({path:path.join(output,browserName+'-train-actions.png')});
  const before=await page.evaluate(()=>window.__liamQA.scene23());
  await page.locator('#quickTrainCrash').click();
  const taking=await sim(page,12);assert.equal(byId(taking,2).demo,3);assert(byId(taking,2).progress>byId(before,2).progress);
  assert.equal(byId(taking,3).progress,byId(before,3).progress);
  const hit=await sim(page,300);assert.equal(byId(hit,2).status,'crashed');assert.equal(byId(hit,3).status,'crashed');
  await fixture(page,'yard');await pick(page,2);await page.locator('#quickTrainYard').click();
  const first=await sim(page,8);assert.equal(byId(first,2).status,'running');assert(byId(first,2).progress>37);
  const end=await sim(page,520);assert.equal(byId(end,2).status,'parked');assert.equal(byId(end,2).parkedAtYard,'498,501');
  return {collision:hit.incidents[0].ids,yard:byId(end,2).status};
 });
 await scene('rail/property-impact-and-fire',async page=>{
  await fixture(page,'damage');
  const inspect=()=>page.evaluate(()=>[window.__liamQA.inspect(519,502).cell,window.__liamQA.inspect(527,508).cell]);
  assert.deepEqual(await inspect(),['house','house']);
  const settled=await sim(page,95);assert.deepEqual(settled.incidents[0].damage,[[519,502]]);
  const cells=await inspect();assert(!cells[0]);assert.equal(cells[1],'house');assert(settled.incidents[0].fire);
  return {damage:settled.incidents[0].damage,other:cells[1]};
 });
 await scene('emergency/two-trucks-occupied-crossing-hoses',async page=>{
  await fixture(page,'emergency');await page.locator('#rapidEmergency').click();
  const result=await page.evaluate(()=>{
   const qa=window.__liamQA,seen=new Set();let minTrains=Infinity,minTrucks=Infinity,end;
   for(let i=0;i<900;i++){
    qa.simulate(1);const s=qa.scene23(),a=s.incidents[0];seen.add(a.stage);
    for(const v of a.trucks)for(const t of s.trains)for(const p of t.cars)minTrains=Math.min(minTrains,Math.hypot(v.x-p.x,v.z-p.z));
    if(a.trucks.length===2)minTrucks=Math.min(minTrucks,Math.hypot(a.trucks[0].x-a.trucks[1].x,a.trucks[0].z-a.trucks[1].z));
    if(a.stage==='extinguish'){end=a;qa.forceDraw();break;}
   }
   return {stages:[...seen],minTrains,minTrucks,end};
  });
  assert(result.end,'engines must reach the fire');assert.equal(result.end.trucks.length,2);assert.equal(result.end.crews.length,2);
  assert(result.minTrains>.57,'truck entered train');assert(result.minTrucks>1,'fire engines overlapped');
  assert(result.end.trucks.every(v=>!(Math.floor(v.x)===518&&[501,504].includes(Math.floor(v.z)))),'parked on rails');
  const train=await page.evaluate(()=>window.__liamQA.scene23().trains.find(t=>t.id===2));
  for(const member of result.end.crews){
   assert(member.inReach,'the nozzle team must reach its position');
   const pts=member.path.points;
   for(let i=1;i<pts.length;i++)for(let n=0;n<=10;n++){
    const x=pts[i-1].x+(pts[i].x-pts[i-1].x)*n/10,z=pts[i-1].z+(pts[i].z-pts[i-1].z)*n/10;
    assert(!train.cars.some(p=>Math.abs(p.x-x)<.68&&Math.abs(p.z-z)<.24),'hose crosses the unaffected train');
   }
  }
  await page.screenshot({path:path.join(output,browserName+'-fire-response.png')});
  return {stages:result.stages,engines:result.end.trucks.map(p=>[p.x,p.z]),lines:result.end.crews.length,minTrainDistance:result.minTrains};
 });
 await scene('emergency/moving-train-crossing',async page=>{
  await fixture(page,'moving-crossing');await page.locator('#rapidEmergency').click();
  const r=await page.evaluate(()=>{
   const qa=window.__liamQA;let closest=Infinity,arrived=false,trainTravel=0,occupiedFrames=0,yieldFrames=0,last=null;
   for(let i=0;i<1200;i++){
    qa.simulate(1);const s=qa.scene23(),incident=s.incidents[0],running=s.trains.find(t=>t.id===2);
    for(const engine of incident.trucks)for(const p of running.cars)closest=Math.min(closest,Math.hypot(engine.x-p.x,engine.z-p.z));
    const leading=incident.trucks[0],occupies=running.cars.some(p=>Math.abs(p.x-518.5)<.72&&Math.abs(p.z-501.5)<.5);
    if(occupies&&incident.stage==='enroute'){
     occupiedFrames++;
     if(last&&leading&&Math.hypot(leading.x-last.x,leading.z-last.z)<.00001)yieldFrames++;
    }
    last=leading;trainTravel=running.progress;
    if(incident.stage==='assessing'){arrived=true;break;}
   }
   return {closest,arrived,trainTravel,occupiedFrames,yieldFrames};
  });assert(r.arrived,'fire engines did not clear the crossing');assert(r.closest>.63,'train and engine overlapped');assert(r.occupiedFrames>0,'a moving train must actually occupy the crossing during the response');assert(r.yieldFrames>0,'engines must wait for the moving train');return r;
 });
 for(const mode of ['railplay','town','rail','empty'])await scene('city/'+mode+'/frontages-and-train-actions',async page=>{
  const result=await page.evaluate(()=>{
   const q=window.__liamQA,bridge=window.__liam31Bridge,faces=[];
   for(const [i,dx,dz] of [[0,0,1],[1,-1,0],[2,0,-1],[3,1,0]]){
    const x=552+i*4,z=530;q.build('road',x+dx,z+dz);q.build('house',x,z);faces.push(q.frontage23(x,z));
   }
   q.build('house',573,530);q.build('road',573,529);const late=q.frontage23(573,530);
   const saved=bridge.exportSource().value;saved.tx=560;saved.tz=530;saved.distance=18;bridge.importPayload(saved);q.forceDraw();
   return {faces,late,loaded:q.frontage23(564,530)};
  });
  assert.deepEqual(result.faces.map(f=>[f.type,f.turn]),[['house',0],['house',1],['house',2],['house',3]]);
  assert.equal(result.late.turn,0);assert.equal(result.loaded.turn,3);
  await page.screenshot({path:path.join(output,browserName+'-frontages-'+mode+'.png')});
  await fixture(page,'encounter');await pick(page,2);
  assert(await page.locator('#quickTrainYard').isDisabled(),'without a yard the action must be dimmed');
  assert.equal(await page.locator('#quickTrainDrive').getAttribute('aria-label'),'Conducir tren');
  assert.equal(await page.locator('#quickTrainCrash').getAttribute('aria-label'),'Accidentar tren');
  assert.equal(await page.locator('#quickTrainYard').getAttribute('aria-label'),'Enviar a playón');
  assert(!(await page.locator('#trainDriveHUD').isVisible()),'picking a train should only open quick actions');
  await page.locator('#quickTrainDrive').hover();assert(await page.locator('#trainActionTip').isVisible());
  await page.locator('#quickTrainClose').click();
  await page.evaluate(()=>window.__liamQA.build('yard',540,520));await pick(page,2);assert(await page.locator('#quickTrainYard').isDisabled());
  await page.locator('#yardActionHint').focus();assert.match(await page.locator('#trainActionTip').innerText(),/playón libre conectado/);
  await page.locator('#quickTrainClose').click();const built=await page.evaluate(()=>[502,503].map(z=>window.__liamQA.build('yard',513,z)));
  assert.deepEqual(built,[true,true],'both siding tiles must be built');
  await pick(page,2);
  assert(await page.locator('#quickTrainYard').isEnabled(),JSON.stringify(await page.evaluate(()=>({train:window.__liamQA.scene23().trains.find(t=>t.id===2),yard:window.__liamQA.inspect(513,502),button:document.querySelector('#quickTrainYard').title}))));await page.locator('#quickTrainYard').click();
  const end=await sim(page,470),parked=byId(end,2);assert.equal(parked.parkedAtYard,'513,502');
  assert(Math.hypot(parked.cars[0].x-513.5,parked.cars[0].z-502.5)<.02);
  return {fronts:result.faces.map(f=>f.turn),roadAddedLater:result.late.turn,siding:parked.parkedAtYard};
 },undefined,mode);
 if(browserName==='chromium')await scene('tablet/touch-pan-pinch-rotate',async(page,context)=>{
  const cdp=await context.newCDPSession(page),cam=()=>page.evaluate(()=>window.__liamQA.step23Touch());
  const gesture=async(points,dest)=>{
   const touches=q=>q.map(([x,y],i)=>({id:i+1,x,y}));
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:touches(points)});
   for(let f=1;f<=8;f++)await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:touches(points.map(([x,y],i)=>[x+(dest[i][0]-x)*f/8,y+(dest[i][1]-y)*f/8]))});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const start=await cam();await gesture([[400,420]],[[460,420]]);const p=await cam();assert(Math.hypot(p.tx-start.tx,p.tz-start.tz)>.1);
  await gesture([[340,420],[460,420]],[[386,422],[506,422]]);const two=await cam();
  assert(Math.hypot(two.tx-p.tx,two.tz-p.tz)>.1,'two fingers should drag the map');
  await gesture([[340,420],[460,420]],[[300,420],[500,420]]);const zoom=await cam();assert(zoom.distance<p.distance*.92);
  await gesture([[340,420],[460,420]],[[354,380],[446,460]]);const orbit=await cam();assert(Math.abs(orbit.yaw-zoom.yaw)>.12);
  assert.equal(orbit.pointers,0);
  await gesture([[340,410],[460,410]],[[340,482],[460,482]]);
  const down=await cam();
  assert(Math.hypot(down.tx-orbit.tx,down.tz-orbit.tz)>.1,'vertical swipe should move the map');
  assert.equal(down.pitch,orbit.pitch,'vertical swipe should not tilt');
  assert(Math.abs(down.distance-orbit.distance)<.001,'vertical swipe should not zoom');
  return {pan:true,verticalPan:true,zoom:true,rotate:true};
 },{viewport:{width:820,height:1024},hasTouch:true});
};
