import {published,check} from './checks.mjs';
import {downloadReport} from "./report.mjs";
import {calculators} from './calculators.mjs';
import {displayCalculator,convertInputs,calculateDisplayed,unitAwareReport} from './units.mjs';
const grid=document.getElementById('calculators');
let metric=false;
const saved=calculators.map(c=>c.fields.map(f=>f[1]));
const selectors=[];
const filter=document.getElementById('filter'),category=document.getElementById('category');
const groups=['fluids','fluids','fluids','fluids','performance','performance','performance','pump','pump','pump','pump','hydraulics','hydraulics','hydraulics','hydraulics','hydraulics','hydraulics','forces','forces','forces','forces','forces'];
function applyFilter(){const q=filter.value.trim().toLowerCase();let n=0;Array.from(grid.children).forEach((card,i)=>{const c=calculators[i];card.hidden=!(category.value==='all'||category.value===groups[i])||!(c.name+' '+c.formula+' '+c.note+' '+c.fields.map(f=>f[0]).join(' ')).toLowerCase().includes(q);if(!card.hidden)n++;});document.getElementById('count').textContent=n+' of '+calculators.length+' calculators';}
filter.addEventListener('input',applyFilter);category.addEventListener('change',applyFilter);
function build(){grid.replaceChildren();selectors.length=0;
calculators.forEach((original,i)=>{
 const c=displayCalculator(i,metric);
 const card=document.createElement('section');card.className='card';card.id='calc-'+i;
 const marker=document.createElement('span');marker.className='card-index';marker.textContent=String(i+1).padStart(2,'0')+' / '+({fluids:'Fluids & geometry',performance:'Performance & units',pump:'Pipe & pumps',hydraulics:'Hydraulics',forces:'Torque & drag'}[groups[i]]);card.append(marker);
 const h=document.createElement('h2');h.textContent=c.name;card.append(h);
 const status=document.createElement('a');status.href='./methodology.html#case-'+i;
 status.textContent=check(i,original.run(...original.fields.map(f=>f[1])))?(published(i)?'NIST factor checked':'Regression checked'):'Review needed';status.className='check-link';card.append(status);
 const form=document.createElement('form');
 const inputs=c.fields.map(([name,value],j)=>{
 const label=document.createElement('label');label.textContent=name;label.htmlFor='f-'+i+'-'+j;
 const input=document.createElement('input');input.id=label.htmlFor;input.type='number';input.step='any';input.min='0';input.required=true;input.value=saved[i][j]??'';
 form.append(label,input);return input;
 });
 selectors.push(inputs);
 const button=document.createElement('button');button.type='submit';button.textContent='Calculate';form.append(button);
 const reportButton=document.createElement('button');reportButton.type='button';reportButton.textContent='Download step-by-step report';form.append(reportButton);
 const output=document.createElement('output');output.setAttribute('aria-live','polite');form.append(output);
 function render(){try{if(inputs.some(x=>x.value.trim()===''))throw new Error('Complete all inputs.');const result=calculateDisplayed(i,inputs.map(x=>x.valueAsNumber),metric).result;output.textContent=new Intl.NumberFormat('en-US',{maximumFractionDigits:4}).format(result)+' '+c.unit;output.className='';}catch(e){output.textContent=e.message;output.className='error';}}
 reportButton.addEventListener('click',()=>{try{if(inputs.some(x=>x.value.trim()===''))throw Error('Complete all inputs.');const values=inputs.map(x=>x.valueAsNumber);downloadReport(unitAwareReport(i,values,metric),'opendrill-calculation-'+(i+1)+'.html');render();}catch(e){output.textContent=e.message;output.className='error';}});
 form.addEventListener('submit',e=>{e.preventDefault();render();});form.addEventListener('input',render);
 const note=document.createElement('small');note.textContent=(metric?'Formula (original oilfield units): ':'')+c.formula+' · '+c.note;card.append(form,note);grid.append(card);render();
});applyFilter();}
const picker=document.getElementById('unit-system');
picker.addEventListener('change',()=>{const next=picker.value==='metric';try{const converted=selectors.map((inputs,i)=>convertInputs(i,inputs.map(x=>x.value.trim()===''?null:x.valueAsNumber),metric,next));converted.forEach((v,i)=>{saved[i]=v;});metric=next;build();}catch(e){picker.value=metric?'metric':'field';alert(e.message);}});
build();

function reveal(){const card=document.getElementById(location.hash.slice(1));if(card?.classList.contains('card')){filter.value='';category.value='all';applyFilter();card.scrollIntoView({block:'start'});card.querySelector('input')?.focus({preventScroll:true})}}
window.addEventListener('hashchange',reveal);reveal();
