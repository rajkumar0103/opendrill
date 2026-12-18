const $=s=>document.querySelector(s);
const menu=$('.mast details'),button=$('#od-find');
document.addEventListener('click',e=>{if(menu&&!menu.contains(e.target))menu.open=false});
const dialog=document.createElement('dialog');
dialog.className='finder';dialog.setAttribute('aria-label','Search OpenDrill');
dialog.innerHTML='<form method="dialog"><label for="query-od">Search chapters, calculators and references</label><button value="close">Close</button></form><input type="search" id="query-od" placeholder="Try directional surveys or offshore" autocomplete="off"><div role="status"></div><div class="matches"></div>';
document.body.append(dialog);
const input=dialog.querySelector('input'),list=dialog.querySelector('.matches'),info=dialog.querySelector('[role=status]');
let items=[];
function render(){
 const q=input.value.trim().toLowerCase().split(/\s+/);
 const rows=items.filter(([name,,type])=>q.every(x=>(name+' '+type).toLowerCase().includes(x)));
 info.textContent=rows.length+' matches';list.replaceChildren();
 for(const [name,url,type] of rows){const link=document.createElement('a'),kind=document.createElement('small');link.href=url;kind.textContent=type;link.append(name,kind);link.onclick=()=>dialog.close();list.append(link)}
}
async function open(){
 if(dialog.open)return;
 dialog.showModal();input.value='';input.focus();info.textContent='Loading search…';
 try{if(!items.length){const res=await fetch('./find.json');if(!res.ok)throw Error();items=await res.json()}render()}catch{info.textContent='Search index unavailable. Check your connection and reopen search.'}
}
input.addEventListener('input',render);button.addEventListener('click',open);
document.addEventListener('keydown',e=>{
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}
 if(e.key==='Escape'&&menu)menu.open=false;
 if(!dialog.open)return;
 if(e.key==='Enter'&&document.activeElement===input){e.preventDefault();list.firstElementChild?.click()}
 if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();const active=document.activeElement;
 (active===input?list.firstElementChild:e.key==='ArrowDown'?active.nextElementSibling:active.previousElementSibling||input)?.focus()}
});
for(const card of document.querySelectorAll('.reference-card[data-id]'))card.id=card.dataset.id;
function locate(){
 if(!/^#(ref-\d+|chapter-\d+)$/.test(location.hash))return;
 const node=document.getElementById(location.hash.slice(1));if(!node)return;
 if(node.hidden||node.closest('[hidden]')){
  for(const id of ['academy-search','academy-level','ref-search','ref-category','ref-type','ref-access','ref-saved']){
   const filter=document.getElementById(id);if(!filter)continue;
   if(filter.tagName==='SELECT')filter.selectedIndex=0;else if(filter.type==='checkbox')filter.checked=false;else filter.value='';
   filter.dispatchEvent(new Event('input'));filter.dispatchEvent(new Event('change'));
  }
 }
 node.scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',locate);window.addEventListener('load',locate);
function path(){
 if(!$('#path-links'))return;
 const steps=[[1,'Foundations'],[2,'Geology'],[6,'Safety'],[4,'Rig systems'],[8,'BHA'],[10,'Fluids'],[16,'Surveys'],[28,'Planning']];
 let studied=[];try{const s=JSON.parse(localStorage.getItem('opendrill-academy-v1')||'[]');if(Array.isArray(s))studied=s}catch{}
 let count=0,next='';const host=$('#path-links');host.replaceChildren();
 for(const [id,title] of steps){
  const a=document.createElement('a');a.href='./learn.html#chapter-'+id;const done=studied.includes('chapter-'+id);
  if(done)count++;else if(!next)next=a.href;
  a.textContent=(done?'✓ ':'')+title;a.classList.toggle('studied',done);host.append(a);
 }
 $('#path-summary').textContent=count===8?'All 8 steps reviewed · self-study complete':count+' of 8 studied. Mark chapters studied in the academy to save your progress.';
 $('#resume').href=next||'./learn.html#chapter-1';$('#resume').textContent=count===8?'Review path':count?'Resume learning →':'Start learning →';
}
path();window.addEventListener('pageshow',path);window.addEventListener('storage',path);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
