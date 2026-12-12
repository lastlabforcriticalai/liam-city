'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const camera=page=>page.evaluate(()=>window.__liamQA.step23Touch());
const position=s=>[s.tx,s.tz];
const angles=s=>[s.yaw,s.pitch];
const modes=s=>[s.panMode,s.orbitMode];
const drag=async(page,button,start,end)=>{
 await page.mouse.move(start.x,start.y);
 await page.mouse.down({button});
 await page.mouse.move(end.x,end.y,{steps:5});
 await page.mouse.up({button});
 return camera(page);
};
function moved(a,b){
 assert(Math.hypot(b.tx-a.tx,b.tz-a.tz)>.1,'drag did not move the map');
 assert.deepEqual(angles(b),angles(a),'moving the map changed the camera angles');
 assert.equal(b.distance,a.distance);
 assert.deepEqual(modes(b),modes(a));
}
function orbited(a,b){
 assert(Math.abs(b.yaw-a.yaw)>.05,'camera did not turn');
 assert(Math.abs(b.pitch-a.pitch)>.025,'camera did not tilt');
 assert.deepEqual(position(b),position(a),'orbit moved the camera target');
 assert.equal(b.distance,a.distance);
 assert.deepEqual(modes(b),modes(a));
}
async function desktopButtons(page){
 const origin={x:590,y:400},end={x:663,y:427};
 const a=await camera(page);
 assert(a.panMode&&!a.orbitMode);
 const b=await drag(page,'left',origin,end);
 moved(a,b);
 const c=await drag(page,'right',end,origin);
 orbited(b,c);
 const d=await drag(page,'middle',origin,end);
 orbited(c,d);
 await page.keyboard.down('Alt');
 const e=await drag(page,'left',end,origin);
 await page.keyboard.up('Alt');
 moved(d,e);
 return {leftPan:true,rightOrbit:true,rightTilt:true,middleOrbit:true,altDrag:true};
}
async function construction({scene,fixture,pick,browserName,output}){
 for(const mode of ['railplay','town','rail','empty'])await scene('mouse/'+mode+'/camera-and-rail',async page=>{
  const start={x:600,y:400},end={x:660,y:428};
  const aim=()=>page.evaluate(()=>{
   const q=window.__liamQA;
   q.step23SetCamera({tx:560.5,tz:554.5,yaw:0,pitch:.95,distance:17});
   q.forceDraw();return q.step23Touch();
  });
  const cells=()=>page.evaluate(()=>window.__liamQA.snapshot().world);
  const initial=await cells();
  const a=await aim(),b=await drag(page,'left',start,end);moved(a,b);
  const c=await drag(page,'right',end,start);orbited(b,c);
  await page.mouse.move(695,420);
  assert.deepEqual(await camera(page),c,'released button kept dragging');
  assert(await page.locator('#trainActions').isHidden());
  // With hand mode toggled off, Inspect should allow dragging as well.
  await page.locator('#mobilePan').click();
  const inspect=await camera(page);assert.deepEqual(modes(inspect),[false,false]);
  moved(inspect,await drag(page,'left',start,end));
  await page.locator('#mobileOrbit').click();
  const orbit=await camera(page);assert.deepEqual(modes(orbit),[false,true]);
  orbited(orbit,await drag(page,'left',start,end));
  await page.locator('#mobilePan').click();
  await page.locator('[data-dock="infra"]').click();
  await page.locator('#infra [data-tool="rail"]').click();
  const track=await aim();
  assert.deepEqual(modes(track),[false,false]);
  const turned=await drag(page,'right',start,end);orbited(track,turned);
  await page.keyboard.down('Alt');
  const translated=await drag(page,'left',end,start);
  await page.keyboard.up('Alt');moved(turned,translated);
  assert.deepEqual(await cells(),initial,'a navigation drag modified the city');
  const aligned=await aim();
  const [p,q]=await page.evaluate(()=>[558,562].map(x=>window.__liamQA.point25(x,554)));
  const drawn=await drag(page,'left',p,q);
  assert.deepEqual(drawn,aligned,'rail construction moved the camera');
  const after=new Map(await cells());
  for(let x=558;x<=562;x++)assert.equal(after.get(x+',554'),'rail');
  assert.equal(after.size,initial.length+5,'unexpected number of modified cells');
  const result={leftPan:true,rightOrbit:true,explicitOrbit:true,inspectorPan:true,release:true,quickNavigation:true,railCells:5};
  if(mode==='railplay'){
   await fixture(page,'encounter');
   const train=()=>page.evaluate(()=>{
    const q=window.__liamQA;q.forceDraw();
    return q.scene23().picks.find(p=>p.id===2&&p.hit===2&&document.elementFromPoint(p.x,p.y)?.id==='scene');
   });
   const hit=await train();assert(hit);
   const old=await camera(page);
   const pan=await drag(page,'left',hit,{x:hit.x+40,y:hit.y+18});moved(old,pan);
   assert(await page.locator('#trainActions').isHidden());
   const again=await train();assert(again);
   orbited(pan,await drag(page,'right',again,{x:again.x+40,y:again.y+16}));
   assert(await page.locator('#trainActions').isHidden());
   await pick(page,2);
   await page.screenshot({path:path.join(output,browserName+'-rc26-train-click.png')});
   result.trainDragAndClick=true;
  }
  return result;
 },undefined,mode);
}
module.exports={desktopButtons,construction};
