// Procedural 3D land rig with a cutaway of the well below ground, built with Three.js.
// Educational and generic: not a manufacturer's rig and not to scale.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {equipment,byId,stages} from './rig-data.mjs';

const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.55,metalness:.55,...o});
function canvasTexture(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t;}
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const speckle=(g,w,h,n,colors,size)=>{for(let i=0;i<n;i++){g.fillStyle=colors[i%colors.length];g.beginPath();g.ellipse(rnd()*w,rnd()*h,rnd()*size+.6,rnd()*size*.5+.5,rnd()*3,0,7);g.fill();}};
export const DEPTH=46;
const LAYERS=[[0,'#c9a66b','Sand and gravel'],[6,'#8c8a7e','Clay'],[13,'#b9b39a','Limestone'],[22,'#6f6a66','Shale'],[30,'#a98f6f','Siltstone'],[35,'#5d5750','Cap rock'],[39,'#d9a94f','Reservoir sandstone']];
function strataTexture(){return canvasTexture(512,1024,(g,w,h)=>{
 LAYERS.forEach(([top,color],i)=>{const y0=top/DEPTH*h,y1=(LAYERS[i+1]?.[0]??DEPTH)/DEPTH*h;g.fillStyle=color;g.fillRect(0,y0,w,y1-y0+2);
  g.save();g.beginPath();g.rect(0,y0,w,y1-y0);g.clip();g.translate(0,y0);speckle(g,w,y1-y0,(y1-y0)*5,['rgba(40,30,20,.35)','rgba(255,245,220,.28)'],i===0?4:2.6);
  g.strokeStyle='rgba(40,30,20,.3)';for(let y=12;y<y1-y0;y+=14+rnd()*14){g.beginPath();g.moveTo(0,y);for(let x=0;x<=w;x+=64)g.lineTo(x,y+(rnd()-.5)*7);g.stroke();}g.restore();});
});}
const groundTexture=()=>{const t=canvasTexture(512,512,(g,w,h)=>{g.fillStyle='#b59c72';g.fillRect(0,0,w,h);speckle(g,w,h,9000,['#8f7a55','#cdb78b','#a08a63','#776548'],2.6);});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,3);return t;};

