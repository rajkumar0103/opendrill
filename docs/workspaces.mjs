// Keep calculation and validation in the existing engineering modules.
const grid=document.querySelector('#calculators');
if(grid){
 const sections=[...document.querySelectorAll('main > section')];
 const controls=[document.querySelector('#calculator-section'),document.querySelector('main > .tools'),document.querySelector('#count'),grid];
 const selector=document.createElement('select');
 selector.id='calc-choice';selector.setAttribute('aria-label','Choose a drilling calculation');
 grid.before(selector);
 function choose(){
  const target=document.getElementById(location.hash.slice(1));
  const section=sections.find(s=>s.contains(target));
  sections.forEach(s=>s.hidden=s!==section);
  controls.forEach(c=>{if(c)c.hidden=!!section});
  selector.hidden=!!section;
  const cards=[...grid.querySelectorAll('.card:not([hidden])')];
  const active=cards.find(c=>c.contains(target))||cards[0];
  selector.replaceChildren(...cards.map(c=>new Option(c.querySelector('h2').textContent,c.id,false,c===active)));
  selector.disabled=!cards.length;
  for(const card of grid.children)card.classList.toggle('selected-calc',card===active);
  if(section&&target!==section)target.scrollIntoView({block:'start',behavior:'instant'});
 }
 selector.onchange=()=>location.hash=selector.value;
 const observer=new MutationObserver(choose);
 observer.observe(grid,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
 addEventListener('hashchange',choose);
 grid.classList.add('single-calc');choose();
}
const types='.svc-card,.ws-card,article.lesson,#calculators .card';
function addPrint(card){
 if(card.querySelector('.sheet-print'))return;
 const print=document.createElement('button');
 print.type='button';print.className='sheet-print';print.textContent='Print calculation sheet';
 print.onclick=()=>{
  const opened=[...card.querySelectorAll('details:not([open])')];
  opened.forEach(el=>el.open=true);card.classList.add('print-sheet');
  window.addEventListener('afterprint',()=>{
   card.classList.remove('print-sheet');opened.forEach(el=>el.open=false);
  },{once:true});
  window.print();
 };
 card.append(print);
}
document.querySelectorAll(types).forEach(addPrint);
if(grid)new MutationObserver(()=>grid.querySelectorAll('.card').forEach(addPrint)).observe(grid,{childList:true});
