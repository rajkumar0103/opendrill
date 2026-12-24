import {categories,packages,byId,inCategory,chapterTitles,standards,toCsv,filterPackage} from './packages-data.mjs';
import {calculators} from './calculators.mjs';

const picker=document.getElementById('picker'),host=document.getElementById('package'),stdList=document.getElementById('standards');
const state={id:packages[0].id,query:'',optional:true};

const el=(tag,attrs={},...kids)=>{const n=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs)){if(v===false||v==null)continue;if(k==='class')n.className=v;else if(k==='text')n.textContent=v;else n.setAttribute(k,v===true?'':v);}
 for(const k of kids.flat())if(k!=null)n.append(k);return n;};

for(const s of standards)stdList.append(el('li',{text:s}));

function renderPicker(){
 picker.replaceChildren();
 for(const c of categories){
  const list=el('ul');
  for(const p of inCategory(c.id)){
   const b=el('button',{type:'button','data-id':p.id,'aria-current':String(p.id===state.id)},p.short,el('small',{text:p.stage}));
   b.addEventListener('click',()=>select(p.id,true));
   list.append(el('li',{},b));
  }
  picker.append(el('h2',{text:c.name}),list);
 }
}

function itemsTable(g,rows){
 const body=el('tbody');
 for(const i of rows){
  const name=el('th',{scope:'row'},i.item,i.optional?el('span',{class:'badge',text:'Optional'}):null);
  body.append(el('tr',{},name,el('td',{text:i.size}),el('td',{text:i.spec}),el('td',{text:i.qty}),el('td',{text:i.note})));
 }
 const head=el('thead',{},el('tr',{},...['Item','Size','Specification / connection','Quantity','Note'].map(t=>el('th',{scope:'col',text:t}))));
 return el('div',{class:'table',tabindex:'0',role:'region','aria-label':g.name+' table'},el('table',{},el('caption',{text:g.name}),head,body));
}

function matrixTable(m){
 const head=el('thead',{},el('tr',{},...m.columns.map(t=>el('th',{scope:'col',text:t}))));
 const body=el('tbody');
 for(const r of m.rows)body.append(el('tr',{},el('th',{scope:'row',text:r[0]}),...r.slice(1).map(c=>el('td',{text:c}))));
 return el('div',{class:'table',tabindex:'0',role:'region','aria-label':m.caption},el('table',{},el('caption',{text:m.caption}),head,body));
}

function related(p){
 const bits=[];
 const lessons=(p.lessons||[]).map(n=>el('li',{},el('a',{href:'./learn.html#chapter-'+n,text:'Chapter '+n+': '+chapterTitles[n]})));
 if(lessons.length)bits.push(el('h3',{text:'Related academy chapters'}),el('ul',{class:'links'},...lessons));
 const calcs=(p.calcs||[]).map(name=>{const i=calculators.findIndex(c=>c.name===name);return i<0?null:el('li',{},el('a',{href:'./calculators.html#calc-'+i,text:name}));}).filter(Boolean);
 if(calcs.length)bits.push(el('h3',{text:'Related calculators'}),el('ul',{class:'links'},...calcs));
 if(p.link)bits.push(el('p',{},el('a',{href:'./'+p.link,text:'Sketch the assembly in the BHA builder'})));
 return bits;
}

function render(){
 const p=byId(state.id)||packages[0];
 const results=el('div'),status=el('p',{class:'muted',role:'status'});
 function update(){
  const q=state.query.trim().toLowerCase();
  let shown=0;const parts=[];
  const filtered=filterPackage(p,{query:q,includeOptional:state.optional});
  for(const g of filtered.groups){
   const rows=g.items;
   if(!rows.length)continue;shown+=rows.length;
   parts.push(el('h3',{text:g.name}),itemsTable(g,rows));
  }
  if(filtered.matrix){
   const m=filtered.matrix,rows=m.rows;
   if(rows.length){shown+=rows.length;parts.push(el('h3',{text:'Size reference'}),matrixTable({...m,rows}));}
  }
  status.textContent=q?(shown?shown+' matching row'+(shown===1?'':'s')+'.':'Nothing matches "'+state.query+'".'):'';
  results.replaceChildren(...parts);
 }
 const search=el('input',{type:'search',id:'q',value:state.query,placeholder:'e.g. elevator, NC50, 13-5/8"','aria-describedby':'qhelp'});
 search.addEventListener('input',()=>{state.query=search.value;update();});
 const opt=el('input',{type:'checkbox',id:'opt'});opt.checked=state.optional;
 opt.addEventListener('change',()=>{state.optional=opt.checked;update();});
 const csv=el('button',{type:'button',class:'act'},'Download checklist (CSV)');
 csv.addEventListener('click',()=>{
  const blob=new Blob([toCsv(p,{query:state.query,includeOptional:state.optional})],{type:'text/csv;charset=utf-8'});
  const a=el('a',{href:URL.createObjectURL(blob),download:'opendrill-package-'+p.id+'.csv'});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 });
 const print=el('button',{type:'button',class:'act secondary'},'Print');print.addEventListener('click',()=>window.print());
 const glance=el('dl',{class:'glance'},...p.glance.map(([k,v])=>el('div',{},el('dt',{text:k}),el('dd',{text:v}))));
 const controls=el('div',{class:'controls'},
  el('div',{},el('label',{for:'q',text:'Find an item'}),search,el('small',{id:'qhelp',text:'Filters tables and CSV download'})),
  el('label',{class:'check',for:'opt'},opt,'Include optional items'),csv,print);
 update();
 const wob=p.id.startsWith('hole-')?[el('p',{},el('a',{href:'./drilling-worksheets.html?bha='+p.id.slice(5)+'#wob-package',text:'Calculate weight on bit for this hole section →'}))]:[];
 host.replaceChildren(el('h2',{text:p.title}),el('p',{text:p.summary}),glance,...wob,controls,status,results,...related(p));
}

function select(id,push){
 if(!byId(id))id=packages[0].id;
 state.id=id;state.query='';
 if(push)history.replaceState(null,'','#'+id);
 renderPicker();render();
}

window.addEventListener('hashchange',()=>select(location.hash.slice(1),false));
select(location.hash.slice(1),false);
