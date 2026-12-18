const $=id=>document.getElementById(id);
const groups=[...document.querySelectorAll('.reference-group')];
const cards=[...document.querySelectorAll('.reference-card')];
const key='opendrill-reference-saved-v1';
let saved=new Set();
try { const list=JSON.parse(localStorage.getItem(key)||'[]'); if(Array.isArray(list)) saved=new Set(list); } catch {}
function updateButton(card){
 const button=card.querySelector('button');
 const active=saved.has(card.dataset.id);
 button.textContent=active?'Saved':'Save';
 button.setAttribute('aria-pressed',String(active));
}
function filter(){
 const query=$('ref-search').value.trim().toLowerCase();
 const category=$('ref-category').value,type=$('ref-type').value,access=$('ref-access').value,onlySaved=$('ref-saved').checked;
 let count=0;
 for(const group of groups){
  let visible=0;
  for(const card of group.querySelectorAll('.reference-card')){
   card.hidden=!( (!category||group.dataset.category===category)&&(!type||card.dataset.type===type)&&(!access||card.dataset.access===access)&&(!onlySaved||saved.has(card.dataset.id))&&(!query||(group.dataset.category+' '+card.textContent).toLowerCase().includes(query)) );
   if(!card.hidden)visible++;
  }
  group.hidden=visible===0;
  count+=visible;
 }
 $('ref-count').textContent=count?count+' of '+cards.length+' resources':'No matching resources. Change your search or filters.';
}
for(const card of cards){
 updateButton(card);
 card.querySelector('button').addEventListener('click',()=>{
  const id=card.dataset.id;
  if(saved.has(id))saved.delete(id);else saved.add(id);
  try{localStorage.setItem(key,JSON.stringify([...saved]));}catch{}
  updateButton(card);filter();
  if(card.hidden)$('ref-saved').focus();
 });
}
for(const id of ['ref-search','ref-category','ref-type','ref-access','ref-saved'])$(id).addEventListener(id==='ref-search'?'input':'change',filter);
$('ref-clear').addEventListener('click',()=>{for(const id of ['ref-search','ref-category','ref-type','ref-access'])$(id).value='';$('ref-saved').checked=false;try{history.replaceState(null,'',window.location.pathname);}catch{}filter();$('ref-search').focus();});
const params=new URLSearchParams(window.location.search);
const view=params.get('view');
if(view==='offshore-books')$('ref-category').value='Offshore drilling books & manuals';
else if(view==='offshore-pdfs')$('ref-category').value='Offshore drilling technical PDFs';
if(params.get('pdf')==='1'||view==='offshore-pdfs')$('ref-access').value='Public PDF';
filter();
