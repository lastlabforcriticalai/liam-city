'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');

module.exports=async ({scene,browserName,output})=>{
 const shot=(p,name)=>p.screenshot({path:path.join(output,browserName+'-rc33-'+name+'.png'),timeout:40000});
 const closeTip=async p=>{if(await p.isVisible('#liam30TipClose'))await p.click('#liam30TipClose')};
 const tap=async(p,x,z,mouse=false)=>{
  const pt=await p.evaluate(([x,z])=>window.__liamQA.point25(x,z),[x,z]);
  if(mouse)await p.mouse.click(pt.x,pt.y);else await p.touchscreen.tap(pt.x,pt.y);
 };
 const config={viewport:{width:1024,height:768},hasTouch:true};
 await scene('integration33/station-editor-and-parallel-lines',async p=>{
  await closeTip(p);
  await p.evaluate(()=>{
   const q=window.__liamQA;
   for(let x=492;x<=508;x++)for(const z of [526,527])q.build('road',x,z);
   q.step23SetCamera({tx:500.5,tz:526.5,yaw:0,pitch:1.12,distance:17});q.forceDraw();
  });
  await p.click('[data-dock="infra"]');await p.click('#infra [data-tool="metroRail"]');
  for(const z of [526,527]){
   const [a,b]=await p.evaluate(z=>[494,506].map(x=>window.__liamQA.point25(x,z)),z);
   await p.mouse.move(a.x,a.y);await p.mouse.down();
   await p.mouse.move(b.x,b.y,{steps:8});await p.mouse.up();
  }
  const build=await p.evaluate(()=>{
   const q=window.__liamQA;
   for(const z of [526,527])for(const x of (z===526?[494,498,506]:[494,506])){
    q.build('metroStation',x,z);q.build('metroEntrance',x,z===526?525:528);
   }
   q.simulate(100);q.forceDraw();
   const s=window.__liam31Bridge.exportSource().value;
   return {edges:s.metroEdges30.length,lines:s.metroLines.map(l=>({path:l.path,stops:l.metro24Stops.length,moved:l.vehicles.some(v=>v.progress>0)}))};
  });
  assert.equal(build.edges,24);assert.equal(build.lines.length,2);
  for(const l of build.lines){assert(l.moved);assert.equal(l.path.length,13);assert.equal(new Set(l.path.map(pt=>pt[1])).size,1);}
  assert.deepEqual(build.lines.map(l=>l.stops).sort(),[2,3]);
  await p.tap('#metroNameTool29');
  const edit=async(mouse=false)=>{await tap(p,494,526,mouse);await p.waitForSelector('#nameInput29');};
  await edit();
  const dialog=p.locator('#nameDialog29'),input=p.locator('#nameInput29');
  assert.equal(await dialog.locator('form').count(),0,'An embedded preview can block all form submissions');
  await input.fill('   ');await dialog.locator('[value=save]').tap();assert(await p.isVisible('#nameError33'));
  const name='Estación de subte Liam';
  await input.fill(' '+name+' ');await dialog.locator('[value=save]').tap();assert(await dialog.isHidden());
  await edit(true);assert.equal(await input.inputValue(),name);
  await input.fill('No cambiar');await dialog.locator('[value=cancel]').click();assert(await dialog.isHidden());
  await edit();assert.equal(await input.inputValue(),name);await input.press('Escape');assert(await dialog.isHidden());
  await edit(true);await input.fill('Liam · Quilmes');await input.press('Enter');assert(await dialog.isHidden());
  const data=await p.evaluate(()=>{
   const q=window.__liamQA;if(!q.save()||!q.load())throw Error('Station save/load failed');
   q.forceDraw();const s=window.__liam31Bridge.exportSource().value;
   return {name:new Map(s.metroNames29).get('494,526'),surface:new Map(s.names).get('494,526'),
    lines:s.metroLines.length,edges:s.metroEdges30.length,labels:s.metroLabels29,menu:document.getElementById('metroFrom').textContent};
  });
  assert.equal(data.name,'Liam · Quilmes');assert.notEqual(data.surface,data.name);
  assert.equal(data.edges,24);assert.equal(data.lines,2);assert(data.labels&&data.menu.includes(data.name));
  await shot(p,'parallel');return data;
 },config);
 await scene('integration33/edit-line-and-reopen',async p=>{
  await closeTip(p);
  await p.evaluate(()=>{
   const q=window.__liamQA;
   for(let x=494;x<=506;x++){q.build('road',x,526);q.build('metroRail',x,526);}
   for(const x of [494,498]){q.build('metroStation',x,526);q.build('metroEntrance',x,525);}
   q.step23SetCamera({tx:500.5,tz:526.5,yaw:0,pitch:1.12,distance:17});q.forceDraw();
  });
  if(!await p.isVisible('#metroViewToggle'))await p.click('.rc23-views');
  await p.click('#metroViewToggle');await p.click('#subwayLine');
  await p.locator('#metroList button').first().click();
  await p.fill('#metroLineName','Roja');await p.fill('#metroCount','1');
  await p.evaluate(()=>{
   const q=window.__liamQA;
   q.build('metroStation',506,526);q.build('metroEntrance',506,525);
   document.querySelector('#metroColor29').value='#cd3030';
  });
  await p.selectOption('#metroFrom','494,526');await p.selectOption('#metroTo','506,526');
  await p.click('#metroCreate');
  const data=await p.evaluate(()=>{
   const q=window.__liamQA;
   q.simulate(360);q.forceDraw();const before=window.__liam31Bridge.exportSource().value.metroLines;
   if(!q.save()||!q.load())throw Error('line save failed');
   const after=window.__liam31Bridge.exportSource().value.metroLines;
   return {lines:after.length,name:after[0].name,color:after[0].color,path:after[0].path.length,stops:after[0].metro24Stops.map(x=>x.index),
    before:before[0].vehicles[0].progress,after:after[0].vehicles[0].progress,active:!after[0].suspended};
  });
  assert.equal(data.lines,1);assert(data.active);assert.equal(data.path,13);assert.equal(data.color,'#cd3030');assert.equal(data.name,'Roja');
  assert.deepEqual(data.stops,[0,4,12]);assert(data.before>4&&data.before===data.after,JSON.stringify(data));
  await shot(p,'line');return data;
 },{viewport:{width:768,height:1024},hasTouch:true},'empty');
 await scene('integration33/architecture-and-construction',async p=>{
  await closeTip(p);
  const result=await p.evaluate(()=>{
   const q=window.__liamQA,read=()=>window.__liam31Bridge.exportSource().value;
   const built=['house','rowHomes','townHall','ypf','alvear'].map((id,i)=>q.build(id,[594,596,600,605,612][i],600));
   for(let x=593;x<=616;x++)q.build('road',x,599);
   if(!q.build('upgradeBuilding',594,600))throw Error('Cannot start upgrade');
   const job=read().construction31[0][1];
   q.construction33(job.total/2);if(!q.save()||!q.load())throw Error('construction save failed');
   const pending=read().construction31[0][1];
   q.step23SetCamera({tx:605,tz:601,distance:28,pitch:.65,yaw:2.85});q.forceDraw();
   return {built,total:job.total,pending:pending.remaining,heights:['ypf','alvear'].map(t=>q.height33(t))};
  });
  assert(result.built.every(Boolean));assert.equal(result.pending,result.total/2);
  assert(Math.abs(result.heights[0]-8)<.01&&Math.abs(result.heights[1]-11.76)<.01);
  await shot(p,'works');
  const done=await p.evaluate(t=>{
   const q=window.__liamQA;q.construction33(t);q.forceDraw();
   const s=window.__liam31Bridge.exportSource().value;
   return {tier:new Map(s.upgradeLevels).get('594,600'),jobs:s.construction31.length};
  },result.pending);
  assert.deepEqual(done,{tier:2,jobs:0});return {result,done};
 },config);
};
