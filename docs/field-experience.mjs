import {normalizePhase,lifecycle} from './field-model-data.mjs';
import {selectStage} from './field-atlas.mjs';

export function startFieldExperience(root=document){
 const by=id=>root.getElementById(id),panel=by('field-3d-panel'),art=by('field-illustration'),host=by('field-3d-host'),stageSlider=by('lifecycle-slider'),status=by('field-view-status'),threeButton=by('field-view-3d'),artButton=by('field-view-art'),motionButton=by('field-3d-motion');
 if(!panel||!art||!host)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let world=null,loading=false,mode='art',requested='art',phase=normalizePhase(stageSlider.value),stage='geology',motion=!reduced.matches;
 function renderMode(next){mode=next;panel.hidden=next!=='3d';art.hidden=next==='3d';threeButton.setAttribute('aria-pressed',String(next==='3d'));artButton.setAttribute('aria-pressed',String(next==='art'));world?.setActive(next==='3d');}
 function fallback(reason){requested='art';renderMode('art');world?.dispose();world=null;host.replaceChildren();status.textContent=reason+' Animated illustration is available.';}
 let software=false;
 function announce(){status.textContent=(software?'Lightweight 3D active. ':'WebGL 3D active. ')+(motion?'Scroll to descend or use the controls.':'Use the controls to rotate and zoom.')}
 async function open3d(light=false){
  requested='3d';if(world){renderMode('3d');announce();return}
  if(loading)return;loading=true;threeButton.disabled=true;status.textContent='Loading the 3D field…';
  try{
   for(const lite of (light===true?[true]:[false,true])){
    try{
     const {createFieldWorld}=lite?await import('./field-software.mjs'):await import('./field-world.mjs');
     if(requested!=='3d')return;
     renderMode('3d');
     world=createFieldWorld(host,{reducedMotion:!motion,onSelect:id=>chooseStage(id),onFailure:reason=>{
      const resume=requested==='3d';fallback(reason);if(resume)open3d(true);
     }});
     software=lite;world.setPhase(phase);world.setStage(stage);track();announce();return;
    }catch(error){
     console.warn(lite?'Canvas field unavailable':'WebGL field unavailable',error);
     world?.dispose();world=null;host.replaceChildren();
     if(requested!=='3d')return;
    }
   }
   fallback('3D graphics could not load.');
  }finally{loading=false;threeButton.disabled=false}
 }
 function chooseStage(id){if(selectStage(id,root)){stage=id;world?.setStage(id);}}
 function updatePhase(){phase=normalizePhase(stageSlider.value);const p=lifecycle[phase];by('lifecycle-name').textContent=p.name;by('lifecycle-description').textContent=p.description;stageSlider.setAttribute('aria-valuetext',p.name);by('lifecycle-prev').disabled=phase===0;by('lifecycle-next').disabled=phase===lifecycle.length-1;world?.setPhase(phase);chooseStage(p.stage);}
 function setMotion(next){motion=next;world?.setMotion(next);if(mode==='3d')announce();motionButton.textContent=next?'Pause 3D motion':'Play 3D motion';motionButton.setAttribute('aria-pressed',String(!next));}
 threeButton.addEventListener('click',open3d);artButton.addEventListener('click',()=>{requested='art';renderMode('art');status.textContent='Animated illustration active. The lifecycle text remains available.';});
 for(const b of root.querySelectorAll('[data-stage]'))b.addEventListener('click',()=>chooseStage(b.dataset.stage));
 stageSlider.addEventListener('input',updatePhase);by('lifecycle-prev').addEventListener('click',()=>{stageSlider.value=phase-1;updatePhase();});by('lifecycle-next').addEventListener('click',()=>{stageSlider.value=phase+1;updatePhase();});
 function toggleFull(){const target=by('field-lab');if(document.fullscreenElement){document.exitFullscreen?.().catch(()=>{});return;}if(target.requestFullscreen)target.requestFullscreen().catch(()=>{status.textContent='Full-screen view is unavailable on this browser.';});else status.textContent='Full-screen view is unavailable on this browser.';}
 by('field-fullscreen').addEventListener('click',toggleFull);document.addEventListener('fullscreenchange',()=>{by('field-fullscreen').textContent=document.fullscreenElement?'Exit full screen':'Full screen';world?.resize();});
 for(const [id,fn] of [['field-rotate-left',()=>world?.rotate(-18)],['field-rotate-right',()=>world?.rotate(18)],['field-zoom-in',()=>world?.zoom(.84)],['field-zoom-out',()=>world?.zoom(1.18)],['field-reset',()=>world?.reset()]])by(id).addEventListener('click',fn);
 motionButton.addEventListener('click',()=>setMotion(!motion));reduced.addEventListener?.('change',e=>setMotion(!e.matches));setMotion(motion);
 // Initially keep the illustration available, then upgrade capable desktop browsers.
 by('field-controls').hidden=false;by('field-lifecycle').hidden=false;updatePhase();
 const tour=by('field-tour'), progress=by('field-progress');
 function track(){
  const span=tour.offsetHeight-by('field-lab').offsetHeight;
  const u=span>0?Math.max(0,Math.min(1,(72-tour.getBoundingClientRect().top)/span)):0;
  if(!document.fullscreenElement&&mode==='3d'&&motion&&!reduced.matches)world?.dive(u);
  progress.value=u;
 }
 function layout(){tour.classList.toggle('tour-running',mode==='3d'&&motion&&!reduced.matches);track();}
 window.addEventListener('scroll',track,{passive:true});window.addEventListener('resize',track);
 new MutationObserver(layout).observe(panel,{attributes:true,attributeFilter:['hidden']});
 motionButton.addEventListener('click',layout);reduced.addEventListener?.('change',layout);
 if(!navigator.connection?.saveData){
  if(typeof IntersectionObserver==='undefined')open3d();
  else{
   const near=new IntersectionObserver(([entry])=>{
    if(!entry.isIntersecting)return;
    near.disconnect();if(!explicit)open3d();
   },{rootMargin:'200px'});
   let explicit=false;
   for(const button of [artButton,threeButton])button.addEventListener('click',()=>{explicit=true;near.disconnect()},{once:true});
   near.observe(tour);
  }
 }
 else status.textContent='Data saver enabled. Select 3D field to load.';
}
if(typeof document!=='undefined')startFieldExperience();
