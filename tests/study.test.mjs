import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calculators} from '../docs/calculators.mjs';
import {guide,explanation} from '../docs/guide.mjs';
import {unitAwareReport,displayCalculator,calculateDisplayed} from '../docs/units.mjs';
import {expected} from '../docs/checks.mjs';
import {evaluateCase} from '../docs/field-case.mjs';
const read=file=>readFileSync(new URL('../docs/'+file,import.meta.url),'utf8');
for(const [i,c] of calculators.entries())test('Lesson arithmetic • '+c.name,()=>{
 assert.equal(guide[i].length,7);
 for(const metric of [false,true]){
  const v=displayCalculator(i,metric).fields.map(f=>f[1]);
  const rows=explanation(i,v,metric,unitAwareReport);
  assert.ok(rows.length>=(metric?v.length+2:1));
  assert.doesNotMatch(JSON.stringify(rows),/NaN|undefined|Infinity/);
  assert.ok(Math.abs(calculateDisplayed(i,v,metric).canonicalResult-expected[i])<=1e-6*Math.max(1,expected[i]));
 }
});
test('Sable inputs, sensitivities and limits',()=>{
 const run=(...args)=>evaluateCase(...args).map(x=>Number(x[0].toPrecision(12)));
 assert.deepEqual(run(10,1.25,100,12,2500),[50,800,1241280,11,1.2]);
 assert.deepEqual(run(40,1.25,100,1,2000),[25,800,1861920,121,.6]);
 assert.equal(run(10,1,100,12,2500)[2],1551600);
 assert.throws(()=>run(10,1,100,0,2500));
 assert.throws(()=>run(10,1,100,1,3000));
});
test('Glossary search targets match published terms',()=>{
 const terms=JSON.parse(read('find.json')).filter(r=>r[2]==='Glossary');
 const html=read('glossary.html');
 assert.equal(terms.length,72);
 assert.equal(new Set(terms.map(t=>t[1])).size,72);
 for(const [,link] of terms)assert.ok(html.includes('id="'+link.split('#')[1]+'"'));
});
