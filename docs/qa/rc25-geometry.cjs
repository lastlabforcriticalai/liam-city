'use strict';
// Comprobación adicional de la geometría de RC25, ejecutable desde la raíz.
// Lee la implementación del juego y sustituye el terreno por un plano de altura cero.
// Los mapas sintéticos corresponden a combinaciones de capas, no a partidas personales.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
function code(start,end){
 const i=html.indexOf(start),j=html.indexOf(end,i);
 assert(i>=0&&j>i,'No se encontró '+start+' en RC25');
 return html.slice(i,j);
}
const line=start=>code(start,'\n');
const world=new Map(),overpasses=new Map(),groundCrossings=new Set(),cell=(x,z)=>x+','+z;
const ctx={
 world,overpasses,groundCrossings,
 read:(x,z)=>world.get(cell(x,z)),overlayAt:(x,z)=>overpasses.get(cell(x,z)),
 tileHeight:()=>0,trackRevision:0
};
vm.runInNewContext([
 line('const key=(x,z)'),line('const clamp=(v,a,b)'),line('const CARDINAL=['),
 line('const isRail=t=>'),line('const isCrossingTrack=t=>'),
 code('let bridgeProfileCache=null;', 'function placeTrainOnGrade'),
 code('function levelCrossingAt(', 'function crossingCloseRequested(')].join('\n'),ctx);
let count=0,maxStep=0,old=0,pointChecks=0;
const scenarios={};
const spans=[1,3,5,7,9,13,15,19,21,23,31,51,81];
const layers=['new','old-bridge-under-road','old-ground-road','old-ground-rail'];
for(const axis of ['x','z'])for(const len of spans)
for(const orientation of layers)for(const type of ['road','avenue']){
 const radius=(len-1)/2;
 const addr=i=>axis==='x'?[500+i,500]:[500,500+i];
 const key=i=>cell(...addr(i));
 for(const road of [...new Set([0,radius-1,1-radius,...(orientation==='new'?[radius,-radius]:[])])]){
  if(orientation!=='new'&&radius<1||Math.abs(road)>radius)continue;
  world.clear();overpasses.clear();groundCrossings.clear();ctx.trackRevision++;
  for(let i=-radius-8;i<=radius+8;i++)world.set(key(i),Math.abs(i)<=radius?'bridge':'rail');
  const k=key(road);
  if(orientation==='new'){world.set(k,type);overpasses.set(k,'bridge');}
  if(orientation==='old-bridge-under-road'){overpasses.set(k,type);}
  if(orientation==='old-ground-rail'){world.set(k,'rail');overpasses.set(k,type);groundCrossings.add(k);}
  if(orientation==='old-ground-road'){world.set(k,type);overpasses.set(k,'rail');groundCrossings.add(k);}
  // Un paso a nivel independiente debe conservar la barrera.
  world.set('650,532','rail');overpasses.set('650,532','road');
  const crossing=ctx.railDeckAt(...addr(road));
  assert(crossing&&crossing.rise>=1.71&&!crossing.pier&&!ctx.levelCrossingAt(...addr(road)));
  assert(ctx.levelCrossingAt(650,532));
  const piers=[...ctx.railDeckProfile().values()].filter(v=>v.pier).map(v=>v[axis]).sort((a,b)=>a-b);
  assert(piers.every((p,i)=>!i||p-piers[i-1]>=4));
  const y=(i)=>{const [x,z]=addr(i);return ctx.railSurfaceY(x+.5,z+.5)};
  assert(y(-radius-8)===0&&y(radius+8)===0);
  for(let i=-radius-7;i<=radius+7;i++){
   const a=y(i+.5-1e-6),b=y(i+.5+1e-6);
   assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<.00003,JSON.stringify({axis,len,road,i,a,b}));
   maxStep=Math.max(maxStep,Math.abs(a-b));pointChecks++;
  }
  count++;if(orientation!=='new')old++;
  scenarios[orientation]=(scenarios[orientation]||0)+1;
 }
}
console.log(JSON.stringify({count,old,pointChecks,maxStep,scenarios}));
