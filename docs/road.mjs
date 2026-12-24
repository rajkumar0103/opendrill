import { lessons } from './lessons-data.mjs';
import { stages,urlFor } from './sequence.mjs';
const read=key=>{
 try{const values=JSON.parse(localStorage.getItem(key));return new Set(Array.isArray(values)?values:[])}catch{return new Set()}
};
const list=document.querySelector('#route-list');
const next=document.querySelector('#continue-course');
const chapters=await fetch('./find.json').then(r=>r.json()).catch(()=>[]);
function render(){
 const studied=read('opendrill-academy-v1'),done=read('opendrill-lessons-progress-v1');
 let total=0,count=0,first;
 list.replaceChildren();
 stages.forEach(([name,summary,items,extra],i)=>{
  if(i===8){const h=document.createElement('h2');h.textContent='Cross-disciplinary subjects';list.append(h)}
  const row=document.createElement('details');
  row.id='stage-'+(i+1);
  const heading=document.createElement('summary');
  heading.innerHTML='<span>'+String(i+1).padStart(2,'0')+'</span><strong></strong><small></small>';
  heading.querySelector('strong').textContent=name;
  heading.querySelector('small').textContent=summary;
  row.append(heading);
  for(const item of items){
   const a=document.createElement('a');
   const lesson=typeof item==='string'?lessons.find(l=>l.id===item):null;
   const href=urlFor(item);
   const complete=lesson?done.has(lesson.id):studied.has('chapter-'+item);
   a.href=href;
   a.textContent=(complete?'✓ ':'')+(lesson?lesson.title:chapters.find(entry=>entry[1]===href)?.[0]||'Drilling chapter '+item);
   if(complete)count++;
   else if(!first){first=href;row.open=true}
   total++;
   row.append(a);
  }
  if(extra){const a=document.createElement('a');a.href='./'+extra[0].replace(/(#|$)/,'.html$1');a.textContent=extra[1]+' ↗';row.append(a)}
  list.append(row);
 });
 document.querySelector('#road-count').textContent=count+' of '+total+' study items completed';
 next.href=first||'./lessons.html';
 next.textContent=!count?'Start learning →':first?'Continue learning →':'Review lessons →';
 if(location.hash==='#disciplines')document.querySelector('.optional').open=true;
}
render();
addEventListener('pageshow',e=>{if(e.persisted)render()});
addEventListener('storage',render);
