// Original, illustrative PDC-style drill bit. Not a manufacturer model.
const host=document.getElementById('landing-bit'),fallback=document.getElementById('bit-fallback'),caption=document.getElementById('bit-caption');
async function start(){
 const THREE=await import('three');const {OrbitControls}=await import('three/addons/controls/OrbitControls.js');
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;
 const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(6,3.5,9);
 const group=new THREE.Group();scene.add(group);
 const metal=new THREE.MeshStandardMaterial({color:0x9ca6ba,metalness:.65,roughness:.28}),body=new THREE.MeshStandardMaterial({color:0x404c66,metalness:.55,roughness:.32}),blade=new THREE.MeshStandardMaterial({color:0x7c6bb1,metalness:.6,roughness:.27}),diamond=new THREE.MeshStandardMaterial({color:0xe6e5ef,metalness:.38,roughness:.23});
 function mesh(g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);group.add(o);return o;}
 mesh(new THREE.CylinderGeometry(.67,.84,1.5,64),metal,0,1.6,0);
 for(let i=0;i<7;i++){const ring=mesh(new THREE.TorusGeometry(.68+i*.012,.025,8,64),body,0,2.22-i*.12,0);ring.rotation.x=Math.PI/2;}
 const points=[[0,-1.85],[.4,-1.8],[.83,-1.45],[1.04,-.85],[1.03,.25],[.86,.65],[.82,.87],[0,.87]].map(([x,y])=>new THREE.Vector2(x,y));mesh(new THREE.LatheGeometry(points,64),body);
 for(let b=0;b<5;b++){const a=b*Math.PI*2/5;const verts=[],inds=[];const n=22;
 for(let i=0;i<=n;i++){const t=i/n,y=-1.66+2.35*t,angle=a+.85*t,r=.55+.8*Math.sin(Math.PI*t*.78);for(const [rad,off] of [[r,-.10],[r,.10],[r-.26,.10],[r-.26,-.10]])verts.push(rad*Math.cos(angle+off),y,rad*Math.sin(angle+off));if(i<n)for(let j=0;j<4;j++){const k=4*i+j,l=4*i+(j+1)%4;inds.push(k,l,k+4,l,l+4,k+4);}}
 inds.push(0,2,1,0,3,2,4*n,4*n+1,4*n+2,4*n,4*n+2,4*n+3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(inds);g.computeVertexNormals();mesh(g,blade);
 for(let i=0;i<9;i++){const t=.06+i*.083,y=-1.66+2.35*t,angle=a+.85*t+.1,r=.55+.8*Math.sin(Math.PI*t*.78);const cutter=mesh(new THREE.CylinderGeometry(.115,.115,.10,20),diamond,(r+.015)*Math.cos(angle),y,(r+.015)*Math.sin(angle));cutter.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(Math.cos(angle),-.16,Math.sin(angle)).normalize());}}
 group.rotation.z=-.16;
 scene.add(new THREE.HemisphereLight(0xd8ddff,0x30324e,2.4));function light(c,p,x,y,z){const l=new THREE.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l);}light(0xf4f1ff,4,5,7,6);light(0xa28aff,5,-5,2,1);light(0x99b3ff,3,2,-3,-5);
 const controls=new OrbitControls(camera,renderer.domElement);controls.target.set(0,.25,0);controls.enablePan=false;controls.enableDamping=true;controls.minDistance=5;controls.maxDistance=16;controls.autoRotate=!matchMedia('(prefers-reduced-motion: reduce)').matches;controls.autoRotateSpeed=.65;
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);}
 host.append(renderer.domElement);renderer.domElement.setAttribute('aria-label','3D conceptual PDC bit. Drag to rotate, scroll to zoom.');new ResizeObserver(resize).observe(host);resize();fallback.style.display='none';caption.textContent='Conceptual PDC bit · drag to rotate / scroll to zoom · not to scale';let active=true;const observer=new IntersectionObserver(e=>{active=e[0].isIntersecting;});observer.observe(host);renderer.setAnimationLoop(()=>{if(active&&!document.hidden){controls.update();renderer.render(scene,camera);}});
}
if(host&&fallback&&caption)start().catch(()=>{host.querySelectorAll('canvas').forEach(c=>c.remove());fallback.style.display='';});
