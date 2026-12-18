// Layered motion for the original coastal cutaway. This is an educational
// illustration, not a physical seismic, reservoir or equipment simulation.
export const SCENE_WIDTH=1536, SCENE_HEIGHT=1024;
const TAU=2*Math.PI;
export const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
export function motionOffset(t,amplitude,period,phase=0){
  return amplitude*Math.sin(TAU*t/period+phase);
}
export function pointOnPath(points,progress){
  if(!points.length)return null;
  if(points.length===1)return [...points[0]];
  const lengths=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
  const total=lengths.reduce((a,b)=>a+b,0);
  if(total===0)return [...points[0]];
  let remaining=clamp(progress,0,1)*total;
  for(let i=0;i<lengths.length;i++){
    const length=lengths[i];
    if(length===0)continue;
    if(remaining<=length||i===lengths.length-1){
      const q=clamp(remaining/length,0,1);
      return [points[i][0]+(points[i+1][0]-points[i][0])*q,points[i][1]+(points[i+1][1]-points[i][1])*q];
    }
    remaining-=length;
  }
  return [...points[points.length-1]];
}
export const MOTION_PATCHES=[
  // Animate the actual photographic-style textures, not cartoon overlays.
  {kind:'wave',x:822,y:331,w:197,h:146,feather:25,phase:.8},
  {kind:'wave',x:1238,y:280,w:290,h:170,feather:24,phase:2.2},
  {kind:'aircraft',x:698,y:98,w:195,h:73,feather:13},
  {kind:'satellite',x:1229,y:36,w:205,h:115,feather:14},
  {kind:'vessel',x:1360,y:289,w:168,h:92,feather:17}
];
const seismicPaths=[
  [[184,445],[231,525],[286,605],[319,533],[360,436]],
  [[211,442],[249,528],[286,605],[322,493],[331,446]],
  [[280,451],[281,529],[286,605],[318,529],[349,451]],
  [[1210,459],[1225,534],[1251,574],[1306,495],[1340,457]],
  [[1239,459],[1244,533],[1251,574],[1290,501],[1320,449]],
  [[1183,581],[1216,631],[1251,675],[1338,558],[1391,449]],
  [[1237,591],[1251,675],[1324,562],[1366,454]]
];
const wellPaths=[
  [[465,728],[465,637],[465,520],[465,434]],
  [[990,770],[1032,751],[1069,726],[1096,687],[1112,644],[1118,596],[1118,510],[1118,449]]
];
function makeCanvas(doc,width,height){
  const canvas=doc.createElement('canvas');
  canvas.width=width;canvas.height=height;
  return canvas;
}
function createPatch(doc,spec){
  const {w,h,feather}=spec;
  const surface=makeCanvas(doc,w,h),mask=makeCanvas(doc,w,h);
  const ctx=surface.getContext('2d'),m=mask.getContext('2d');
  if(!ctx||!m)return null;
  const x=m.createLinearGradient(0,0,w,0);
  x.addColorStop(0,'transparent');x.addColorStop(feather/w,'white');
  x.addColorStop(1-feather/w,'white');x.addColorStop(1,'transparent');
  m.fillStyle=x;m.fillRect(0,0,w,h);
  const y=m.createLinearGradient(0,0,0,h);
  y.addColorStop(0,'transparent');y.addColorStop(feather/h,'white');
  y.addColorStop(1-feather/h,'white');y.addColorStop(1,'transparent');
  m.globalCompositeOperation='destination-in';m.fillStyle=y;m.fillRect(0,0,w,h);
  return {...spec,surface,mask,ctx};
}
function drawPatch(ctx,image,p,t){
  const {x,y,w,h,kind,phase=0}=p,c=p.ctx;
  c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);
  if(kind==='wave'){
    for(let r=0;r<h;r+=6){
      const band=Math.min(6,h-r);
      const dx=motionOffset(t+r*.045,4.5,4.8,phase)+motionOffset(t+r*.023,1.5,2.1,phase);
      const dy=motionOffset(t+r*.063,1.7,3.6,phase);
      c.drawImage(image,x-dx,y+r-dy,w,band,0,r,w,band);
    }
  } else {
    const dx=kind==='aircraft'?motionOffset(t,19,15):kind==='satellite'?motionOffset(t,12,24,.5):motionOffset(t,6.5,6.5);
    const dy=kind==='aircraft'?motionOffset(t,2.7,9):kind==='satellite'?motionOffset(t,4,18):motionOffset(t,2.8,3.2,.4);
    c.drawImage(image,x-dx,y-dy,w,h,0,0,w,h);
  }
  c.globalCompositeOperation='destination-in';c.drawImage(p.mask,0,0);
  c.globalCompositeOperation='source-over';
  ctx.drawImage(p.surface,x,y);
}
function drawPulse(ctx,path,progress,color,radius){
  const opacity=Math.min(1,progress*12,(1-progress)*12);
  if(opacity<=0)return;
  const p=pointOnPath(path,progress);
  if(!p)return;
  ctx.save();ctx.globalAlpha=opacity;
  for(let j=8;j>=0;j--){
    const q=pointOnPath(path,Math.max(0,progress-j*.009));
    const strength=(1-j/10)*.52;
    ctx.globalAlpha=opacity*strength;
    ctx.fillStyle=color;ctx.beginPath();ctx.arc(q[0],q[1],radius*.42,0,TAU);ctx.fill();
  }
  ctx.globalAlpha=opacity*.9;
  const tint=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],radius*3.5);
  tint.addColorStop(0,'rgba(255,255,240,.95)');tint.addColorStop(.25,color);tint.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=tint;ctx.beginPath();ctx.arc(p[0],p[1],radius*3.5,0,TAU);ctx.fill();
  ctx.restore();
}
function drawScans(ctx,t){
  // A faint sweep follows the existing aerial survey beam.
  const dx=motionOffset(t,19,15),dy=motionOffset(t,2.7,9);
  const phase=(t%5.5)/5.5,top=[800+dx,146+dy],end=[706+phase*104,228+phase*4];
  ctx.save();
  const beam=ctx.createLinearGradient(top[0],top[1],end[0],end[1]);
  beam.addColorStop(0,'rgba(190,231,250,0.05)');beam.addColorStop(.85,'rgba(184,229,255,0.34)');beam.addColorStop(1,'rgba(184,229,255,0)');
  ctx.strokeStyle=beam;ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(...top);ctx.lineTo(...end);ctx.stroke();
  const sx=1322+motionOffset(t,12,24,.5),sy=105+motionOffset(t,4,18);
  for(let i=0;i<3;i++){
    const a=((t/4.2+i/3)%1),r=17+a*63;
    ctx.strokeStyle='rgba(230,247,255,'+(.36*(1-a))+')';ctx.lineWidth=1.3;
    ctx.beginPath();ctx.arc(sx,sy,r,Math.PI*.59,Math.PI*1.05);ctx.stroke();
  }
  ctx.restore();
}
function drawRigLights(ctx,t){
  for(const [x,y,phase] of [[399,207,0],[1150,211,1.5],[1036,359,.5],[1200,367,2.4]]){
    const strength=.22+.35*(.5+.5*Math.sin(t*2.2+phase));
    const gradient=ctx.createRadialGradient(x,y,0,x,y,7);
    gradient.addColorStop(0,'rgba(255,225,150,'+strength+')');
    gradient.addColorStop(1,'rgba(255,225,150,0)');
    ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(x,y,7,0,TAU);ctx.fill();
  }
}
export function startFieldMotion(doc=document,win=window){
  const canvas=doc.getElementById('field-animation'),image=doc.querySelector('.field-atlas-art'),button=doc.getElementById('field-motion-toggle');
  if(!canvas||!image||!button)return null;
  const ctx=canvas.getContext('2d');
  if(!ctx||!win.requestAnimationFrame)return null;
  const reduced=win.matchMedia?.('(prefers-reduced-motion: reduce)');
  let running=!reduced?.matches,visible=true,loaded=false,frame=0,last=null,elapsed=0,lastDraw=-Infinity;
  let patches=[];
  function updateButton(){
    button.hidden=false;
    button.textContent=running?'Pause motion':'Play motion';
    button.setAttribute('aria-label',running?'Pause field animation':'Play field animation');
  }
  function resize(){
    const rect=canvas.getBoundingClientRect();
    const width=Math.max(1,Math.min(SCENE_WIDTH,Math.round(rect.width*Math.min(win.devicePixelRatio||1,2))));
    const height=Math.max(1,Math.round(width*SCENE_HEIGHT/SCENE_WIDTH));
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
    ctx.setTransform(width/SCENE_WIDTH,0,0,height/SCENE_HEIGHT,0,0);
    if(loaded&&(!running||!visible)){
      if(elapsed>0)draw();else ctx.clearRect(0,0,SCENE_WIDTH,SCENE_HEIGHT);
    }
  }
  function draw(){
    ctx.clearRect(0,0,SCENE_WIDTH,SCENE_HEIGHT);
    for(const patch of patches)drawPatch(ctx,image,patch,elapsed);
    drawScans(ctx,elapsed);
    seismicPaths.forEach((path,i)=>drawPulse(ctx,path,(elapsed/(4.6+i*.08)+i*.16)%1,i<3?'#ffe1a1':'#b5f0ff',3.1));
    wellPaths.forEach((path,i)=>drawPulse(ctx,path,(elapsed/(6.5+i*.8)+i*.34)%1,'#ffcb71',3.2));
    drawRigLights(ctx,elapsed);
  }
  function canRun(){return running&&visible&&loaded&&!doc.hidden;}
  function stop(){
    if(frame)win.cancelAnimationFrame(frame);
    frame=0;last=null;lastDraw=-Infinity;
  }
  function schedule(){if(canRun()&&!frame)frame=win.requestAnimationFrame(tick);}
  function tick(now){
    frame=0;
    if(!canRun()){last=null;return;}
    if(last!==null)elapsed+=Math.min((now-last)/1000,.1);
    last=now;
    // Limit canvas drawing to about 30 fps, even on high-refresh displays.
    if(now-lastDraw>=31){draw();lastDraw=now;}
    schedule();
  }
  function setRunning(value){running=Boolean(value);updateButton();if(running)schedule();else stop();}
  function ready(){
    if(loaded||!image.naturalWidth)return;
    patches=MOTION_PATCHES.map(spec=>createPatch(doc,spec)).filter(Boolean);
    if(patches.length!==MOTION_PATCHES.length)return;
    loaded=true;resize();updateButton();schedule();
  }
  button.addEventListener('click',()=>setRunning(!running));
  reduced?.addEventListener?.('change',event=>{if(event.matches)setRunning(false);});
  doc.addEventListener('visibilitychange',()=>{if(doc.hidden)stop();else schedule();});
  if(win.IntersectionObserver)new win.IntersectionObserver(entries=>{
    visible=entries.some(e=>e.isIntersecting);
    if(visible)schedule();else stop();
  },{threshold:0}).observe(canvas);
  if(win.ResizeObserver)new win.ResizeObserver(resize).observe(canvas);
  else win.addEventListener('resize',resize);
  if(image.complete)ready();else image.addEventListener('load',ready,{once:true});
  return {setRunning,isRunning:()=>running};
}
if(typeof document!=='undefined'&&typeof window!=='undefined')startFieldMotion();
