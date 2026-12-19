// Software projection of the same conceptual basin for devices without WebGL.
import {terrain,layerHeight,normalizePhase} from './field-model-data.mjs';
export function createFieldWorld(host,{onSelect,reducedMotion}){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)throw Error('Canvas is unavailable');
 canvas.dataset.renderer='software';canvas.setAttribute('aria-hidden','true');
 canvas.style.touchAction='pan-y';host.append(canvas);
 const colors=['#827360','#b4936c','#5d5653','#a67b55','#e9ae52','#735849','#90827a','#4a4650'];
 let angle=.38,mag=1,depth=0,phase=2,stage='geology',active=true,motion=!reducedMotion;
 let w,h,scale,points=[],drag,frame=0,visible=false,then=0,t=0;
 const reservoir=x=>(layerHeight(x,5.6,4)+layerHeight(x,5.6,5))/2;
 function draw(){
  if(!active||!w||!h)return;
  const co=Math.cos(angle),si=Math.sin(angle),pitch=.39-depth*.33;
  scale=Math.min(w/23,h/18)*mag*(1+depth*.66);
  const project=([x,y,z])=>[w/2+scale*(co*x-si*(z-depth*5)),h/2+scale*((si*x+co*(z-depth*5))*Math.sin(pitch)-(y+1.5+depth*2.6)*Math.cos(pitch))];
  function path(list,color,line=0){
   ctx.beginPath();list.forEach((v,i)=>ctx[i?'lineTo':'moveTo'](...project(v)));
   if(line){ctx.lineWidth=line;ctx.strokeStyle=color;ctx.stroke()}
   else{ctx.closePath();ctx.fillStyle=color;ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=.65;ctx.stroke()}
  }
  const bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#214359');bg.addColorStop(1,'#07111e');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  const edges=[u=>[18*u-9,5.6],u=>[18*u-9,-5.6],u=>[9,11.2*u-5.6],u=>[-9,11.2*u-5.6]];
  for(const k of [co>=0?0:1,si>=0?2:3]){
   const face=Array.from({length:49},(_,i)=>edges[k](i/48));
   const band=j=>face.map(([x,z])=>[x,j<0?Math.max(.05,terrain(x,z)):layerHeight(x,z,j),z]);
   for(let j=7;j>=-1;j--)path([...band(j),...band(j+1).reverse()],j<0?'#17678a':colors[j]);
  }
  const top=(x,z)=>[x,Math.max(.05,terrain(x,z)),z];
  for(let j=0;j<20;j++)for(let i=0;i<36;i++){
   const x=(co>0?i:35-i)*.5-9,z=(co>0?j:19-j)*.56-5.6;
   const a=top(x,z),b=top(x+.5,z),c=top(x+.5,z+.56),d=top(x,z+.56);
   const light=36+(a[1]-c[1])*23;
   path([a,b,c,d],a[1]>.05?'hsl(113 20% '+light+'%)':'hsl(196 62% '+(36+2*Math.sin(t*2+x+z*5))+'%)');
  }
  const ivory='#e0eced',gold='#ffbd5a';
  function rig(x,y,z){
   const leg=(i,r,v)=>[x+(i<2?-r:r),y+v,z+(i%2?-r:r)];
   path([leg(0,1,0),leg(1,1,0),leg(3,1,0),leg(2,1,0)],'#7c96a2');
   for(let i=0;i<4;i++){
    path([leg(i,.69,0),leg(i,.16,3.6)],ivory,2);
    for(let j=0;j<6;j++)path([leg(i,.69-.088*j,j*.6),leg(i^1,.602-.088*j,(j+1)*.6)],gold,1);
   }
   path([[x-.33,y+3.6,z],[x+.33,y+3.6,z]],'#ff7849',4);
  }
  if(phase===0)path([[2,.2,2],[4,.2,2],[3.7,.55,2],[2.3,.55,2]],ivory);
  if(phase>=1&&phase<=3)rig(-4.5,terrain(-4.5,1.65),1.65);
  if(phase>=2&&phase<5){
   for(const x of [5.4,7])for(const z of [-.8,-2.4])path([[x,0,z],[x,1,z]],gold,3);
   rig(6.2,1,-1.6);
   for(let i=0;i<3;i++)path([[-7+i*.65,.5,3],[-7+i*.65,1.2,3]],ivory,scale*.52);
  }
  if(phase>0&&co>0)for(const x of (phase===1?[-4.5]:[-4.5,6.2])){
   const bore=[[x,terrain(x,5.6),5.6],[x,-2,5.6],[x*.8,reservoir(x*.8),5.6],[x*.25,reservoir(x*.25),5.6]];
   path(bore,phase===5?'#b5b6b9':ivory,2.5);
   if(phase===4)for(let i=0;i<3;i++){
    const f=(t*.4)%1;
    ctx.beginPath();ctx.arc(...project(bore[i].map((v,j)=>v*f+bore[i+1][j]*(1-f))),3,0,Math.PI*2);ctx.fillStyle=gold;ctx.fill();
   }
  }
  points=Object.entries({geology:[-6,-2,5.6],reservoir:[0,reservoir(0),5.6],drilling:[-4.5,4.4,1.65],production:[-6.5,1.7,3],offshore:[6.2,4.7,-1.6]}).map(([id,p])=>{
   const [x,y]=project(p);ctx.beginPath();ctx.arc(x,y,id===stage?8:5,0,Math.PI*2);
   ctx.fillStyle=id===stage?gold:'#a3f9ec';ctx.fill();ctx.strokeStyle='#082331';ctx.lineWidth=2;ctx.stroke();return {x,y,id};
  });
 }
 function resize(){
  w=host.clientWidth;h=host.clientHeight;const d=Math.min(devicePixelRatio||1,1.5);
  canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();
 }
 function animate(ms){
  frame=0;if(!active||!visible||!motion||document.hidden)return;
  if(ms-then>=65){t+=Math.min(100,ms-then)/1000;then=ms;draw()}
  frame=requestAnimationFrame(animate);
 }
 function schedule(){if(!frame&&motion&&active&&visible)frame=requestAnimationFrame(animate)}
 const ro=new ResizeObserver(resize),io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()});
 ro.observe(host);io.observe(host);document.addEventListener('visibilitychange',schedule);
 canvas.onpointerdown=e=>{drag=[e.clientX,e.clientY,angle];canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag){angle=drag[2]-(e.clientX-drag[0])*.009;draw()}};
 canvas.onpointercancel=()=>{drag=null};
 canvas.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<7){
   const rect=canvas.getBoundingClientRect(),hit=points.find(p=>Math.hypot(p.x+rect.left-e.clientX,p.y+rect.top-e.clientY)<16);
   if(hit)onSelect(hit.id);
  }
  drag=null;
 };
 resize();
 return {resize,rotate:v=>{angle+=v*Math.PI/180;draw()},zoom:v=>{mag=Math.min(3,Math.max(.6,mag/v));draw()},
 reset(){angle=.38;mag=1;depth=0;draw()},setStage:v=>{stage=v;draw()},setPhase:v=>{phase=normalizePhase(v);draw()},
 setMotion:v=>{motion=v;schedule()},setActive:v=>{active=v;if(v){resize();schedule()}},
 dive:v=>{if(depth!==v){depth=v;draw()}},
 dispose(){active=false;cancelAnimationFrame(frame);ro.disconnect();io.disconnect();document.removeEventListener('visibilitychange',schedule);canvas.remove()}};
}
