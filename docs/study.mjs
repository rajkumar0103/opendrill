const search=document.querySelector('#term-filter');
if(search){
 const cards=[...document.querySelectorAll('[data-term]')];
 search.addEventListener('input',()=>{
  const words=search.value.toLowerCase().trim().split(/\s+/);
  for(const card of cards)card.hidden=!words.every(w=>card.textContent.toLowerCase().includes(w));
  const count=cards.filter(c=>!c.hidden).length;
  document.querySelector('#term-count').textContent=count?count+' of '+cards.length+' terms':'No matches. Try a shorter term or abbreviation.';
 });
}
function revealTerm(){
 if(search && location.hash && document.getElementById(location.hash.slice(1))?.hidden){
  search.value='';search.dispatchEvent(new Event('input'));document.getElementById(location.hash.slice(1)).scrollIntoView();
 }
}
window.addEventListener('hashchange',revealTerm);
