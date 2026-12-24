import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {serviceCalcs,groups,runService,yieldCollapseLimit} from '../docs/service-calcs.mjs';
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
const idx=id=>serviceCalcs.findIndex(c=>c.id===id);
const calc=(id,...v)=>runService(idx(id),v).result;
const near=(a,b,rel=1e-3)=>assert.ok(Math.abs(a-b)<=rel*Math.abs(b),a+' vs '+b);

test('catalogue is well formed: 24 unique ids, valid groups, every default runs',()=>{
 assert.equal(serviceCalcs.length,24);
 assert.equal(new Set(serviceCalcs.map(c=>c.id)).size,24);
 for(const c of serviceCalcs){
  assert.ok(c.group>=0&&c.group<groups.length,c.id);
  assert.ok(c.name&&c.formula&&c.note&&c.unit,c.id);
  const out=runService(idx(c.id),c.fields.map(f=>f[1]));
  assert.ok(Number.isFinite(out.result)&&out.work.length>5,c.id);
 }
 for(let g=0;g<groups.length;g++)assert.ok(serviceCalcs.some(c=>c.group===g),'group '+g);
});
test('well control and BOP match hand calculations',()=>{
 near(calc('maasp',14,10,8000),(14-10)*0.052*8000);
 assert.throws(()=>calc('maasp',9,10,8000),/margin/);
 near(calc('formation-pressure',300,10,10000),5500);
 near(calc('influx-height',20,8.5,5),20/((8.5**2-5**2)/1029.4),2e-3);
 near(calc('influx-density',10,500,300,436),10-200/(0.052*436));
 assert.throws(()=>calc('influx-density',10,100,300,436),/Casing pressure/);
 assert.throws(()=>calc('influx-density',10,500,300,1),/negative density/);
 near(calc('accumulator',400,1000,1200,3000),200);
 assert.throws(()=>calc('accumulator',400,1300,1200,3000),/order/);
});
test('tubular results agree with published API figures for 9-5/8 in 47 lb/ft N80 and 2-7/8 in 6.5 lb/ft N80',()=>{
 near(calc('plain-end-weight',9.625,0.472),46.18,2e-3);
 assert.ok(Math.abs(calc('body-yield',9.625,8.681,80000)-1086000)<1500);   // API body yield 1,086 klbf
 assert.ok(Math.abs(calc('burst',9.625,0.472,80000)-6870)<10);              // API internal yield 6,870 psi
 assert.ok(Math.abs(calc('yield-collapse',2.875,0.217,80000)-11160)<40);    // API collapse 11,160 psi
 assert.throws(()=>calc('yield-collapse',9.625,0.472,80000),/yield-collapse limit/);
 assert.ok(Math.abs(yieldCollapseLimit(80000)-13.38)<0.01);
 assert.ok(Math.abs(yieldCollapseLimit(110000)-12.44)<0.02);
});
test('running, supply and conversion calculators',()=>{
 near(calc('safety-factor',1086000,650000),1086000/650000);
 near(calc('lot-weight',100,40,47),100*40*47/2204.62);
 assert.throws(()=>calc('lot-weight',10.5,40,47),/whole number/);
 assert.equal(calc('joints-needed',12000,40),300);
 assert.equal(calc('joints-needed',12010,40),301);
 near(calc('closed-end-displacement',9.625,1000),Math.PI/4*9.625**2*1000*12/9702);
 near(calc('torque-convert',10000),13558.179);
 assert.equal(calc('tong-torque',5000,4),20000);
});
test('fishing calculators are consistent with each other and with the 735,294 rule of thumb',()=>{
 const L=calc('free-point',10,30000,5,4.276);
 const W=Math.PI/4*(25-4.276**2)*3.4;                  // lb/ft at 3.4 lb/ft per in2
 near(L,735294*10*W/30000,5e-3);
 near(calc('pipe-stretch',30000,L,5,4.276),10);          // round trip
 assert.equal(calc('max-overpull',560000,0.9,250000),254000);
 assert.ok(calc('max-overpull',560000,0.9,600000)<0);
 assert.throws(()=>calc('max-overpull',560000,1.2,250000),/design factor/i);
 const q=Math.PI/32*(5**4-4.276**4)*0.096167*75000/5;
 near(calc('torsional-yield',5,4.276,75000),q);
 assert.ok(Math.abs(q-41300)<400);                       // API table: 5 in 19.5 lb/ft grade E, 41,300 ft-lbf
});
test('hole opening and inspection calculators',()=>{
 near(calc('hole-volume',17.5,1000),17.5**2/1029.4*1000,2e-3);
 near(calc('enlarged-volume',17.5,12.25,1000),calc('hole-volume',17.5,1000)-calc('hole-volume',12.25,1000));
 assert.throws(()=>calc('enlarged-volume',12,17,1000),/smaller/);
 near(calc('washout',12.25,14),((14/12.25)**2-1)*100);
 near(calc('remaining-wall',0.362,0.31),0.31/0.362*100);
 near(calc('worn-yield',5,0.31,105000),Math.PI*0.31*(5-0.31)*105000);
 assert.throws(()=>calc('worn-yield',5,2.6,105000),/less than half/);
});
test('bad input never produces a number',()=>{
 for(const c of serviceCalcs){
  const base=c.fields.map(f=>f[1]);
  for(const bad of [NaN,-1,Infinity]){
   const v=[...base];v[0]=bad;
   assert.throws(()=>runService(idx(c.id),v),undefined,c.id+' '+bad);
  }
 }
});
test('page, search and offline cache include the calculators, and no company name appears in the project',()=>{
 const h=read('calculators.html');
 for(const s of ['id="service-calcs"','id="svc-grid"','id="svc-filter"','./service-calcs-ui.mjs','href="#service-calcs"'])assert.ok(h.includes(s),s);
 const find=JSON.parse(read('find.json'));
 for(const c of serviceCalcs)assert.ok(find.some(r=>r[1]==='./calculators.html#fc-'+c.id),'search entry '+c.id);
 const sw=read('sw.js');for(const f of ['service-calcs.mjs','service-calcs-ui.mjs'])assert.ok(sw.includes("'"+f+"'"),f);
 assert.doesNotMatch(read('service-calcs-ui.mjs'),/innerHTML|insertAdjacentHTML|document\.write/);
 const name=new RegExp('\\b'+'o'+'gi\\b|'+'o'+'gi-'+'fze','i');
 const walk=d=>readdirSync(d).flatMap(f=>{const p=d+f;return statSync(p).isDirectory()?(f==='node_modules'||f==='.git'?[]:walk(p+'/')):[p]});
 for(const root of ['../docs/','../tests/','../tools/']){
  for(const p of walk(new URL(root,import.meta.url).pathname)){
   if(!/\.(html|mjs|js|json|css|md|py|txt|webmanifest)$/.test(p))continue;
   assert.doesNotMatch(readFileSync(p,'utf8'),name,p);
  }
 }
});

