import {lessons,solve,n} from './forecast-models.mjs';
import {plot} from './forecast-plot.mjs';
const main=document.querySelector('.fc'),bar=main.querySelector('.fc-bar'),nav=main.querySelector('nav');
for(const m of lessons){
 const node=document.getElementById(m.id),el=s=>node.querySelector(s);
 const controls=el('.fc-controls'),inputs=[...controls.querySelectorAll('input')];
 const baseline=solve(m,m.fields.map(f=>f[1])).value;
 function refresh(){
 const vals=inputs.map(input=>{input.parentNode.querySelector('strong').textContent=input.value;return input.valueAsNumber});
 const out=el('output'),fig=el('figure'),ol=el('ol'),sub=el('.fc-sub');
 ol.replaceChildren();fig.replaceChildren();sub.textContent='';
 try{
 const r=solve(m,vals);out.classList.remove('invalid');
 out.textContent=n(r.value)+' '+r.unit;
 sub.textContent=r.secondary+' · '+(r.value>baseline?'+':'')+n(r.value-baseline)+' '+r.unit+' vs starting value';
 fig.innerHTML=plot(r);
 for(const s of r.steps){const li=document.createElement('li');li.textContent=s;ol.append(li)}
 }catch(e){out.classList.add('invalid');out.textContent=e.message}
 }
 controls.hidden=false;controls.oninput=refresh;
 el('button').onclick=()=>{inputs.forEach(x=>x.value=x.defaultValue);refresh()};
 refresh();
}
function select(){
 const target=document.getElementById(location.hash.slice(1));
 const active=target?.closest('.fc article')||main.querySelector('article');
 for(const a of main.querySelectorAll('article'))a.hidden=a!==active;
 for(const link of nav.querySelectorAll('a'))link.classList.toggle('active',link.hash==='#'+active.id);
 bar.querySelector('a').href='#round-'+active.id;
 if(target?.matches('details')){target.open=true;target.closest('.fc-question').open=true}
 if(target)requestAnimationFrame(()=>(target===active?nav:target).scrollIntoView({block:'start'}));
}
const boxes=[...main.querySelectorAll('[data-pair]')],key='od-forecast-practice-v1';
let saved=[];
try{const list=JSON.parse(localStorage.getItem(key));if(Array.isArray(list))saved=list}catch{}
function progress(){
 const keys=boxes.filter(x=>x.checked).map(x=>x.dataset.pair);
 const status=bar.querySelector('span');status.textContent=keys.length+' / '+boxes.length+' pairs practised';
 try{localStorage.setItem(key,JSON.stringify(keys))}catch{status.textContent+=' · session only'}
}
boxes.forEach(x=>{x.checked=saved.includes(x.dataset.pair);x.onchange=progress});
progress();bar.hidden=false;window.addEventListener('hashchange',select);select();
