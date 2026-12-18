import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {models} from '../docs/subsurface.mjs';
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8');
// Baseline, second set of inputs, expected second result, invalid inputs
const cases={
 density:[20,[2.7,2.36,1],20,[2.7,2.8,1]],
 shale:[30,[25,65,125],40,[25,90,25]],
 archie:[50,[.1,40,.2,1,2,2],25,[.1,1,.2,1,2,2]],
 bo:[1.25,[1080,900],1.2,[1200,0]],
 rs:[500,[3600,0,8],450,[400,0,0]],
 stoiip:[1241280,[10,10,.25,.2,1.25],124128,[10,10,25,.2,1.25]],
 giip:[1742400000,[10,10,.25,.2,.004],217800000,[10,10,.25,.2,0]],
 recovery:[25,[10,0,10],100,[11,1,10]],
 horner:[11,[99,1],100,[99,0]],
 drawdown:[500,[3200,2750],450,[200,400]],
 pi:[1.2,[3200,2800,800],2,[3200,3200,800]],
 'water-cut':[30,[10,0],100,[0,0]],
 gor:[600,[480000,600],800,[10,0]]
};
for(const m of models)test(m.title+' • baseline, alternate and invalid inputs',()=>{
 const [base,v,other,bad]=cases[m.id],d=m.fields.map(f=>f[1]);
 for(const [input,want] of [[d,base],[v,other]]){
  const {value,steps}=m.run(input);
  assert.ok(Math.abs(value-want)<1e-10*Math.max(1,want));
  assert.ok(steps.length&&steps.every(([desc,expr,n])=>desc&&expr&&Number.isFinite(n)));
 }
 assert.throws(()=>m.run(bad),RangeError);
 for(const x of [NaN,-1,Infinity])assert.throws(()=>m.run([x,...d.slice(1)]),RangeError);
});
test('Every exercise and question is searchable and available as static text',()=>{
 const page=read('subsurface.html'),search=JSON.parse(read('find.json')).filter(row=>row[1].startsWith('./subsurface.html#'));
 assert.equal(models.length,13);
 assert.equal(search.length,117);
 assert.equal(new Set(search.map(row=>row[0])).size,117);
 assert.equal(new Set(search.map(row=>row[1])).size,117);
 for(const [,url] of search)assert.ok(page.includes('id="'+url.split('#')[1]+'"'));
 assert.equal(page.match(/data-done="/g).length,52);
 for(const m of models)assert.ok(page.includes('id="practice-'+m.id+'"'));
 for(const file of ['subsurface.html','subsurface.mjs','rounds.mjs','subsurface.css'])assert.ok(read('sw.js').includes("'"+file+"'"));
});
