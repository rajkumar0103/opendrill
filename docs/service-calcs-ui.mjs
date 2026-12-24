import {serviceCalcs,groups,runService} from './service-calcs.mjs';

const host=document.getElementById('svc-grid'),bar=document.getElementById('svc-filter'),count=document.getElementById('svc-count');
const fmt=(x,d)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(x);
const digits=r=>Math.abs(r)>=1000?0:Math.abs(r)>=100?1:2;
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);Object.assign(e,props);e.append(...kids);return e};

function card(c,i){
 const art=el('article',{className:'svc-card',id:'fc-'+c.id});
 art.dataset.group=String(c.group);
 const out=el('output',{className:'svc-out'}),list=el('ol'),err=el('p',{className:'svc-err',role:'alert'});
 const steps=el('details',{className:'svc-steps',open:true},el('summary',{},'Step-by-step working'),list);
 const pdf=el('button',{type:'button',className:'svc-pdf'},'Save steps as PDF');
 let last=null;
 const inputs=c.fields.map(([label,value])=>{
  const inp=el('input',{type:'number',step:'any',value:String(value),inputMode:'decimal'});
  return {inp,label:el('label',{},label,inp)};
 });
 const recalc=()=>{
  try{
   const values=inputs.map(x=>x.inp.valueAsNumber);
   const {result,steps:rows}=runService(i,values);
   out.textContent=fmt(result,digits(result))+' '+c.unit;err.textContent='';art.classList.remove('bad');
   list.replaceChildren(...rows.map(([what,how])=>el('li',{},el('strong',{},what),el('span',{},how))));
   last={values,result,rows};pdf.disabled=false;
  }catch(e){out.textContent='—';list.replaceChildren();last=null;pdf.disabled=true;err.textContent=e.message;art.classList.add('bad')}
 };
 for(const x of inputs)x.inp.addEventListener('input',recalc);
 art.append(
  el('h3',{},c.name),
  el('p',{className:'svc-formula'},el('code',{},c.formula)),
  el('div',{className:'svc-fields'},...inputs.map(x=>x.label)),
  el('p',{className:'svc-result'},el('span',{},'Result '),out),
  err,steps,pdf,
  el('p',{className:'svc-note'},c.note)
 );
 pdf.addEventListener('click',async()=>{
  if(!last)return;
  const {downloadReport}=await import('./report.mjs');
  downloadReport({title:c.name,sections:[
   {title:'Your inputs',headers:['Input','Value'],rows:c.fields.map(([label],k)=>[label,String(last.values[k])])},
   {title:'Step by step',headers:['Step','What we do','Working'],rows:last.rows.map(([what,how],k)=>[k+1,what,how])},
   {title:'Answer',headers:['Result','Value'],rows:[[c.name,fmt(last.result,digits(last.result))+' '+c.unit]]}],
   notes:['Formula: '+c.formula,c.note,'Oilfield units. Nominal steel properties and simplified geometry. Check against manufacturer or API data before relying on any value.']},
   'opendrill-'+c.id+'-calculation');
 });
 recalc();
 return art;
}
const cards=serviceCalcs.map(card);
host.append(...cards);

let active=-1;
function show(g){
 active=g;
 let n=0;
 cards.forEach(a=>{const on=g<0||a.dataset.group===String(g);a.hidden=!on;if(on)n++});
 count.textContent=n+' of '+cards.length+' calculators shown';
 for(const b of bar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.g)===g));
}
bar.append(el('button',{type:'button'},'All'));
bar.lastChild.dataset.g='-1';
groups.forEach((name,g)=>{const b=el('button',{type:'button'},name);b.dataset.g=String(g);bar.append(b)});
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(Number(b.dataset.g))});
show(-1);
// Open the calculator named in the address, for example from site search.
if(location.hash.startsWith('#fc-')){const t=document.getElementById(location.hash.slice(1));if(t){t.scrollIntoView();t.classList.add('hit')}}
