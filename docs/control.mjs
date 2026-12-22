const $=s=>document.querySelector(s);
const button=$('#od-find'), nav=$('#od-nav'),toggle=$('#menu-toggle'),mode=$('#mode');
const menus=[...nav.querySelectorAll('details')];
function closeNav(){
 menus.forEach(m=>m.open=false);
 toggle.setAttribute('aria-expanded','false');
}
toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(toggle.getAttribute('aria-expanded')!=='true'));
nav.addEventListener('click',e=>{
 const target=e.target.closest('details');
 menus.forEach(m=>{if(m!==target)m.open=false});
 if(e.target.closest('a'))closeNav();
});
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!toggle.contains(e.target))closeNav()});
document.addEventListener('focusin',e=>{if(!nav.contains(e.target)&&e.target!==toggle)closeNav()});
function updateMode(){
 const light=document.documentElement.dataset.theme==='light';
 mode.textContent=light?'☾':'☀';
 mode.title='Switch to '+(light?'dark':'light')+' mode';
 mode.setAttribute('aria-label',mode.title);
}
mode.onclick=()=>{
 const value=document.documentElement.dataset.theme==='light'?'dark':'light';
 document.documentElement.dataset.theme=value;
 try{localStorage.setItem('od-theme',value)}catch{}
 updateMode();
};
updateMode();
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
 if(e.key==='Escape'&&!dialog.open){
  const active=menus.find(m=>m.open);
  if(active){active.open=false;active.querySelector('summary').focus()}
  else if(toggle.getAttribute('aria-expanded')==='true'){closeNav();toggle.focus()}
 }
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
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
