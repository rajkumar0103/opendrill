import {test} from 'node:test';
import assert from 'node:assert/strict';
import {drillStringSteps,wellSteps,holeSteps,labSteps} from '../docs/worksheet-steps.mjs';
import {stepsReport} from '../docs/steps-pdf.mjs';
import {makeReport} from '../docs/report.mjs';
import {labs,defaults,evaluate} from '../docs/visual-lab-model.mjs';
import {analyse,bhaPackages} from '../docs/wob.mjs';

test('drill string steps reach the worksheet totals and print',()=>{
 const r=drillStringSteps({mud:10,sections:[{n:20,len:30,w:100,od:8,id:3,bore:12.25,byLength:true}],off:200000,on:170000});
 const a=Object.fromEntries(r.answers);
 assert.equal(a['Total tally'],'600 ft');
 assert.equal(a['Weight in air'],'60,000 lbf');
 assert.equal(a['Weight on bit (hookload)'],'30,000 lbf');
 const html=makeReport(stepsReport({title:'Tally',inputs:[['Mud','10']],...r,notes:['note']}));
 assert.ok(html.includes('1 − 10 ÷ 65.5'));
});

test('well steps give clearance and drill string depths',()=>{
 const r=wellSteps([{name:'Surface',hole:26,bottom:800,casing:20,top:0,shoe:795}],[100,0,0]);
 assert.ok(r.steps.some(s=>s[1]==='(26 − 20) ÷ 2 = 3 in'));
 assert.ok(r.answers.some(x=>x[0]==='Drill collars'&&x[1]==='700–800 ft'));
});

test('every visual lab has steps that end at its result',()=>{
 for(const lab of labs){
  const v=defaults(lab),r=evaluate(lab,v),steps=labSteps(lab.id,v,r);
  assert.ok(steps.length>=2,lab.id);
  const shown=new Intl.NumberFormat('en-US',{maximumSignificantDigits:7}).format(r.value);
  assert.ok(steps.at(-1)[1].includes(shown),lab.id);
  assert.ok(!steps.some(s=>/NaN|undefined|Infinity/.test(s[1])),lab.id);
 }
});

test('hole section steps use the analysed values',()=>{
 const p=bhaPackages[3],a=analyse({mud:p.mud,sections:p.rows,target:p.target});
 const steps=holeSteps(p.hole,a);
 assert.ok(steps.some(s=>s[0].includes('factored WOB')));
 assert.ok(!steps.some(s=>/NaN|undefined/.test(s[1])));
});
