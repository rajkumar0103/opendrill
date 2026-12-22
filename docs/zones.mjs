// Keeps the sticky jump bar in step with the reader's position. Works without JavaScript as plain anchor links.
const nav=document.getElementById('zone-nav');
if(nav){
 const links=[...nav.querySelectorAll('a[href^="#"]')];
 const targets=links.map(a=>document.getElementById(a.getAttribute('href').slice(1)));
 const mast=document.querySelector('.mast');
 const root=document.documentElement;
 let queued=false;
 const setTop=()=>{if(mast)root.style.setProperty('--zn-top',Math.round(mast.getBoundingClientRect().height)+'px')};
 const update=()=>{
  queued=false;
  const line=(mast?mast.getBoundingClientRect().height:69)+nav.offsetHeight+80;
  let current=-1;
  targets.forEach((t,i)=>{if(t&&t.getBoundingClientRect().top<=line)current=i});
  // Before the jump bar has scrolled into place the reader is still in the field tour.
  if(nav.getBoundingClientRect().top>(mast?mast.getBoundingClientRect().height:69)+2&&current<=0)current=-1;
  links.forEach((a,i)=>{if(i===current)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
  const active=links[current];
  if(active&&nav.scrollWidth>nav.clientWidth){const l=active.offsetLeft-(nav.clientWidth-active.offsetWidth)/2;nav.scrollTo({left:l,behavior:'auto'})}
 };
 const queue=()=>{if(!queued){queued=true;requestAnimationFrame(update)}};
 setTop();update();
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',()=>{setTop();queue()});
}