export function createRigViewer(container,{onSelect,onStage}={}){
 seed=7;
 const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;
 const canvas=renderer.domElement;container.appendChild(canvas);canvas.setAttribute('aria-label','Interactive 3D drilling rig and well cutaway. Drag to orbit, scroll to zoom, select equipment for details.');
 const scene=new THREE.Scene();
 scene.background=canvasTexture(8,256,(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#4f87bd');s.addColorStop(.65,'#b9d6ea');s.addColorStop(1,'#e8ddc6');g.fillStyle=s;g.fillRect(0,0,w,h);});
 const pmrem=new THREE.PMREMGenerator(renderer);scene.environment=pmrem.fromScene(new RoomEnvironment(),.04).texture;
 const sun=new THREE.DirectionalLight(0xfff0d4,2.3);sun.position.set(35,60,45);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-50,right:50,top:65,bottom:-60,near:1,far:220});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;
 scene.add(sun,new THREE.HemisphereLight(0xdcecff,0x8a765a,.55));

 const M={
  steel:std(0x9aa3ab,{roughness:.38,metalness:.8}),dark:std(0x2e353c,{roughness:.55}),pipe:std(0xb7bec5,{roughness:.3,metalness:.9}),
  red:std(0xa8382c,{roughness:.45,metalness:.35}),white:std(0xe4e2da,{roughness:.6,metalness:.2}),yellow:std(0xe2a622,{roughness:.45,metalness:.3}),
  blue:std(0x2f5b7c,{roughness:.5,metalness:.4}),green:std(0x4d6b4a,{roughness:.6,metalness:.3}),rubber:std(0x121416,{roughness:.9,metalness:0}),
  grate:std(0x5b626a,{roughness:.75,metalness:.6}),concrete:std(0x9c9a92,{roughness:1,metalness:0}),orange:std(0xd9661f,{roughness:.6,metalness:.1}),
  mud:std(0x6b4f34,{roughness:.25,metalness:.1}),gold:std(0xd5ab55,{roughness:.35,metalness:.85}),teal:std(0x1f8a80,{roughness:.4,metalness:.6}),
  cutter:std(0x15171a,{roughness:.2,metalness:.9}),glass:std(0x274a63,{roughness:.1,metalness:.8})
 };
 const cementMat=std(0xffffff,{roughness:1,metalness:0,side:THREE.DoubleSide,map:canvasTexture(128,128,(g,w,h)=>{g.fillStyle='#c3c0b6';g.fillRect(0,0,w,h);speckle(g,w,h,800,['#8d8a80','#dedbd2','#a4a196'],2);})});
 const casingMat=std(0x8d979f,{roughness:.35,metalness:.85,side:THREE.DoubleSide});

 const root=new THREE.Group();scene.add(root);
 const nodes={},pickables=[],spinners=[];
 const group=(stage,id,parent=root)=>{const g=new THREE.Group();g.userData.stage=stage;parent.add(g);if(id){g.userData.equipId=id;nodes[id]=g;}return g;};
 const mesh=(geo,m,x,y,z,p,shadow=true)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;p.add(o);return o;};
 const box=(w,h,d,m,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);
 const cyl=(rt,rb,h,m,x,y,z,p,seg=20)=>mesh(new THREE.CylinderGeometry(rt,rb,h,seg),m,x,y,z,p);
 const up=new THREE.Vector3(0,1,0);
 function beam(a,b,r,m,p){const va=new THREE.Vector3(...a),vb=new THREE.Vector3(...b),o=cyl(r,r,va.distanceTo(vb),m,0,0,0,p,8);o.position.copy(va).add(vb).multiplyScalar(.5);o.quaternion.setFromUnitVectors(up,vb.sub(va).normalize());return o;}
 const tube=(pts,r,m,p,seg=48)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v)),false,'centripetal'),seg,r,10),m,0,0,0,p);
 const torus=(R,r,m,x,y,z,p)=>mesh(new THREE.TorusGeometry(R,r,8,20),m,x,y,z,p);
 function rail(x1,z1,x2,z2,y,p){const len=Math.hypot(x2-x1,z2-z1),n=Math.max(1,Math.round(len/1.3));for(let i=0;i<=n;i++){const t=i/n;box(.07,1.1,.07,M.yellow,x1+(x2-x1)*t,y+.55,z1+(z2-z1)*t,p);}
  for(const h of [.6,1.1])beam([x1,y+h,z1],[x2,y+h,z2],.04,M.yellow,p);}
 function ribbed(w,h,d,m,x,y,z,p){box(w,h,d,m,x,y,z,p);for(let i=-w/2+.35;i<w/2;i+=.55)box(.14,h*.92,d+.12,m,x+i,y,z,p);box(w+.2,.18,d+.2,M.dark,x,y+h/2,z,p);box(w+.2,.22,d+.2,M.dark,x,y-h/2,z,p);}
 function valve(x,y,z,p){box(.55,.55,.55,M.red,x,y,z,p);cyl(.05,.05,.7,M.steel,x,y+.55,z,p);torus(.28,.05,M.red,x,y+.92,z,p).rotation.x=Math.PI/2;}
 const flange=(r,y,p,x=0,z=0)=>{cyl(r,r,.16,M.dark,x,y,z,p,32);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;cyl(.06,.06,.28,M.steel,x+Math.cos(a)*r*.82,y,z+Math.sin(a)*r*.82,p,6);}};

 // Earth: a block with a slot cut open in front of the well so the inside can be seen.
 const strata=strataTexture(),side=std(0xffffff,{map:strata,roughness:1,metalness:0}),top=std(0xffffff,{map:groundTexture(),roughness:1,metalness:0});
 const earth=group(1);
 const block=(x0,x1,z0,z1)=>{const g=new THREE.BoxGeometry(x1-x0,DEPTH,z1-z0),o=new THREE.Mesh(g,[side,side,top,side,side,side]);o.position.set((x0+x1)/2,-DEPTH/2,(z0+z1)/2);o.receiveShadow=true;earth.add(o);};
 block(-34,34,-24,-3.2);block(-34,-4.6,-3.2,15);block(4.6,34,-3.2,15);
 for(let i=0;i<260;i++){const x=-33+rnd()*66,z=-23+rnd()*37;if(Math.abs(x)<6&&z>-4)continue;const s=mesh(new THREE.DodecahedronGeometry(.08+rnd()*.18),M.concrete,x,.08,z,earth,false);s.rotation.set(rnd()*3,rnd()*3,0);}

 // Well: half shells (back half) so the bore is open to view.
 const half=(r,y0,y1,m,p)=>{const o=mesh(new THREE.CylinderGeometry(r,r,y0-y1,40,1,true,Math.PI/2,Math.PI),m,0,(y0+y1)/2,0,p,false);return o;};
 const strip=(r0,r1,y0,y1,m,p)=>{for(const s of [-1,1])box(r1-r0,y0-y1,.08,m,s*(r0+r1)/2,(y0+y1)/2,0,p);};
 const cement=group(3,'cement');
 const bore=std(0x4a3a2a,{roughness:1,metalness:0,side:THREE.DoubleSide});
 function casing(id,stage,hole,r,bottom){
  const g=group(stage,id),c=group(stage,null,cement);
  half(r,0,bottom,casingMat,g);strip(r-.1,r,0,bottom,M.steel,g);
  for(let y=-2.5;y>bottom;y-=2.5){const col=half(r+.05,y+.14,y-.14,M.dark,g);col.material=M.dark;}
  for(const s of [-1,1]){const shoe=mesh(new THREE.ConeGeometry(.3,.75,4),M.gold,s*(r+.02),bottom+.1,.05,g,false);shoe.rotation.z=Math.PI;}
  half(hole,0,bottom-.5,cementMat,c);strip(r,hole,0,bottom-.5,cementMat,c);
 }
 casing('conductor',1,2.25,1.9,-7);casing('surfacecsg',3,1.85,1.55,-15);casing('intermediate',5,1.5,1.2,-25);casing('production',6,1.12,.85,-33);
 const open=group(6,'openhole');half(.66,-33,-44.3,bore,open);strip(.62,.7,-33,-44.3,std(0x2f241a,{roughness:1,metalness:0}),open);mesh(new THREE.CircleGeometry(.66,24,0,Math.PI),bore,0,-44.3,0,open,false).rotation.x=-Math.PI/2;

 // Drill string and bottom hole assembly
 const string=group(6,'drillstring');const spinString=group(6,null,string);spinners.push(spinString);
 cyl(.15,.15,52,M.pipe,0,-7.5,0,spinString,16);for(let y=14;y>-32;y-=2.6)cyl(.23,.23,.42,M.dark,0,y,0,spinString,16);
 const bha=(id)=>{const g=group(6,id),s=group(6,null,g);spinners.push(s);return s;};
 const jar=bha('jar');cyl(.34,.34,1.5,M.red,0,-33.9,0,jar);cyl(.22,.22,.8,M.pipe,0,-35,0,jar);cyl(.34,.34,.9,M.red,0,-35.8,0,jar);
 const dc=bha('collars');
 const helix=(r,y0,y1,turns,tr,m,p,ph=0)=>{const pts=[];for(let i=0;i<=80;i++){const t=i/80,a=t*turns*Math.PI*2+ph;pts.push([Math.cos(a)*r,y0+(y1-y0)*t,Math.sin(a)*r]);}tube(pts,tr,m,p,100);};
 for(const [a,b] of [[-36.3,-38.6],[-38.75,-40]]){cyl(.36,.36,a-b,M.steel,0,(a+b)/2,0,dc,24);for(let k=0;k<3;k++)helix(.36,a-.25,b+.25,.8,.045,M.dark,dc,k*2.1);cyl(.38,.38,.16,M.dark,0,a,0,dc);cyl(.38,.38,.16,M.dark,0,b,0,dc);}
 const st=bha('stabilizer');cyl(.34,.34,1.7,M.steel,0,-40.9,0,st);for(let k=0;k<4;k++)helix(.5,-40.35,-41.5,.3,.13,M.teal,st,k*Math.PI/2);
 const motor=group(6,null,nodes.collars);cyl(.34,.34,.9,M.blue,0,-42.25,0,motor);
 const bit=bha('bit');cyl(.3,.38,.45,M.dark,0,-42.95,0,bit);cyl(.52,.46,.55,M.gold,0,-43.45,0,bit,24);
 for(let k=0;k<6;k++){const a=k/6*Math.PI*2;for(let j=0;j<4;j++){const r=.55-j*.1,y=-43.55-j*.14,tw=a+j*.18;const c=cyl(.085,.085,.09,M.cutter,Math.cos(tw)*r,y,Math.sin(tw)*r,bit,10);c.rotation.z=Math.PI/2;c.rotation.y=-tw;}
  beam([Math.cos(a)*.5,-43.3,Math.sin(a)*.5],[Math.cos(a+.6)*.18,-44.05,Math.sin(a+.6)*.18],.11,M.gold,bit);}
 // Mud flow particles: down inside the pipe, up the annulus
 const flow=group(6);const drops=[];const drop=new THREE.SphereGeometry(.075,8,8),downMat=new THREE.MeshBasicMaterial({color:0x35c6ff}),upMat=new THREE.MeshBasicMaterial({color:0xffb12b});
 for(let i=0;i<70;i++){const down=i<35,o=new THREE.Mesh(drop,down?downMat:upMat);o.userData={down,t:(i%35)/35,x:down?0:(i%2?.48:-.48)};flow.add(o);drops.push(o);}

 // Wellhead and BOP in the cellar
 const wh=group(3,'wellhead');cyl(.95,1,.5,M.green,0,.25,0,wh,32);flange(1.15,.55,wh);cyl(.7,.7,.7,M.green,0,.95,0,wh,32);flange(1,1.35,wh);for(const s of [-1,1]){cyl(.14,.14,1,M.steel,s*1,.85,0,wh).rotation.z=Math.PI/2;valve(s*1.6,.85,0,wh);}
 const bop=group(4,'bop');
 for(const [y,h] of [[1.95,.8],[2.95,.9]]){box(2.3,h,1.5,M.red,0,y,0,bop);for(const s of [-1,1]){cyl(.42,.42,.9,M.red,s*1.5,y,0,bop).rotation.z=Math.PI/2;cyl(.3,.3,.3,M.dark,s*2.05,y,0,bop).rotation.z=Math.PI/2;}flange(.95,y+h/2+.08,bop);}
 cyl(.95,.95,.9,M.red,0,4.05,0,bop,32);mesh(new THREE.SphereGeometry(.95,32,12,0,Math.PI*2,0,Math.PI/2),M.red,0,4.45,0,bop).scale.y=.6;flange(.75,5.1,bop);cyl(.5,.5,1.3,M.dark,0,5.8,0,bop,24);
 tube([[.5,6,0],[2.6,5.7,.4],[6,5.4,1.6],[9.6,5.1,2.2]],.3,M.dark,bop);
 const ck=group(4,'choke');tube([[-1.2,1.95,0],[-3.4,1.9,.6],[-5,1.4,4],[-7,1.3,7],[-9,1.3,7]],.14,M.red,ck);
 box(5,.3,2.6,M.dark,-9.5,.2,7,ck);for(const z of [6.2,7.8]){beam([-11.6,1.3,z],[-7.4,1.3,z],.15,M.red,ck);for(const x of [-11,-9.6,-8.2])valve(x,1.3,z,ck);}for(const x of [-11.6,-7.4])beam([x,1.3,6.2],[x,1.3,7.8],.15,M.red,ck);
 cyl(.3,.3,.9,M.yellow,-7.4,1.9,7,ck);

 // Substructure, drill floor, doghouse and stairs
 const sub=group(2);
 for(const x of [-6.6,6.6])for(const z of [-5.4,5.4]){box(1.4,.35,1.4,M.concrete,x,.18,z,sub);box(.55,6.2,.55,M.blue,x,3.3,z,sub);}
 for(const x of [-6.6,6.6]){beam([x,.4,-5.4],[x,6.2,5.4],.14,M.blue,sub);beam([x,.4,5.4],[x,6.2,-5.4],.14,M.blue,sub);box(.45,.45,11.2,M.blue,x,6.2,0,sub);}
 beam([-6.6,.4,-5.4],[6.6,6.2,-5.4],.14,M.blue,sub);beam([6.6,.4,-5.4],[-6.6,6.2,-5.4],.14,M.blue,sub);
 for(const z of [-5.4,5.4])box(13.6,.45,.45,M.blue,0,6.2,z,sub);
 const rt=group(2,'rotary');
 box(5.7,.3,11.6,M.grate,-3.95,6.6,0,rt);box(5.7,.3,11.6,M.grate,3.95,6.6,0,rt);box(2.2,.3,4.7,M.grate,0,6.6,-3.45,rt);box(2.2,.3,4.7,M.grate,0,6.6,3.45,rt);
 cyl(1.35,1.35,.34,M.dark,0,6.66,0,rt,40);torus(1.1,.09,M.yellow,0,6.85,0,rt).rotation.x=Math.PI/2;
 rail(-6.8,5.8,-1.6,5.8,6.75,rt);rail(1.6,5.8,6.8,5.8,6.75,rt);rail(-6.8,-5.8,-6.8,5.8,6.75,rt);rail(6.8,-5.8,6.8,3.4,6.75,rt);rail(-6.8,-5.8,6.8,-5.8,6.75,rt);
 function person(x,y,z,p){for(const s of [-.14,.14])box(.2,.8,.24,M.blue,x+s,y+.4,z,p);box(.62,.8,.36,M.orange,x,y+1.2,z,p);for(const s of [-.42,.42])box(.16,.72,.2,M.orange,x+s,y+1.2,z,p);mesh(new THREE.SphereGeometry(.21,12,10),std(0xb98562,{metalness:0}),x,y+1.83,z,p);mesh(new THREE.SphereGeometry(.26,12,8,0,7,0,1.5),M.white,x,y+1.9,z,p);}
 person(-2,6.75,1.6,rt);person(2.1,6.75,-.6,rt);
 ribbed(3.6,2.8,3.4,M.white,-4.7,8.2,3.6,sub);for(const x of [-5.6,-4,-3.3])box(.6,.7,.08,M.glass,x,8.5,5.36,sub);
 for(let i=0;i<19;i++){const x=13.6-i*.36,y=.35+i*.34;box(.42,.1,1.4,M.grate,x,y,4.6,sub);if(!(i%3))for(const z of [3.95,5.25])box(.07,1.1,.07,M.yellow,x,y+.55,z,sub);}
 for(const z of [3.95,5.25]){beam([13.8,.25,z],[6.9,6.75,z],.11,M.dark,sub);beam([13.8,1.45,z],[6.9,7.9,z],.045,M.yellow,sub);}

 // Mast
 const der=group(2,'derrick');
 const H=39,legs=[[-1,-1],[1,-1],[1,1],[-1,1]];
 const at=(sx,sz,y)=>{const k=y/H;return [sx*(3.9-2.5*k),y+6.75,sz*(3.3-2.0*k)];};
 for(const [sx,sz] of legs){beam(at(sx,sz,0),at(sx,sz,H),.2,M.red,der);box(.8,.4,.8,M.dark,sx*3.9,6.9,sz*3.3,der);}
 for(let i=0;i<11;i++){const y0=i*H/11,y1=(i+1)*H/11,m=i%2?M.white:M.red;
  for(let k=0;k<4;k++){const a=legs[k],b=legs[(k+1)%4];beam(at(...a,y1),at(...b,y1),.09,m,der);if(k===2)continue;beam(at(...a,y0),at(...b,y1),.065,m,der);beam(at(...b,y0),at(...a,y1),.065,m,der);}
  if(i>0)beam(at(-1,1,y0),at(1,1,y0),.06,m,der);}
 // monkey board and fingers
 for(const x of [-4.2,4.2])box(1.2,.15,4,M.grate,x*.75,30,-1.2,der);box(5.2,.15,1,M.grate,0,30,-3.1,der);rail(-3.7,-3.6,3.7,-3.6,30,der);
 for(let i=0;i<7;i++)box(.1,.1,1.7,M.yellow,1+i*.3,30.1,-2.2,der);person(-1.6,30.1,-2.9,der);
 // ladder
 for(let y=7;y<45;y+=.5){const k=(y-6.75)/H;box(.6,.05,.05,M.yellow,-(3.9-2.5*k)-.35,y,0,der);}
 const crown=group(2,'crown');box(3.6,.5,3,M.dark,0,46,0,crown);for(let i=-2;i<=2;i++){torus(.62,.14,M.steel,i*.42,46.85,0,crown).rotation.y=Math.PI/2;}beam([-1.5,46.3,0],[1.5,46.3,0],.1,M.steel,crown);rail(-1.8,1.6,1.8,1.6,46.2,crown);rail(-1.8,-1.6,1.8,-1.6,46.2,crown);
 mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshBasicMaterial({color:0xff3b30}),0,48.1,0,crown,false);
 // Travelling block, hook, top drive and drilling line
 const tb=group(2,'travelling');box(1.5,2,1,M.yellow,0,27,0,tb);for(let i=-1;i<=1;i++)torus(.55,.13,M.dark,i*.4,27.9,0,tb).rotation.y=Math.PI/2;torus(.45,.16,M.dark,0,25.5,0,tb);
 for(const x of [-.6,-.2,.2,.6])beam([x,27.9,0],[x,46.6,0],.035,M.dark,tb);
 const td=group(2,'topdrive');for(const x of [-.6,.6])beam([x,25.2,0],[x,21.2,0],.1,M.steel,td);box(2,2.4,1.7,M.blue,0,20.2,0,td);cyl(.6,.6,1.3,M.dark,0,22,0,td);box(.5,1.2,.5,M.yellow,1.2,20.4,0,td);cyl(.55,.55,.7,M.yellow,0,18.65,0,td);cyl(.22,.22,3,M.pipe,0,17,0,td);
 for(const x of [-.85,.85]){beam([x,19,0],[x,15.8,.5],.07,M.steel,td);}
 // Racked stands
 const racked=group(2,'pipe');for(let i=0;i<7;i++)for(let j=0;j<4;j++){const x=1.15+i*.3,z=-3+j*.3;cyl(.1,.1,23.4,M.pipe,x,18.6,z,racked,8);cyl(.14,.14,.4,M.dark,x,30.1,z,racked,8);}box(2.6,.2,1.6,M.dark,2.05,6.9,-2.55,racked);
 // Drawworks
 const dw=group(2,'drawworks');box(4.4,.4,3.2,M.dark,-4.4,6.95,-3.4,dw);cyl(.95,.95,2.2,M.steel,-4.4,8.15,-3.4,dw,32).rotation.z=Math.PI/2;for(let i=-4;i<=4;i++)torus(1,.045,M.dark,-4.4+i*.2,8.15,-3.4,dw).rotation.y=Math.PI/2;
 for(const x of [-6,-2.8]){cyl(1.35,1.35,.25,M.red,x,8.15,-3.4,dw,32).rotation.z=Math.PI/2;box(.5,1.6,1.8,M.blue,x,7.7,-3.4,dw);}box(1.4,1.6,2,M.yellow,-6.6,7.9,-3.4,dw);tube([[-4.4,9.1,-3.4],[-3,25,-2.2],[-.8,46.7,-.3]],.04,M.dark,dw);
 // Catwalk and pipe racks
 const rk=group(2,'racks');box(1.6,.9,8,M.grate,0,.7,19,rk);beam([-.55,1.1,15],[-.55,6.7,5.9],.14,M.blue,rk);beam([.55,1.1,15],[.55,6.7,5.9],.14,M.blue,rk);for(let i=0;i<14;i++)box(1.2,.08,.45,M.grate,0,1.15+i*.4,15-i*.65,rk);
 for(const s of [-1,1]){for(const z of [16,19,22])box(6,.3,.35,M.dark,s*4.6,.9,z,rk);for(const z of [16,22])for(const x of [2,7.2])box(.3,.9,.35,M.dark,s*x,.45,z,rk);
  for(let i=0;i<11;i++){cyl(.19,.19,7.6,M.pipe,s*(2.1+i*.48),1.24,19,rk,12).rotation.x=Math.PI/2;cyl(.24,.24,.4,M.dark,s*(2.1+i*.48),1.29,15.4,rk,12).rotation.x=Math.PI/2;}}
 // The front slot is bridged under the catwalk so the racks stand on firm ground
 box(9.2,.3,7,M.grate,0,.05,19,rk);
 // Mud tanks, agitators, shakers and degasser
 const tk=group(2,'tanks');for(const x of [11.5,18,24.5]){ribbed(6,2.8,6,M.green,x,1.6,2,tk);box(5.4,.08,2.2,M.mud,x,3.08,3.2,tk);for(const dx of [-1.5,1.5]){box(.9,.5,.9,M.blue,x+dx,3.45,.4,tk);cyl(.3,.3,.8,M.yellow,x+dx,4,.4,tk);}rail(x-3,5,x+3,5,3.05,tk);rail(x-3,-1,x+3,-1,3.05,tk);}
 const sh=group(2,'shakers');for(const z of [1,3.4]){box(2.6,1.2,1.8,M.dark,10.4,3.8,z,sh);const screen=box(2.8,.12,1.6,M.steel,10.6,4.65,z,sh);screen.rotation.z=-.12;for(let i=0;i<9;i++){const wire=box(.04,.03,1.6,M.rubber,9.4+i*.3,4.86-i*.036,z,sh);wire.rotation.z=-.12;}cyl(.32,.32,1.9,M.yellow,10.4,4.3,z,sh).rotation.x=Math.PI/2;}
 const dg=group(2,'degasser');cyl(.85,.85,3.6,M.white,24.5,5.2,0,dg,24);mesh(new THREE.SphereGeometry(.85,20,10,0,7,0,1.6),M.white,24.5,7,0,dg);cyl(.14,.14,4,M.steel,24.5,9,0,dg);box(2,.25,2,M.dark,24.5,3.2,0,dg);
 // Mud pumps with suction, discharge and standpipe
 const pm=group(2,'pumps');for(const z of [-6.5,-11.5]){box(7,.35,3,M.dark,14,.2,z,pm);box(3.4,2.1,2.3,M.blue,15,1.45,z,pm);cyl(1,1,2.5,M.blue,15.6,1.9,z,pm,28).rotation.x=Math.PI/2;box(1.8,1.6,2.3,M.red,12.2,1.2,z,pm);
  for(const dz of [-.7,0,.7]){cyl(.3,.3,1,M.steel,11.2,1.15,z+dz,pm).rotation.z=Math.PI/2;cyl(.34,.34,.4,M.dark,12.2,2.15,z+dz,pm);}
  mesh(new THREE.SphereGeometry(.65,18,14),M.red,11.6,2.8,z-.5,pm);box(1.9,1.3,1.6,M.yellow,18.2,1.05,z,pm);torus(.8,.12,M.rubber,17,1.7,z+1.3,pm);
  tube([[12.2,.8,z+1.2],[10,.8,z+1.6],[8.6,1,-5]],.2,M.red,pm);tube([[15,.7,z+1.2],[18,.6,-3],[17,.8,-1]],.24,M.dark,pm);}
 const sp=group(2,'standpipe');tube([[8.6,1,-5],[5.2,1.2,-4.6],[4.4,4,-3.8],[3.9,7,-3.1],[2.5,24,-2.1]],.18,M.red,sp);tube([[2.5,24,-2.1],[3.4,19,-.6],[2.6,17.5,.6],[1.1,22.2,0]],.17,M.rubber,sp,64);
 // Power and site buildings
 const gn=group(2,'generators');for(let i=0;i<3;i++){const z=-12+i*5.4;ribbed(6.4,3,3.4,M.yellow,-22,1.8,z,gn);cyl(.22,.22,2.4,M.dark,-24,4.2,z,gn);cyl(.8,.8,.12,M.rubber,-21,3.45,z,gn);box(.08,2.2,2.6,M.rubber,-18.75,1.8,z,gn);}
 ribbed(4,3,9,M.white,-14,1.8,-10,gn);tube([[-18.8,.3,-7],[-15,.3,-6],[-7,.5,-6],[-6,6.6,-4.5]],.12,M.rubber,gn);
 const camp=group(2);ribbed(7,2.8,3,M.white,-21,1.6,10,camp);ribbed(5,2.8,3,M.blue,-28,1.6,3,camp);for(const x of [-23,-20])box(1,.8,.08,M.glass,x,2,11.56,camp);
 cyl(1.5,1.5,6,M.white,27,2,-10,camp,28).rotation.z=Math.PI/2;for(const x of [25,29])box(.4,1,2.6,M.dark,x,.5,-10,camp);
 person(5,0,13,camp);person(-9,0,10,camp);
 for(let x=-32;x<=32;x+=4)box(.15,1.2,.15,M.dark,x,.6,-22.5,camp);beam([-32,1,-22.5],[32,1,-22.5],.05,M.dark,camp);

 // Depth labels on the cut face
 const depthTags=LAYERS.map(([d,,name])=>({text:name,pos:new THREE.Vector3(-4.4,-(d+2.4),-2.4)}));

 for(const e of equipment){nodes[e.id]?.traverse(o=>{if(o.isMesh){o.userData.equipId??=e.id;pickables.push(o);}});}
 // Widen the bore and everything in it so the inside reads clearly.
 root.traverse(o=>{if(o.userData.stage&&(o===open||o===string||o===flow||o===nodes.conductor||o===nodes.surfacecsg||o===nodes.intermediate||o===nodes.production))o.scale.set(1.35,1,1.35);});
 for(const g of [nodes.jar,nodes.collars,nodes.stabilizer,nodes.bit])g.scale.set(1.35,1,1.35);
 const selectionBox=new THREE.Box3Helper(new THREE.Box3(),0xffe14d);selectionBox.visible=false;scene.add(selectionBox);

 const views={
  whole:{p:[42,26,158],t:[0,2,0],labels:['derrick','bop','surfacecsg','intermediate','production','bit','tanks','pumps','generators']},
  rig:{p:[34,34,66],t:[1,14,0],labels:['derrick','crown','travelling','topdrive','drawworks','pumps','tanks','shakers','generators','racks','choke']},
  floor:{p:[7,15,21],t:[0,10,0],labels:['rotary','drawworks','topdrive','pipe','standpipe']},
  bop:{p:[5,6,15],t:[0,2.4,0],labels:['bop','wellhead','choke','conductor','surfacecsg']},
  mud:{p:[24,20,22],t:[15,3,-3],labels:['pumps','tanks','shakers','degasser','standpipe']},
  casing:{p:[8,-12,66],t:[0,-19,0],labels:['conductor','surfacecsg','intermediate','production','cement','drillstring','openhole'],strata:true},
  bha:{p:[2.5,-37.5,17],t:[0,-39,0],labels:['jar','collars','stabilizer','bit','openhole'],strata:true}
 };
 const camera=new THREE.PerspectiveCamera(40,1,.3,600);
 const controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.maxPolarAngle=Math.PI*.64;controls.minDistance=4;controls.maxDistance=260;

 // HTML labels that follow the 3D anchors
 const layer=document.createElement('div');layer.className='rig-labels';container.appendChild(layer);
 const tag=(text,cls,onClick)=>{const n=document.createElement(onClick?'button':'span');n.textContent=text;n.className=cls;if(onClick){n.type='button';n.tabIndex=-1;n.addEventListener('click',onClick);}layer.appendChild(n);return n;};
 const labels=equipment.map(e=>({e,node:tag(e.name,'rig-tag',()=>select(e.id,false)),pos:new THREE.Vector3(...e.pos)}));
 const rocks=depthTags.map(d=>({...d,node:tag(d.text,'rig-rock')}));
 let view='whole',stage=stages.length,showLabels=true,flowing=true,rotating=true,selected=null;
 function place(){
  const w=container.clientWidth,h=container.clientHeight,used=[];
  const project=v=>{const p=v.clone().project(camera);return p.z<1&&Math.abs(p.x)<1&&Math.abs(p.y)<1?[(p.x+1)/2*w,(1-p.y)/2*h]:null;};
  const list=labels.map(l=>({l,at:showLabels&&l.e.stage<=stage&&(views[view].labels.includes(l.e.id)||selected===l.e.id)?project(l.pos):null}));
  list.filter(x=>!x.at).forEach(x=>x.l.node.hidden=true);
  for(const {l,at} of list.filter(x=>x.at).sort((a,b)=>a.at[1]-b.at[1])){
   const n=l.node;n.hidden=false;let [x,y]=at;const bw=n.offsetWidth,left=x+bw+14>w;x=left?Math.max(2,x-bw-10):x+10;y-=11;
   for(let k=0;k<12&&used.some(u=>x<u[0]+u[2]&&x+bw>u[0]&&Math.abs(y-u[1])<23);k++)y+=23;
   used.push([x,y,bw]);n.style.transform=`translate(${x}px,${y}px)`;n.classList.toggle('on',selected===l.e.id);n.classList.toggle('left',left);}
  for(const r of rocks){const at=showLabels&&views[view].strata?project(r.pos):null;r.node.hidden=!at;if(at)r.node.style.transform=`translate(${Math.max(2,at[0]-r.node.offsetWidth)}px,${at[1]}px)`;}
 }
 let tween=null;
 function flyTo(p,t){tween={k:0,fp:camera.position.clone(),ft:controls.target.clone(),tp:new THREE.Vector3(...p),tt:new THREE.Vector3(...t)};}
 // Pull the camera back on narrow screens so the same content stays in frame.
 const framed=v=>{const t=new THREE.Vector3(...v.t),p=new THREE.Vector3(...v.p),k=Math.max(1,Math.min(1.45,1.15/camera.aspect));return [p.sub(t).multiplyScalar(k).add(t).toArray(),v.t];};
 function setView(name,fly=true){if(!views[name])return;view=name;const [p,t]=framed(views[name]);if(fly)flyTo(p,t);else{camera.position.set(...p);controls.target.set(...t);}}
 function applyStage(){root.traverse(o=>{if(o.userData.stage)o.visible=o.userData.stage<=stage;});
  cement.children.forEach(c=>c.visible=c.userData.stage<=stage);cement.visible=stage>=3;}
 function setStage(n){stage=Math.min(stages.length,Math.max(1,n));applyStage();if(selected&&byId(selected).stage>stage)select(null);onStage?.(stage);}
 function select(id,fly=true){selected=id||null;const n=id&&nodes[id];if(!n){selectionBox.visible=false;onSelect?.(null);return;}
  const e=byId(id);if(e.stage>stage)setStage(stages.length);
  selectionBox.box.setFromObject(n);selectionBox.visible=true;
  if(fly){const bb=selectionBox.box,c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3());
   if(e.zone==='well'||id==='drillstring'){setView(e.id==='openhole'?'bha':'casing');}
   else if(e.zone==='bha'){setView('bha');}
   else{const d=Math.min(70,Math.max(12,Math.max(s.x,s.y,s.z)*1.9));const dir=new THREE.Vector3(.45,.3,.84).normalize();flyTo(c.clone().add(dir.multiplyScalar(d)).toArray(),c.toArray());}}
  onSelect?.(e);}
 const ray=new THREE.Raycaster(),ptr=new THREE.Vector2();let down=null;
 canvas.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY];});
 canvas.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5)return;
  const r=canvas.getBoundingClientRect();ptr.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(ptr,camera);
  const hit=ray.intersectObjects(pickables,false).find(h=>{for(let o=h.object;o;o=o.parent)if(!o.visible)return false;return true;});select(hit?hit.object.userData.equipId:null,false);});
 let first=true;
 function resize(){const w=container.clientWidth,h=container.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(first){first=false;setView(view,false);}}
 new ResizeObserver(resize).observe(container);resize();applyStage();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(reduce){flowing=false;rotating=false;}
 const clock=new THREE.Clock();let running=true;
 function frame(){if(!running)return;requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.1);
  if(tween){tween.k=Math.min(1,tween.k+dt*(reduce?10:1.3));const k=tween.k*tween.k*(3-2*tween.k);controls.target.lerpVectors(tween.ft,tween.tt,k);camera.position.lerpVectors(tween.fp,tween.tp,k);if(tween.k>=1)tween=null;}
  if(rotating&&stage===stages.length)for(const s of spinners)s.rotation.y+=dt*2.4;
  flow.visible=flowing&&stage===stages.length;
  for(const d of drops){const u=d.userData;if(flowing)u.t=(u.t+dt*.055)%1;const y=u.down?15-u.t*59:-44+u.t*44;d.position.set(u.x,y,u.down?.26:.12);}
  controls.update();renderer.render(scene,camera);place();}
 frame();
 return {select,setView,setStage,getStage:()=>stage,
  setLabels(v){showLabels=v;},setFlow(v){flowing=v;},setRotate(v){rotating=v;},motion:()=>({flowing,rotating}),
  reset(){setStage(stages.length);select(null);setView('whole');},dispose(){running=false;renderer.dispose();layer.remove();}};
}
