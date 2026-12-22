import { adjacent } from './sequence.mjs';
// Keep the original fragment URLs and all chapter text available without JavaScript.
const all=[...document.querySelectorAll('.academy-chapter')];
const index=document.createElement('nav');
index.id='chapter-index';
index.setAttribute('aria-label','Drilling chapter index');
document.querySelector('#academy-chapters').before(index);
const refs=['manual-map','references'].map(id=>document.getElementById(id));
const button=document.querySelector('#academy-compact');
const jump=document.querySelector('#academy-jump');
const search=document.querySelector('#academy-search');
const level=document.querySelector('#academy-level');
const link=(url,title)=>{
 const a=document.createElement('a');a.href=url;a.textContent=title;return a;
};
for(const section of document.querySelectorAll('#drilling-basics,#first-rig-visit,#petroleum-geology')){
 let part;
 for(const node of [...section.children]){
  if(node.matches('h3')){
   part=document.createElement('details');part.className='reader-part';
   const title=document.createElement('summary');title.textContent=node.textContent;
   node.replaceWith(part);part.append(title);
  }else if(part)part.append(node);
 }
}
all.forEach((chapter,i)=>{
 const entry=link('#'+chapter.id,(i+1)+'. '+chapter.querySelector('h2').textContent);
 index.append(entry);
 const previous=link(adjacent(i+1,-1),'← Previous');
 const next=link(adjacent(i+1,1),'Continue →');
 const footer=document.createElement('nav');footer.className='reader-nav';
 footer.append(previous,link('./academy.html','Learning roadmap'),next);
 const finish=document.createElement('button');
 finish.type='button';
 const check=chapter.querySelector('[data-complete]');
 const update=()=>{finish.textContent=check.checked?'Studied ✓':'Mark studied';entry.classList.toggle('studied',check.checked)};
 finish.onclick=()=>check.click();check.addEventListener('change',update);update();
 chapter.append(finish,footer);
});
function filter(){
 const q=search.value.trim().toLowerCase();
 let n=0;
 all.forEach((chapter,i)=>{
  const show=(level.value==='all'||chapter.dataset.level===level.value)&&chapter.textContent.toLowerCase().includes(q);
  index.children[i].hidden=!show;if(show)n++;
 });
 document.querySelector('#academy-count').textContent=n+' of '+all.length+' chapters';
}
function route(){
 const target=document.getElementById(location.hash.slice(1));
 const current=target?.closest('.academy-chapter');
 index.hidden=!!current;
 jump.value=current?.id||'';
 all.forEach(c=>c.hidden=c!==current);
 refs.forEach(r=>{if(r)r.hidden=!!current});
 button.parentElement.hidden=!current;
 if(current){
  for(let n=target;n;n=n.parentElement)if(n.matches('details'))n.open=true;
  button.textContent='Expand sections';button.setAttribute('aria-pressed','false');
 }
 if(target)target.scrollIntoView({behavior:'instant',block:'start'});
}
button.onclick=()=>{
 const open=button.getAttribute('aria-pressed')!=='true';
 document.querySelectorAll('.academy-chapter:not([hidden]) details').forEach(d=>d.open=open);
 button.setAttribute('aria-pressed',String(open));button.textContent=open?'Collapse sections':'Expand sections';
};
jump.onchange=()=>location.hash=jump.value||'chapter-index';
for(const el of [search,level])el.addEventListener('input',()=>{
 if(index.hidden)location.hash='chapter-index';
 filter();
});
window.addEventListener('hashchange',route);
route();
