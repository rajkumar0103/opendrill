import {hubModels,fmt} from './hub-catalogue.mjs';
import {pdfButton} from './steps-pdf.mjs';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
// Live inputs for every hub card. Each card runs the same model that built its worked example.
for(const m of hubModels){
 const root=document.getElementById('hub-'+m.id);if(!root)continue;
 const form=root.querySelector('form'),out=root.querySelector('output'),list=root.querySelector('ol');
 let report=null;
 const pdf=pdfButton(()=>report,m.id+'-steps');list.after(pdf);
 const render=()=>{
  list.replaceChildren();report=null;pdf.disabled=true;
  try{
   const r=m.run([...form.querySelectorAll('input')].map(e=>e.valueAsNumber));
   out.classList.remove('bad');out.textContent=fmt(r.value)+' '+m.unit;
   for(const [label,expr,value] of r.steps){const li=document.createElement('li'),code=document.createElement('code');code.textContent=expr+' ≈ '+fmt(value);li.append(label,code);list.append(li)}
   report={title:m.title,
    inputs:[...form.querySelectorAll('input')].map((e,i)=>[m.fields[i][0],e.value]),
    steps:r.steps.map(([label,expr,value])=>[label,expr+' ≈ '+fmt(value)]),
    answers:[[m.title,fmt(r.value)+' '+m.unit]],notes:[m.why,m.derive,m.limit]};
   pdf.disabled=false;
  }catch(e){out.textContent=e.message;out.classList.add('bad')}
 };
 form.hidden=false;form.oninput=render;form.onreset=()=>requestAnimationFrame(render);form.onsubmit=e=>{e.preventDefault();render()};
 render();
}
// One search box for every calculator on the page: the 22 drilling tools use their own filter,
// the 24 service calculators and the hub cards are matched on their text.
const box=$('#hub-filter'),count=$('#hub-count'),drill=$('#filter');
const textOf=el=>(el.dataset.search||el.textContent).toLowerCase();
function search(){
 const q=box.value.trim().toLowerCase();
 if(drill&&drill.value!==box.value){drill.value=box.value;drill.dispatchEvent(new Event('input'))}
 for(const el of all('.hub-card,.svc-card'))el.classList.toggle('hub-miss',!!q&&!textOf(el).includes(q));
 const shown=all('.hub-card:not(.hub-miss),.svc-card:not(.hub-miss):not([hidden]),#calculators>.card:not([hidden])').length;
 for(const sec of all('.hub-section')){
  const left=sec.querySelectorAll('.hub-card:not(.hub-miss),.svc-card:not(.hub-miss):not([hidden]),#calculators>.card:not([hidden])').length;
  sec.classList.toggle('hub-empty',!!q&&left===0);
 }
 count.textContent=q?shown+(shown===1?' calculator matches':' calculators match'):'';
}
box?.addEventListener('input',search);

// Compact tiles: with JavaScript every calculator starts as a short tile and opens in place.
// Without JavaScript the page stays fully expanded, so the worked examples are always readable.
const root=$('main.hub');
const openIds=new Set();
const label=card=>(card.querySelector('h2,h3')?.textContent||'calculator').trim();
function toggle(card,open){
 card.classList.toggle('open',open);
 const b=card.querySelector(':scope > .hub-toggle');
 if(b){b.setAttribute('aria-expanded',String(open));b.textContent=open?'Close':'Open calculator';b.setAttribute('aria-label',(open?'Close ':'Open ')+label(card))}
 if(card.id){open?openIds.add(card.id):openIds.delete(card.id)}
}
function enhance(card){
 if(card.querySelector(':scope > .hub-toggle'))return;
 const b=document.createElement('button');b.type='button';b.className='hub-toggle';
 b.addEventListener('click',()=>toggle(card,!card.classList.contains('open')));
 const after=card.querySelector(':scope > .why')||card.querySelector(':scope > .lesson-intro')||card.querySelector(':scope > .svc-result');
 after.after(b);
 toggle(card,openIds.has(card.id));
}
function enhanceAll(){all('#calculators > .card,.svc-card,.hub-card').forEach(enhance)}
if(root){
 root.classList.add('tiles');enhanceAll();
 const grid=$('#calculators');if(grid)new MutationObserver(enhanceAll).observe(grid,{childList:true});
}
export function openCard(id){
 const el=document.getElementById(id),card=el?.closest('.card,.svc-card,.hub-card');
 if(card){if(box.value){box.value='';search()}toggle(card,true);card.scrollIntoView({block:'start'})}
}
function openFromHash(){const id=location.hash.slice(1);if(id&&!id.startsWith('d-'))openCard(id)}
addEventListener('hashchange',openFromHash);openFromHash();
