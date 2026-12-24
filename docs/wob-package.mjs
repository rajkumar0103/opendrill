import {analyse,bhaPackages,kinds,carriesCompression,steelWeight,STEEL_PPG} from './wob.mjs';

import {pdfButton,stepPanel,num} from './steps-pdf.mjs';
import {holeSteps} from './worksheet-steps.mjs';

const $=s=>document.querySelector(s);
const form=$('#wob-form'),rowsEl=$('#wob-rows'),status=$('#wob-status'),summary=$('#wob-summary'),tbody=$('#wob-table tbody'),working=$('#wob-working'),pick=$('#wob-package-select');
const fmt=(x,d=0)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(x);
const editor=$('#wob-editor'),compare=$('#wob-compare');
const comparePanel=stepPanel($('#wob-comparison'),'hole-section-comparison-steps');
const casing=['30″ conductor','20″','13⅜″','9⅝″','7″','4½″ liner'];
const signed=x=>(x<0?'−':'+')+fmt(Math.abs(x),1);
function compareHoles(active){
 compare.replaceChildren();
 const results=[];
 bhaPackages.forEach((p,i)=>{
  const selected=pick.value===p.id;
  const a=selected?active:analyse({mud:p.mud,sections:p.rows,target:p.target});
  const btn=el('button',{type:'button'},p.hole);
  btn.onclick=()=>{if(!selected){pick.value=p.id;choose()}$('#wob-package').scrollIntoView();pick.focus({preventScroll:true})};
  const tr=el('tr',{},el('th',{scope:'row'},btn),el('td',{},casing[i]));
  if(selected)tr.setAttribute('aria-current','true');
  if(a)results.push([p.hole,a]);
  if(a)for(const v of [fmt(a.mud,2),fmt(a.governing),fmt(a.factor,3),fmt(a.maxWob),fmt(a.target),signed(a.headroom),a.np?fmt(a.np.at,1):'Outside tally'])tr.append(el('td',{},v));
  else tr.append(el('td',{colSpan:7},'Check the selected inputs'));
  compare.append(tr);
 });
 comparePanel.show(results.length?{title:'Weight on bit comparison by hole section',
  inputs:results.map(([hole,a])=>[hole+' hole','mud '+num(a.mud)+' ppg, target '+num(a.target)+' lbf, factor '+num(a.factor)+', inclination '+num(a.inclination)+'°']),
  steps:results.flatMap(([hole,a])=>holeSteps(hole,a)),
  answers:results.map(([hole,a])=>[hole+' hole','factored WOB '+num(a.maxWob)+' lbf ('+(a.headroom<0?'short of':'meets')+' target)']),
  notes:['The selected hole uses your edits; the others are teaching examples.']}:null);
}
function edit(f){editor.open=true;f.scrollIntoView({block:'center'});f.querySelector('input').focus({preventScroll:true})}
$('#wob-edit-link').onclick=()=>{editor.open=true};
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);Object.assign(e,props);e.append(...kids);return e};

for(const p of bhaPackages)pick.add(new Option(p.hole+' hole · '+p.stage,p.id));