test('every calculator explains each step with the entered numbers and ends on the answer',()=>{
 for(const [i,c] of serviceCalcs.entries()){
  const values=c.fields.map(f=>f[1]);
  const {result,steps}=runService(i,values);
  assert.ok(steps.length>=2,c.id);
  for(const r of steps){assert.equal(r.length,2,c.id);assert.ok(r[0].length>8&&r[1].length>3,c.id);assert.doesNotMatch(r.join(' '),/NaN|undefined|Infinity/,c.id)}
  assert.match(steps.at(-1)[0],/^Answer/,c.id);
  const shown=new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(result);
  const last=steps.at(-1)[1].replace(/,/g,'');
  assert.ok(last.includes(shown.replace(/,/g,''))||Math.abs(parseFloat(last)-result)<=Math.max(0.5,Math.abs(result)*0.005),c.id+' last step '+last+' vs '+result);
  // a changed input changes the working
  const v2=[...values];v2[0]=values[0]*1.1;
  try{const b=runService(i,v2);assert.notDeepEqual(b.steps,steps,c.id+' steps ignore the first input')}catch(e){if(!(e instanceof Error&&!/assert/i.test(e.name)))throw e}
 }
});
test('page offers a PDF button that uses the shared report module',()=>{
 const ui=read('service-calcs-ui.mjs');
 for(const s of ["import('./report.mjs')",'downloadReport','Step by step','Save steps as PDF','details'])assert.ok(ui.includes(s),s);
 assert.ok(read('calculators.html').includes('.svc-pdf'));
});
