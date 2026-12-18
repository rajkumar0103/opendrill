import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {bounds,terrain,layerHeight,layerFractions,normalizePhase} from './field-model-data.mjs';

export function createFieldWorld(container,{onSelect=()=>{},onFailure=()=>{},reducedMotion=false}={}){
 const scene=new THREE.Scene();scene.background=new THREE.Color('#101e2c');scene.fog=new THREE.Fog('#101e2c',43,68);
 const camera=new THREE.PerspectiveCamera(37,1,.1,100);camera.position.set(17.5,11.5,19.5);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
 renderer.domElement.setAttribute('aria-hidden','true');container.appendChild(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,-2.45,0);controls.enableDamping=true;controls.dampingFactor=.07;controls.minDistance=16;controls.maxDistance=49;controls.maxPolarAngle=Math.PI*.87;controls.autoRotateSpeed=.24;controls.enablePan=false;controls.update();
 scene.add(new THREE.HemisphereLight(0xc9eaff,0x897966,2.1));const sun=new THREE.DirectionalLight(0xffe5c0,2.9);sun.position.set(-11,20,8);scene.add(sun);const rim=new THREE.DirectionalLight(0x8cc4ff,1.1);rim.position.set(12,8,-12);scene.add(rim);
 const mat=(c,props={})=>new THREE.MeshStandardMaterial({color:c,roughness:.85,...props});
 const rockColors=['#7c7764','#a69675','#696960','#9f8a6e','#a87a46','#665742','#89847d','#4f4c4a'];
 const metal=mat('#d3dde0',{metalness:.38,roughness:.43}),warm=mat('#d69b43',{metalness:.2}),dark=mat('#3d5263'),red=mat('#a34e36'),white=mat('#dce3e4');
 const mesh=(geo,material,parent=scene)=>{const m=new THREE.Mesh(geo,material);parent.add(m);return m;};
 function box(x,y,z,w,h,d,m,parent=scene){const a=mesh(new THREE.BoxGeometry(w,h,d),m,parent);a.position.set(x,y,z);return a;}
 function rod(a,b,r,m,parent=scene){const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),dir=q.clone().sub(p);const o=mesh(new THREE.CylinderGeometry(r,r,dir.length(),8),m,parent);o.position.copy(p.add(q).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());return o;}
 function grid(nx,nz,point,color,material){const positions=[],colors=[],index=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const p=point(i/nx,j/nz);positions.push(...p);const c=color(p,i,j);colors.push(c.r,c.g,c.b);}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;index.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(index);g.computeVertexNormals();return mesh(g,material);}
 const surfaceMat=mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide});
 const {x:X,z:Z,sea,bottom}=bounds;
 const baseColor=new THREE.Color();
 grid(82,54,(u,v)=>{const x=(u*2-1)*X,z=(v*2-1)*Z;return [x,terrain(x,z),z];},([x,y,z],i,j)=>{const c=baseColor.set(y<sea-.21?'#817b65':y<sea+.15?'#bbab83':y>.98?'#697a5b':'#748966').clone();c.multiplyScalar(.86+.18*(Math.sin(i*2.8+j*3.9)*.5+.5));return c;},surfaceMat);
 // Layered cut faces, including the front and the opposing sides.
 const faces=[t=>[(t*2-1)*X,Z],t=>[(1-2*t)*X,-Z],t=>[X,(1-2*t)*Z],t=>[-X,(t*2-1)*Z]];
 for(const side of faces)for(let k=0;k<rockColors.length;k++){grid(64,4,(u,v)=>{const [x,z]=side(u);return [x,THREE.MathUtils.lerp(layerHeight(x,z,k),layerHeight(x,z,k+1),v),z];},(_,i,j)=>new THREE.Color(rockColors[k]).multiplyScalar(.84+.22*(.5+.5*Math.sin(i*4.7+j*2.3+k))),surfaceMat);}
 box(0,bottom-.06,0,X*2,.12,Z*2,mat('#494843'));
 // Low-key platform and sea, with an animated actual water mesh.
 const platform=mesh(new THREE.CylinderGeometry(16,16,.14,72),mat('#172a39'));platform.position.y=bottom-.28;
 const waterGeo=new THREE.PlaneGeometry(8.2,11.15,55,58);waterGeo.rotateX(-Math.PI/2);
 const water=mesh(waterGeo,mat('#24789c',{transparent:true,opacity:.76,metalness:.38,roughness:.22,side:THREE.DoubleSide,depthWrite:false}));water.position.set(4.9,sea+.065,0);water.renderOrder=2;
 const waterP=waterGeo.attributes.position;
 // Roads and surface context.
 for(let i=0;i<16;i++){const x=-8.3+i*.46,z=1.15+.25*Math.sin(i*.28);box(x,terrain(x,z)+.035,z,.53,.06,.25,dark);}
 function derrick(parent,x,y,z,size=1){
  const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(size);parent.add(g);
  box(0,.09,0,1.5,.18,1.5,dark,g);box(0,.28,0,1.15,.17,1.12,metal,g);
  const point=(i,h)=>{const r=.62-(h/3.3)*.44;return [(i===0||i===3?-r:r),h,(i<2?-r:r)];};
  for(let i=0;i<4;i++)rod(point(i,.35),point(i,3.3),.045,metal,g);
  for(let h=.4;h<3.18;h+=.56){for(let i=0;i<4;i++){const j=(i+1)%4;rod(point(i,h),point(j,h),.026,warm,g);if(h+.56<3.4){rod(point(i,h),point(j,h+.56),.025,metal,g);rod(point(j,h),point(i,h+.56),.023,metal,g);}}}
  box(0,3.31,0,.52,.17,.52,red,g);rod([0,.18,0],[0,3.07,0],.07,dark,g);return g;
 }
 const landRig=new THREE.Group(),offshore=new THREE.Group(),facilities=new THREE.Group(),survey=new THREE.Group(),heads=new THREE.Group(),flow=new THREE.Group();scene.add(landRig,offshore,facilities,survey,heads,flow);
 const lx=-4.5,lz=1.65,ly=terrain(lx,lz),ox=6.2,oz=-1.6;
 derrick(landRig,lx,ly,lz,1.03);box(lx-1.08,ly+.23,lz,.72,.45,.66,red,landRig);box(lx+.98,ly+.25,lz+.65,.65,.5,.7,white,landRig);box(lx-1.05,ly+.23,lz-.85,.65,.46,.65,warm,landRig);
 const oy=1.02;box(ox,oy,oz,2.9,.27,2.05,dark,offshore);box(ox,oy+.23,oz,2.75,.18,1.92,warm,offshore);
 for(const dx of [-1.1,1.1])for(const dz of [-.72,.72]){rod([ox+dx,terrain(ox+dx,oz+dz),oz+dz],[ox+dx,oy+.89,oz+dz],.1,metal,offshore);for(let k=0;k<6;k++)box(ox+dx,oy-.95+k*.32,oz+dz,.23,.05,.23,warm,offshore);}
 derrick(offshore,ox-.28,oy+.31,oz,.88);box(ox+.88,oy+.66,oz-.58,.84,.65,.68,white,offshore);rod([ox+1.1,oy+.25,oz+.65],[ox+1.25,oy+1.85,oz+.65],.045,warm,offshore);rod([ox+1.25,oy+1.85,oz+.65],[ox+2.23,oy+1.85,oz+.51],.04,warm,offshore);
 for(let i=0;i<4;i++){const x=-7.5+i*.48,z=3.1,y=terrain(x,z);const t=mesh(new THREE.CylinderGeometry(.21,.21,.56,18),white,facilities);t.position.set(x,y+.28,z);const top=mesh(new THREE.SphereGeometry(.21,12,6,0,Math.PI*2,0,Math.PI*.5),metal,facilities);top.position.set(x,y+.56,z);}
 box(-5.4,terrain(-5.4,3.1)+.21,3.1,.81,.42,.76,dark,facilities);rod([-5.8,terrain(-5.8,3.1)+.48,3.1],[-7.5,terrain(-7.5,3.1)+.48,3.1],.042,warm,facilities);
 for(const [x,z] of [[lx,lz],[ox,oz]]){const y=Math.max(sea,terrain(x,z));box(x,y+.12,z,.25,.24,.25,red,heads);rod([x,y,z],[x,y+.54,z],.075,metal,heads);}
 const ship=new THREE.Group();survey.add(ship);box(0,0,0,1.45,.19,.46,dark,ship);box(.1,.18,0,.47,.29,.37,white,ship);box(.14,.37,0,.15,.11,.2,warm,ship);rod([0,.2,0],[-.46,.74,0],.027,metal,ship);
 ship.position.set(5.3,sea+.19,3.45);
 const seismicMat=new THREE.LineBasicMaterial({color:0xf3c27e,transparent:true,opacity:.63});
 for(let i=0;i<4;i++){const pts=[];for(let j=0;j<25;j++){const t=j/24;pts.push(new THREE.Vector3(4.2-i*.63+t*(2.5+i*.3),sea+.105,4.25-i*.32+.05*Math.sin(t*18)));}survey.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),seismicMat));}
 // Cutaway paths are deliberately drawn just in front of the geological face.
 const pathMat=mat('#e7c481',{emissive:'#3b220a',roughness:.55});
 const wellPaths=[new THREE.CatmullRomCurve3([new THREE.Vector3(lx,ly,5.64),new THREE.Vector3(lx,-1.25,5.64),new THREE.Vector3(-4.1,-2.85,5.64),new THREE.Vector3(-1.6,-3.9,5.64),new THREE.Vector3(.4,-3.9,5.64)]),new THREE.CatmullRomCurve3([new THREE.Vector3(ox,oy,5.65),new THREE.Vector3(ox,-1.45,5.65),new THREE.Vector3(5.8,-3.18,5.65),new THREE.Vector3(3.7,-4.04,5.65),new THREE.Vector3(1.3,-4.06,5.65)])];
 const wellGroup=new THREE.Group();scene.add(wellGroup);for(const p of wellPaths)mesh(new THREE.TubeGeometry(p,68,.048,8,false),pathMat,wellGroup);
 const particles=[];const glow=mat('#ffce78',{emissive:'#ff861e',emissiveIntensity:1.15});for(const path of wellPaths)for(let i=0;i<5;i++){const dot=mesh(new THREE.SphereGeometry(.085,10,8),glow,flow);particles.push({dot,path,offset:i/5});}
 const markers=new THREE.Group();scene.add(markers);const markerList=[];
 const labels=[['geology',-6.8,-1.6,5.73],['reservoir',-1.6,-3.6,5.73],['drilling',lx,ly+3.8,lz],['production',-6.8,terrain(-6.8,3.1)+1.2,3.1],['offshore',ox,oy+3.6,oz]];
 for(const [id,x,y,z] of labels){const m=mesh(new THREE.SphereGeometry(.15,16,12),mat('#ffe6ac',{emissive:'#e9a949',emissiveIntensity:.95}),markers);m.position.set(x,y,z);m.userData.stage=id;markerList.push(m);}
 const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let down=null;
 renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
 renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(down[0]-e.clientX,down[1]-e.clientY)>7)return;const rect=renderer.domElement.getBoundingClientRect();pointer.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height);raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(markerList)[0];if(hit)onSelect(hit.object.userData.stage);});
 const stageTargets=Object.fromEntries(labels.map(([id,x,y,z])=>[id,new THREE.Vector3(x,y,z)]));
 let phase=2,active=true,motion=!reducedMotion,onScreen=true,raf=0,previous=0,time=0,destroyed=false,interacted=false,selected='geology';
 function setPhase(v){phase=normalizePhase(v);landRig.visible=phase>=1&&phase<=3;offshore.visible=phase>=2&&phase<=4;facilities.visible=phase>=3&&phase<=4;survey.visible=phase<=1;heads.visible=phase>=3;wellGroup.visible=phase>=1;flow.visible=phase===4;for(const {dot,path,offset} of particles)dot.position.copy(path.getPointAt(1-offset));draw();}
 function setStage(id){if(!stageTargets[id])return;selected=id;markerList.forEach(m=>m.scale.setScalar(m.userData.stage===id?1.55:1));draw();}
 function resize(){const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);draw();}
 function draw(){if(!destroyed&&active)renderer.render(scene,camera);}
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0;}
 function canRun(){return active&&motion&&onScreen&&!document.hidden&&!destroyed;}
 function schedule(){if(canRun()&&!raf)raf=requestAnimationFrame(frame);}
 function frame(ms){raf=0;if(!canRun()){previous=0;return;}const dt=previous?Math.min((ms-previous)/1000,.05):0;previous=ms;time+=dt;
  for(let i=0;i<waterP.count;i++){const x=waterP.getX(i),z=waterP.getZ(i);waterP.setY(i,.023*Math.sin(x*3.1+z*1.7+time*1.8)+.014*Math.sin(z*4.1-time*1.3));}waterP.needsUpdate=true;waterGeo.computeVertexNormals();
  ship.position.set(5.3+Math.sin(time*.19)*1.2,sea+.19+Math.sin(time*1.8)*.018,3.45);ship.rotation.y=.15*Math.cos(time*.19);ship.rotation.z=.026*Math.sin(time*1.5);
  if(phase===4)for(const {dot,path,offset} of particles)dot.position.copy(path.getPointAt(1-((time*.18+offset)%1)));
  controls.autoRotate=!interacted;controls.update();draw();schedule();
 }
 function updateMotion(){controls.autoRotate=motion&&!interacted;if(canRun())schedule();else stop();}
 controls.addEventListener('start',()=>{interacted=true;controls.autoRotate=false;});controls.addEventListener('change',()=>{if(!canRun())draw();});
 const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(container);
 const visibilityObserver=new IntersectionObserver(entries=>{onScreen=entries[0].isIntersecting;updateMotion();});visibilityObserver.observe(container);
 const visibility=()=>updateMotion();document.addEventListener('visibilitychange',visibility);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();onFailure('Graphics context lost.');});
 function rotate(degrees){interacted=true;const off=camera.position.clone().sub(controls.target);off.applyAxisAngle(new THREE.Vector3(0,1,0),THREE.MathUtils.degToRad(degrees));camera.position.copy(controls.target).add(off);controls.update();draw();}
 function zoom(factor){interacted=true;const off=camera.position.clone().sub(controls.target);off.setLength(THREE.MathUtils.clamp(off.length()*factor,controls.minDistance,controls.maxDistance));camera.position.copy(controls.target).add(off);controls.update();draw();}
 function reset(){interacted=false;camera.position.set(17.5,11.5,19.5);controls.target.set(0,-2.45,0);controls.update();draw();}
 setPhase(2);setStage(selected);resize();updateMotion();
 return {setPhase,setStage,rotate,zoom,reset,resize,setActive(value){active=value;if(value){resize();draw();}updateMotion();},setMotion(value){motion=value;updateMotion();draw();},dispose(){destroyed=true;stop();resizeObserver.disconnect();visibilityObserver.disconnect();document.removeEventListener('visibilitychange',visibility);controls.dispose();const seen=new Set();scene.traverse(o=>{for(const r of [o.geometry,o.material])if(r&&!seen.has(r)){seen.add(r);r.dispose();}});renderer.dispose();renderer.domElement.remove();}};
}
