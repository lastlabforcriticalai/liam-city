'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

module.exports = async function sculptureTests({scene, begin, browserName, output}) {
 const tablet = {viewport:{width:1024,height:768},hasTouch:true};
 const names = ['cristo','liberty'];
 async function showGallery(page) {
  await page.evaluate(() => {
   // The same IDs and plots occur in cities saved before RC24.
   const q = window.__liamQA;
   q.scenic17Gallery('monuments');
   const labels = document.getElementById('toggleLabels');
   if (labels.getAttribute('aria-pressed') === 'true') labels.click();
   q.step23SetCamera({tx:516,tz:496,distance:22,yaw:-.12,pitch:.24});
   q.forceDraw();
  });
 }
 async function portraitSizes(page) {
  return page.locator('#terrain img.sculpture-icon').evaluateAll(async images => {
   await Promise.all(images.map(img => img.decode()));
   return images.map(img => [img.naturalWidth,img.naturalHeight]);
  });
 }
 async function capture(page, label, view) {
  const png = await page.evaluate(view => {
   const q = window.__liamQA;
   if(view) q.step23SetCamera(view);
   q.forceDraw();
   return document.querySelector('#scene').toDataURL('image/png').split(',')[1];
  },view);
  const file = path.join(output,browserName+'-monuments-'+label+'.png');
  fs.writeFileSync(file,Buffer.from(png,'base64'));
 }
 await scene('monuments/tablet-styles-and-save', async (page,context) => {
  await showGallery(page);
  assert.deepEqual(await portraitSizes(page),[[120,136],[120,136]]);
  const renderer = await page.evaluate(() => window.__liamQA.performance().renderer);
  if(browserName==='chromium') assert.equal(renderer,'WebGL','Inspect the 3D renderer in Chromium');
  const results = {};
  for (const [style,quality,light] of [['classic','high','day'],['diorama','low','day'],['diorama','high','day'],['diorama','high','night']]) {
   const meshes = await page.evaluate(([style,quality,light,names]) => {
    const q=window.__liamQA;
    q.setQuality(quality);q.setLightPreset(light);
    document.querySelector('.mode-btn[data-mode="'+style+'"]').click();
    q.forceDraw();
    return names.map(name=>q.architecturePreview(name));
   },[style,quality,light,names]);
   for(const mesh of meshes) {
    assert.equal(mesh.invalid,0);assert(mesh.withinParcel,mesh.type+' reaches an adjacent plot');
   }
   const key=style+'-'+quality+'-'+light;
   results[key]=meshes.map(m=>m.triangles);
   await capture(page,key);
  }
  for(let i=0;i<2;i++) {
   assert(results['classic-high-day'][i]>1200);
   assert(results['diorama-low-day'][i]>results['classic-high-day'][i]);
   assert(results['diorama-high-day'][i]>results['diorama-low-day'][i]);
  }
  if(renderer==='WebGL') {
   const zoomed=await page.evaluate(()=>{
    const q=window.__liamQA;
    q.step23SetCamera({distance:57});q.forceDraw();
    const before=q.performance().staticBuilds;
    document.querySelector('#scene').dispatchEvent(new WheelEvent('wheel',{deltaY:-200,ctrlKey:true,cancelable:true}));
    q.forceDraw();
    return q.step23Touch().distance<34 && q.performance().staticBuilds>before;
   });
   assert(zoomed,'Zooming toward a statue should rebuild its higher detail mesh');
  }
  await page.evaluate(()=>window.__liamQA.setLightPreset('day'));
  await capture(page,'cristo',{tx:512,tz:498.7,distance:12,yaw:.08,pitch:.14});
  await capture(page,'liberty',{tx:520,tz:495,distance:23,yaw:-.16,pitch:.23});
  await capture(page,'rear',{tx:516,tz:507,distance:23,yaw:2.76,pitch:.21});
  assert(await page.evaluate(()=>window.__liamQA.save()));
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller && window.__liamPWA.getState().ready);
  await context.setOffline(true);
  await page.reload({waitUntil:'load'});
  await page.waitForFunction(()=>!!window.__liamQA);
  const saved=await page.evaluate(()=>{
   const q=window.__liamQA;
   if(!q.load())throw Error('No se recuperó la ciudad');
   q.forceDraw();
   return q.snapshot().world.filter(site=>['cristo','liberty'].includes(site[1])).map(site=>site[1]).sort();
  });
  assert.deepEqual(saved,names);
  assert.deepEqual(await portraitSizes(page),[[120,136],[120,136]]);
  return {renderer,shots:Object.keys(results),triangles:results,offline:saved};
 },tablet);
 await scene('monuments/map-without-webgl', async page => {
  await page.addInitScript(()=>{
   const get=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...args){
    return /^(experimental-)?webgl2?$/.test(type)?null:get.call(this,type,...args);
   };
  });
  await begin(page,'railplay');
  await showGallery(page);
  assert.equal(await page.evaluate(()=>window.__liamQA.performance().renderer),'Canvas 2D');
  assert.deepEqual(await portraitSizes(page),[[120,136],[120,136]]);
  await page.waitForFunction(()=>{
   const q=window.__liamQA;
   q.step23SetCamera({tx:516,tz:502,distance:14,yaw:0,pitch:.6});q.forceDraw();
   const el=document.querySelector('#scene'),c=el.getContext('2d');
   const d=c.getImageData(0,0,el.width,el.height).data;
   let greenCopper=0,paleStone=0;
   // Only the two 4 x 4 parcels in the middle strip of this gallery.
   const scale=360/14;
   for(const [i,center] of [el.width/2-4*scale,el.width/2+4*scale].entries()){
    for(let y=Math.floor(el.height/2-scale*1.6);y<el.height/2+scale*1.6;y+=2)
     for(let x=Math.floor(center-scale*1.6);x<center+scale*1.6;x+=2){
      const j=(y*el.width+x)*4, r=d[j],g=d[j+1],b=d[j+2];
      if(i===0&&r>141&&r>=g&&g>b&&r-b<28)paleStone++;
      if(i===1&&g-r>27&&g-b>8&&b>85)greenCopper++;
     }
   }
   return greenCopper>8&&paleStone>30;
  },null,{timeout:15000});
  await capture(page,'canvas-2d');
  return {renderer:'Canvas 2D',portraitCount:2};
 },{viewport:{width:768,height:1024},hasTouch:true});
};
