import {models,fmt} from './subsurface.mjs';
import {pdfButton} from './steps-pdf.mjs';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)];
const nav=$('.sb-nav'),pick=$('#pick-model'),progress=$('#pair-progress');
const pairs=all('[data-done]'),storage='opendrill-rounds-1';
let saved=[];
try{const obj=JSON.parse(localStorage.getItem(storage));if(Array.isArray(obj))saved=obj}catch{}
function update(){
 const done=pairs.filter(c=>c.checked).map(c=>c.dataset.done);
 progress.textContent=done.length+' of '+pairs.length+' pairs practised';
 try{localStorage.setItem(storage,JSON.stringify(done))}catch{progress.textContent+=' · this session only'}
}
pairs.forEach(el=>{el.checked=saved.includes(el.dataset.done);el.onchange=update});
update();
for(const m of models){
 const root=document.getElementById(m.id),form=root.querySelector('form'),out=root.querySelector('output'),list=root.querySelector('ol');
 let report=null;
 const pdf=pdfButton(()=>report,m.id+'-steps');list.after(pdf);
 function render(){
  list.replaceChildren();report=null;pdf.disabled=true;
  try{
   const result=m.run([...form.querySelectorAll('input')].map(e=>e.valueAsNumber));
   out.classList.remove('bad');out.textContent=fmt(result.value)+' '+m.unit;
   for(const [label,expr,value] of result.steps){
    const li=document.createElement('li'),code=document.createElement('code');
    code.textContent=expr+' ≈ '+fmt(value);li.append(label,code);list.append(li);
   }
   report={title:root.querySelector('h2,h1')?.textContent.trim()||m.title,
    inputs:[...form.querySelectorAll('input')].map((e,i)=>[m.fields[i][0],e.value]),
    steps:result.steps.map(([label,expr,value])=>[label,expr+' ≈ '+fmt(value)]),
    answers:[[m.title,fmt(result.value)+' '+m.unit]],notes:[m.why,m.derive,m.limit]};
   pdf.disabled=false;
  }catch(e){out.textContent=e.message;out.classList.add('bad')}
 }
 form.hidden=false;form.oninput=render;form.onreset=()=>requestAnimationFrame(render);form.onsubmit=e=>{e.preventDefault();render()};
 render();
}
function select(){
 const target=document.getElementById(location.hash.slice(1));
 const active=target?.closest('.lesson')||$('.lesson');
 for(const node of all('.lesson'))node.hidden=node!==active;
 pick.value=active.id;$('#jump-round').href='#practice-'+active.id;
 if(target?.matches('details')){
  target.open=true;target.closest('.round').open=true;
 }
 if(target)requestAnimationFrame(()=>(target===active?nav:target).scrollIntoView({block:'start'}));
}
nav.hidden=false;
pick.onchange=()=>location.hash=pick.value;
$('#next-model').onclick=()=>location.hash=models[(pick.selectedIndex+1)%models.length].id;
$('#draw-round').onclick=()=>{
 const pool=all('.round').filter(r=>!r.querySelector('input').checked);
 const choices=pool.length?pool:all('.round'),r=choices[Math.floor(Math.random()*choices.length)];
 r.open=false;r.querySelector('details').open=false;
 const parent=r.closest('.lesson');
 history.pushState(null,'','#practice-'+parent.id);select();
 requestAnimationFrame(()=>{r.scrollIntoView({block:'center'});r.querySelector('summary').focus({preventScroll:true})});
};
window.addEventListener('hashchange',select);select();
