import {analyse,bhaPackages,kinds,carriesCompression,steelWeight,STEEL_PPG} from './wob.mjs';

const $=s=>document.querySelector(s);
const form=$('#wob-form'),rowsEl=$('#wob-rows'),status=$('#wob-status'),summary=$('#wob-summary'),tbody=$('#wob-table tbody'),working=$('#wob-working'),pick=$('#wob-package-select');
const fmt=(x,d=0)=>new Intl.NumberFormat('en-US',{maximumFractionDigits:d}).format(x);
const fields=['name','kind','n','len','w','od','id','bha'];
const el=(tag,props={},...kids)=>{const e=document.createElement(tag);Object.assign(e,props);e.append(...kids);return e};

for(const p of bhaPackages)pick.add(new Option(p.hole+' hole · '+p.stage,p.id));

function rowEl(r){
 const f=el('fieldset',{className:'wob-row'}),legend=el('legend'),grid=el('div',{className:'ds-fields'});
 const input=(key,label,props)=>{const i=el('input',props);i.dataset.field=key;return el('label',{},label,i)};
 const kind=el('select');kind.dataset.field='kind';for(const [k,v] of Object.entries(kinds))kind.add(new Option(v,k));kind.value=r.kind;
 const box=el('input',{type:'checkbox',checked:!!r.bha});box.dataset.field='bha';
 grid.append(
  input('name','Section name',{type:'text',maxLength:50,value:r.name}),
  el('label',{},'Section type',kind),
  input('n','Count (0 leaves it out)',{type:'number',min:0,step:1,value:r.n}),
  input('len','Length per piece (ft)',{type:'number',step:'any',value:r.len}),
  input('w','Weight in air (lbf/ft)',{type:'number',step:'any',value:r.w}),
  input('od','OD (in)',{type:'number',step:'any',value:r.od}),
  input('id','ID (in)',{type:'number',step:'any',value:r.id}),
  el('label',{className:'wob-check'},box,'Carries compression')
 );
 const remove=el('button',{type:'button'},'Remove section');
 remove.addEventListener('click',()=>{f.remove();run()});
 kind.addEventListener('change',()=>{box.checked=carriesCompression(kind.value)});
 f.append(legend,grid,remove);
 return f;
}
function read(){
 const num=k=>form.elements[k].valueAsNumber;
 const sections=[...rowsEl.children].map(f=>{
  const g=k=>f.querySelector('[data-field="'+k+'"]');
  return {name:g('name').value.trim(),kind:g('kind').value,n:g('n').valueAsNumber,len:g('len').valueAsNumber,w:g('w').valueAsNumber,od:g('od').valueAsNumber,id:g('id').valueAsNumber,bha:g('bha').checked};
 });
 return {mud:num('mud'),inclination:num('incl'),target:num('target'),factor:num('factor'),sections};
}
function load(id){
 const p=bhaPackages.find(x=>x.id===id);
 rowsEl.replaceChildren(...p.rows.map(rowEl));
 form.elements.mud.value=p.mud;form.elements.incl.value=0;form.elements.target.value=p.target;form.elements.factor.value=0.85;
}
function line(text){return el('li',{},text)}
function role(r,target){
 if(r.cumAxial<=target+1e-6)return r.bha?'Compression: below the neutral point':'Compression in a section not marked for it';
 if(r.cumAxialBefore<target)return 'Neutral point inside this section';
 return 'Tension: above the neutral point';
}
function run(){
 summary.replaceChildren();tbody.replaceChildren();working.replaceChildren();status.className='';
 [...rowsEl.children].forEach((f,i)=>{f.querySelector('legend').textContent='Section '+(i+1)+' from the bit';});
 let a;
 try{a=analyse(read())}catch(e){status.textContent=e.message;status.className='wob-bad';return}
 const t=a.target,jarTxt=a.jar?' (weight below the jar, so the jar stays in tension)':'';
 const add=(k,v)=>summary.append(el('dt',{},k),el('dd',{},v));
 add('Buoyancy factor',fmt(a.bf,4));
 add('Axial factor, cos '+fmt(a.inclination,1)+'°',fmt(a.cos,4));
 add('Weight counted toward WOB'+jarTxt,fmt(a.governing,0)+' lbf');
 add('Required weight (target ÷ design factor)',fmt(a.required,0)+' lbf');
 add('Maximum WOB at design factor',fmt(a.maxWob,0)+' lbf');
 add('Margin',(a.margin>=0?'+':'−')+fmt(Math.abs(a.margin),0)+' lbf');
 add('Neutral point at the target',a.np?fmt(a.np.at,1)+' ft above the bit, in “'+a.np.row.name+'”':'Not reached within the listed sections');
 add('Neutral point with design factor',a.designNp?fmt(a.designNp.at,1)+' ft above the bit':'Not reached within the listed sections');
 if(a.jar)add('Jar check',a.jar.ok?'Passes: '+fmt(a.jar.capacity,0)+' lbf available below the jar':'Fails: only '+fmt(a.jar.capacity,0)+' lbf available below the jar');
 status.textContent=a.ok
  ?'Passes. This BHA can supply '+fmt(t,0)+' lbf with '+fmt(a.margin,0)+' lbf of spare weight at a design factor of '+fmt(a.factor,2)+(a.joint.spare?'; about '+a.joint.spare+' joint(s) of “'+a.joint.name+'” could be removed.':'.')
  :'Short by '+fmt(-a.margin,0)+' lbf. Add about '+a.joint.add+' joint(s) of “'+a.joint.name+'”, or lower the target.';
 status.className=a.ok?'wob-ok':'wob-bad';
 const warn=[];
 if(a.np&&!a.np.inBha)warn.push('The neutral point falls in a section not marked as carrying compression, so that pipe would be compressed.');
 if(!a.np)warn.push('The listed sections never reach the target weight, so the neutral point is beyond the string shown.');
 if(a.jar&&!a.jar.ok)warn.push('The jar would sit in compression. Add weight below it, move it higher, or lower the WOB.');
 if(a.inclination>0)warn.push('Inclination only reduces the axial component. Drag in a deviated hole lowers the WOB that reaches the bit further.');
 for(const w of warn)status.append(el('br'),'Note: '+w);
 for(const r of a.rows){
  const tr=el('tr');
  const cell=(v,head)=>tr.append(el(head?'th':'td',head?{scope:'row'}:{},v));
  cell(r.name,true);cell(r.n+' × '+fmt(r.len,1)+' ft');cell(fmt(r.from,0)+'–'+fmt(r.to,0));cell(fmt(r.air,0));cell(fmt(r.buoyed,0));cell(fmt(r.axial,0));cell(fmt(r.cumAxial,0));cell(fmt(r.capacity,0));cell(role(r,t)+(r.bha?'':' · not counted'));
  tbody.append(tr);
 }
 // Step-by-step working with this run's numbers.
 working.append(
  line('Buoyancy factor = 1 − mud density ÷ steel density = 1 − '+fmt(a.mud,2)+' ÷ '+STEEL_PPG+' = '+fmt(a.bf,4)+'.'),
  line('Axial factor = cos(inclination) = cos '+fmt(a.inclination,1)+'° = '+fmt(a.cos,4)+'.')
 );
 for(const r of a.rows)working.append(line(r.name+': '+r.n+' × '+fmt(r.len,1)+' ft × '+fmt(r.w,1)+' lbf/ft = '+fmt(r.air,0)+' lbf in air; × '+fmt(a.bf,4)+' = '+fmt(r.buoyed,0)+' lbf buoyed; × '+fmt(a.cos,4)+' = '+fmt(r.axial,0)+' lbf axial'+(r.bha?'.':' (not counted).')));
 working.append(
  line('Weight counted toward WOB = sum of the axial weights marked “Carries compression”'+jarTxt+' = '+fmt(a.governing,0)+' lbf.'),
  line('Required weight = target WOB ÷ design factor = '+fmt(t,0)+' ÷ '+fmt(a.factor,2)+' = '+fmt(a.required,0)+' lbf. The extra keeps the neutral point inside the collars.'),
  line('Maximum WOB = design factor × counted weight = '+fmt(a.factor,2)+' × '+fmt(a.governing,0)+' = '+fmt(a.maxWob,0)+' lbf.'),
  line('Neutral point: the height above the bit where the weight below equals the target, '+(a.np?fmt(a.np.at,1)+' ft.':'not reached.')),
  line('Joint weight for “'+a.joint.name+'” = '+fmt(a.joint.axial,0)+' lbf axial per joint, used to size additions or savings.')
 );
}
pick.addEventListener('change',()=>{load(pick.value);run()});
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
pick.value='12-25';load(pick.value);run();
