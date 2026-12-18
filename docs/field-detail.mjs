import * as T from './vendor/three.mjs';
import {terrain,layerHeight} from './field-model-data.mjs';
export const reservoirY=(x,z=5.6)=>(layerHeight(x,z,4)+layerHeight(x,z,5))*.5;
export function surfaceTexture(rock=false){
 const c=document.createElement('canvas');c.width=1024;c.height=512;
 const ctx=c.getContext('2d'),pixels=ctx.createImageData(c.width,c.height);
 let seed=321;const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const lut=Float32Array.from({length:65536},random);
 function noise(x,y){
  const u=Math.floor(x),v=Math.floor(y),a=x-u,b=y-v;
  const at=(i,j)=>lut[(i&255)+((j&255)<<8)];
  return (at(u,v)*(1-a)+at(u+1,v)*a)*(1-b)+(at(u,v+1)*(1-a)+at(u+1,v+1)*a)*b;
 }
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
  const m=noise(x/72,y/64),l=noise(x/16,y/11),grain=random(),i=4*(y*c.width+x);
  const f=rock?y*.27+2*m+.7*l+.1*grain:0;
  const shade=rock?109+40*m+35*l+45*grain+38*noise(x*.025,f)+18*Math.sin(f*3):100+75*m+47*l+40*grain;
  pixels.data.set([shade,shade,shade,255],i);
 }
 ctx.putImageData(pixels,0,0);const map=new T.CanvasTexture(c);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;return map;
}
export function environment(scene,renderer,light,low){
 const sky=document.createElement('canvas');sky.width=1024;sky.height=512;
 const ctx=sky.getContext('2d'),g=ctx.createLinearGradient(0,0,0,512);
 for(const [p,c] of [[0,'#0c2135'],[.32,'#6094af'],[.49,'#ffdfa9'],[.51,'#738995'],[.7,'#243646'],[1,'#091321']])g.addColorStop(p,c);
 ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);const sun=ctx.createRadialGradient(384,223,0,384,223,63);sun.addColorStop(0,'#fffce9');sun.addColorStop(1,'#ffefc200');ctx.fillStyle=sun;ctx.fillRect(0,0,1024,512);
 const env=new T.CanvasTexture(sky);env.colorSpace=T.SRGBColorSpace;env.mapping=T.EquirectangularReflectionMapping;scene.environment=env;
 if(!low){renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;light.castShadow=true;light.shadow.mapSize.set(1536,1536);Object.assign(light.shadow.camera,{left:-13,right:13,bottom:-12,top:12,near:.5,far:48});light.shadow.camera.updateProjectionMatrix();light.shadow.normalBias=.012;light.shadow.bias=-.00015;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;}
 const grid=new T.GridHelper(65,65,0x39596c,0x294257);grid.position.y=-7.14;grid.material.transparent=true;grid.material.opacity=.5;scene.add(grid);
 return env;
}
export function details({scene,landRig,offshore,facilities,box,rod,metal,warm,dark,white,red,lx,lz,ly,ox,oz,oy,low}){
 const amber=new T.MeshBasicMaterial({color:0xffc767}),glass=new T.MeshStandardMaterial({color:0x203845,metalness:.65,roughness:.18});
 // Offshore riser and jacket cross-bracing.
 const floor=terrain(ox-.28,oz);
 rod([ox-.28,floor,oz],[ox-.28,oy+.33,oz],.085,metal,offshore);
 for(let y=floor+.16;y<oy;y+=.27)rod([ox-.28,y,oz],[ox-.28,y+.04,oz],.104,warm,offshore);
 for(const z of [-.72,.72])for(const s of [-1,1])rod([ox+s*1.1,-.94,oz+z],[ox-s*1.1,oy,oz+z],.043,warm,offshore);
 for(const [parent,x,y,z,w,d] of [[offshore,ox,oy+.32,oz,2.8,2],[landRig,lx,ly+.17,lz,1.58,1.58]]){
  for(let i=0;i<4;i++){
   const side=i%2?1:-1,along=i<2,point=(u,h)=>[x+(along?u:side)*w/2,y+h,z+(along?side:u)*d/2];
   for(const h of [.105,.21])rod(point(-1,h),point(1,h),.012,warm,parent);
   for(let n=0;n<=8;n++)rod(point(n/4-1,0),point(n/4-1,.21),.012,metal,parent);
   box(...point(.96,.24),.065,.055,.065,amber,parent);
  }
 }
 for(let i=0;i<6;i++){
  box(ox+.55+i*.125,oy+.78,oz-.22,.086,.12,.024,glass,offshore);
  box(lx-1.26+i*.085,ly+.32,lz+.34,.05,.095,.02,glass,landRig);
 }
 for(let i=0;i<3;i++){
  const y=ly+.04+i*.085;
  rod([lx+.5,y,lz-.97],[lx+2.1,y,lz-.97],.037,metal,landRig);
  rod([lx-1.4+i*.12,ly+.3,lz+.28],[lx-1.4+i*.12,ly+.3,3.1],.029,warm,facilities);
 }
 for(const s of [-1,1])rod([ox+1.1,oy+.4,oz+.65+s*.09],[ox+2.23,oy+1.85,oz+.51],.018,warm,offshore);
 rod([ox+2.2,oy+1.85,oz+.51],[ox+2.2,oy+.85,oz+.51],.012,dark,offshore);
 box(ox+2.2,oy+.81,oz+.51,.07,.1,.07,red,offshore);
 for(const [x,y,z,parent] of [[lx,ly+3.52,lz,landRig],[ox-.28,oy+3.32,oz,offshore]])box(x,y,z,.095,.095,.095,amber,parent);
 // Seeded tree clusters and exposed outcrops away from the rig pads.
 let seed=19;const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const o=new T.Object3D();
 for(const trees of [true,false]){
  const count=(low?120:370)*(trees?2:1);
  const batch=new T.InstancedMesh(trees?new T.ConeGeometry(.11,.45,7):new T.DodecahedronGeometry(.11),new T.MeshStandardMaterial({roughness:1,flatShading:true}),count);
  for(let i=0;i<count;i++){
   const x=-8.8+rand()*8.6,z=-5.45+rand()*5.5,y=terrain(x,z),s=.3+rand()*.92;
   o.position.set(x,y+(trees?.17*s:0),z);o.scale.set(s,trees?s:s*.8,s);o.rotation.set(0,rand()*6,trees?0:rand());o.updateMatrix();batch.setMatrixAt(i,o.matrix);batch.setColorAt(i,new T.Color().setHSL(trees?.25+rand()*.12:.08,trees?.32:.11,trees?.15+rand()*.15:.36+rand()*.2));
  }
  batch.castShadow=true;batch.receiveShadow=true;scene.add(batch);
 }
}
export function beacon(){
 const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'#fff8d9');g.addColorStop(.18,'#ffcb67');g.addColorStop(.24,'#ffba4850');g.addColorStop(1,'#ffac2500');
 x.fillStyle=g;x.fillRect(0,0,128,128);x.strokeStyle='#ffdf9b';x.lineWidth=3;x.beginPath();x.arc(64,64,34,0,Math.PI*2);x.stroke();return new T.CanvasTexture(c);
}