function rowEl(r){
 const f=el('fieldset',{className:'wob-row'}),legend=el('legend'),grid=el('div',{className:'ds-fields'});
 const input=(key,label,props)=>{const i=el('input',props);i.dataset.field=key;return el('label',{},label,i)};
 const kind=el('select');kind.dataset.field='kind';for(const [k,v] of Object.entries(kinds))kind.add(new Option(v,k));kind.value=r.kind;
 const box=el('input',{type:'checkbox',checked:!!r.bha});box.dataset.field='bha';
 const basis=el('select');basis.dataset.field='basis';basis.add(new Option('lbf per foot','foot'));basis.add(new Option('lbf per tool','piece'));
 const weight=input('w','Air weight',{type:'number',step:'any',value:r.w});
 basis.onchange=()=>{
  const len=grid.querySelector('[data-field=len]').valueAsNumber,w=weight.querySelector('input');
  if(len>0&&Number.isFinite(w.valueAsNumber))w.value=Number((w.valueAsNumber*(basis.value==='piece'?len:1/len)).toPrecision(12));
  f.dataset.manual='1';run();
 };
 grid.append(
  input('name','Section name',{type:'text',maxLength:50,value:r.name}),
  el('label',{},'Section type',kind),
  input('n','Count (0 leaves it out)',{type:'number',min:0,step:1,value:r.n}),
  input('len','Length per piece (ft)',{type:'number',step:'any',value:r.len}),
  el('label',{},'Weight basis',basis),weight,
  input('od','OD (in)',{type:'number',step:'any',value:r.od}),
  input('id','ID (in)',{type:'number',step:'any',value:r.id}),
  el('label',{className:'wob-check'},box,'Carries compression')
 );
 const remove=el('button',{type:'button'},'Remove section');
 remove.addEventListener('click',()=>{f.remove();run()});
 kind.addEventListener('change',()=>{box.checked=carriesCompression(kind.value);box.disabled=kind.value==='jar';run()});box.disabled=kind.value==='jar';
 const move=(title,up)=>{
  const b=el('button',{type:'button'},title);
  b.onclick=()=>{const other=up?f.previousElementSibling:f.nextElementSibling;if(!other)return;rowsEl.insertBefore(up?f:other,up?other:f);run();b.focus()};
  return b;
 };
 f.append(legend,grid,move('Move up',true),move('Move down',false),remove);
 return f;
}
function read(){
 const num=k=>form.elements[k].valueAsNumber;
 const sections=[...rowsEl.children].map(f=>{
  const g=k=>f.querySelector('[data-field="'+k+'"]');
  return {name:g('name').value.trim(),kind:g('kind').value,n:g('n').valueAsNumber,len:g('len').valueAsNumber,w:g('w').valueAsNumber,od:g('od').valueAsNumber,id:g('id').valueAsNumber,perPiece:g('basis').value==='piece',bha:g('bha').checked};
 });
 return {mud:num('mud'),inclination:num('incl'),target:num('target'),factor:num('factor'),sections};
}
function load(id){
 const p=bhaPackages.find(x=>x.id===id);
 $('#wob-package-link').href='./packages.html#hole-'+id;
 rowsEl.replaceChildren(...p.rows.map(r=>rowEl(p.id==='36'&&r.kind==='collar'?{...r,name:r===p.rows[5]?'Lower drill collars':'Upper drill collars'}:r)));
 form.elements.mud.value=p.mud;form.elements.incl.value=0;form.elements.target.value=p.target;form.elements.factor.value=0.85;
}
function line(text){return el('li',{},text)}
function role(r,target){
 if(r.cumAxial<=target)return r.bha?'Compression: below the neutral point':'Compression in a section not marked for it';
 if(r.cumAxialBefore<target)return 'Neutral point inside this section';
 return 'Tension: above the neutral point';
}
function run(){
 summary.replaceChildren();tbody.replaceChildren();working.replaceChildren();status.className='';
 [...rowsEl.children].forEach((f,i)=>{f.querySelector('legend').textContent='Section '+(i+1)+' from the bit';});
 let a;
 try{a=analyse(read())}catch(e){compareHoles(null);status.textContent=e.message;status.className='wob-bad';return}
 compareHoles(a);
 const t=a.target,jarTxt=a.stop?' (stops before '+a.stop+')':'';
 const add=(k,v)=>summary.append(el('dt',{},k),el('dd',{},v));
 add('Factored WOB estimate',fmt(a.maxWob,1)+' lbf · '+fmt(a.maxWob*0.00444822161526,2)+' kN');
 add('Estimate minus target',signed(a.headroom)+' lbf');
 add('Full tally in air / buoyed',fmt(a.total.air)+' / '+fmt(a.total.buoyed)+' lbf');
 add('Buoyancy factor',fmt(a.bf,4));
 add('Axial factor, cos '+fmt(a.inclination,1)+'°',fmt(a.cos,4));
 add('Weight counted toward WOB'+jarTxt,fmt(a.governing,0)+' lbf');
 add('Required weight (target ÷ design factor)',fmt(a.required,0)+' lbf');

 add('Counted minus required axial weight',(a.margin>=0?'+':'−')+fmt(Math.abs(a.margin),0)+' lbf');
 add('Neutral point at the target',a.np?fmt(a.np.at,1)+' ft above the bit, in “'+a.np.row.name+'”':'Not reached within the listed sections');
 add('Neutral point with design factor',a.designNp?fmt(a.designNp.at,1)+' ft above the bit':'Not reached within the listed sections');
 if(a.jar)add('First jar · axial load at lower end',fmt(Math.abs(a.jar.below-t),1)+' lbf '+(a.jar.below>t?'tension':a.jar.below<t?'compression':'neutral'));
 status.textContent=a.ok?'Target is within the example weight budget.':'Target exceeds the example weight budget by '+fmt(-a.headroom,1)+' lbf.';
 status.className=a.ok?'wob-ok':'wob-bad';
 const warn=[];
 if(a.np&&!a.np.inBha)warn.push('The neutral point falls in a section not marked as carrying compression, so that pipe would be compressed.');
 if(!a.np)warn.push('The listed sections never reach the target weight, so the neutral point is beyond the string shown.');
 if(a.jar&&!a.jar.ok)warn.push('Weight below the jar does not meet the selected design factor. Jar load at the target is shown separately.');
 if(a.inclination>0)warn.push('Inclination only reduces the axial component. Drag and well curvature can change actual load transfer.');
 for(const w of warn)status.append(el('br'),'Note: '+w);
 for(const r of a.rows){
  const tr=el('tr');
  const cell=(v,head)=>tr.append(el(head?'th':'td',head?{scope:'row'}:{},v));
  const b=el('button',{type:'button',title:'Edit this section'},r.name);b.onclick=()=>edit(rowsEl.children[r.index]);cell(b,true);cell(r.n+' × '+fmt(r.len,1)+' ft');cell(fmt(r.from,0)+'–'+fmt(r.to,0));cell(fmt(r.air,0));cell(fmt(r.buoyed,0));cell(fmt(r.axial,0));cell(fmt(r.cumAxial,0));cell(fmt(r.counted?r.axial:0,0));cell(fmt(r.capacity,0));cell(role(r,t)+(r.counted?'':' · not counted'));
  tbody.append(tr);
 }
 // Step-by-step working with this run's numbers.
 working.append(
  line('Buoyancy factor = 1 − mud density ÷ steel density = 1 − '+fmt(a.mud,2)+' ÷ '+STEEL_PPG+' = '+fmt(a.bf,4)+'.'),
  line('Axial factor = cos(inclination) = cos '+fmt(a.inclination,1)+'° = '+fmt(a.cos,4)+'.')
 );
 for(const r of a.rows)working.append(line(r.name+': '+r.n+' × '+(r.perPiece?fmt(r.w,2)+' lbf/tool':fmt(r.len,2)+' ft × '+fmt(r.w,2)+' lbf/ft')+' = '+fmt(r.air,0)+' lbf in air; × '+fmt(a.bf,4)+' = '+fmt(r.buoyed,0)+' lbf buoyed; × '+fmt(a.cos,4)+' = '+fmt(r.axial,0)+' lbf axial'+(r.counted?'.':' (not counted).')));
 working.append(
  line('Weight counted toward WOB = sum of the axial weights marked “Carries compression”'+jarTxt+' = '+fmt(a.governing,0)+' lbf.'),
  line('Required weight = target WOB ÷ design factor = '+fmt(t,0)+' ÷ '+fmt(a.factor,2)+' = '+fmt(a.required,0)+' lbf. This includes the selected reserve.'),
  line('Factored WOB = design factor × counted weight = '+fmt(a.factor,2)+' × '+fmt(a.governing,0)+' = '+fmt(a.maxWob,0)+' lbf.'),
  line('Neutral point: the height above the bit where the weight below equals the target, '+(a.np?fmt(a.np.at,1)+' ft.':'not reached.')),
  line(a.np?'Neutral point = '+fmt(a.np.row.from,2)+' + ('+fmt(t)+' − '+fmt(a.np.row.cumAxialBefore,2)+') ÷ '+fmt(a.np.row.axial/a.np.row.L,3)+' = '+fmt(a.np.at,2)+' ft above bit.':'The target exceeds the axial weight of the listed string.'),
  line('Difference = '+fmt(a.maxWob,1)+' − '+fmt(t,1)+' = '+signed(a.headroom)+' lbf.')
 );
}
function choose(){
 load(pick.value);run();
 const url=new URL(location.href);url.searchParams.set('bha',pick.value);url.hash='wob-package';history.replaceState(null,'',url);
}
pick.addEventListener('change',choose);
$('#wob-reset').addEventListener('click',()=>{load(pick.value);run()});
$('#wob-add').addEventListener('click',()=>{const r=rowEl({name:'',kind:'collar',n:1,len:30,od:6.5,id:2.8125,w:steelWeight(6.5,2.8125),bha:true});rowsEl.append(r);run();r.querySelector('input').focus()});
form.addEventListener('input',e=>{
 if(e.target.dataset.field==='od'||e.target.dataset.field==='id'){
  const f=e.target.closest('.wob-row'),od=f.querySelector('[data-field=od]').valueAsNumber,id=f.querySelector('[data-field=id]').valueAsNumber;
  if(od>0&&id>=0&&id<od&&f.dataset.manual!=='1'&&['collar','nm','stab','jar'].includes(f.querySelector('[data-field=kind]').value))f.querySelector('[data-field=w]').value=steelWeight(od,id);
 }
 if(e.target.dataset.field==='w')e.target.closest('.wob-row').dataset.manual='1';
 run();
});
form.addEventListener('submit',e=>{e.preventDefault();run()});
const requested=new URLSearchParams(location.search).get('bha');pick.value=bhaPackages.some(p=>p.id===requested)?requested:'12-25';load(pick.value);run();
