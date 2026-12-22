import {test} from 'node:test';
import assert from 'node:assert/strict';
import {summarizeBha} from '../docs/bha.mjs';
const row={name:'Collar',length:30,od:6.5,id:2.5};
test('summary',()=>assert.deepEqual(summarizeBha([{name:'Bit',length:1,od:8,id:null},row]),{totalLength:31,maxOD:8,minID:2.5,unknown:1,count:2}));
test('unknown ID',()=>assert.equal(summarizeBha([{...row,id:null}]).minID,null));
test('minimum entered ID',()=>assert.equal(summarizeBha([row,{...row,id:2}]).minID,2));
test('empty list',()=>assert.throws(()=>summarizeBha([])));
test('invalid dimensions',()=>{for(const patch of [{length:0},{od:0},{id:6.5},{id:0},{length:NaN}])assert.throws(()=>summarizeBha([{...row,...patch}]));});
test('invalid name',()=>assert.throws(()=>summarizeBha([{...row,name:' '} ])));
test('example strings are valid and pass the basic checks',async()=>{
 const {presets,build,advice}=await import('../docs/bha-tools.mjs');
 for(const p of presets){const r=build(p);assert.ok(summarizeBha(r).totalLength>0);assert.match(advice(r)[0],/basic items/,p.name);}
 assert.match(advice([{name:'Drill collar',length:1,od:6,id:2}])[0],/bit should be/);
});
test('well view draws casings and every component for each hole section',async()=>{
 const {sections,presets,build,advice}=await import('../docs/bha-tools.mjs');
 const {wellView}=await import('../docs/well-view.mjs');
 for(const [hole,s] of Object.entries(sections))for(const p of presets){
  const rows=build(p,hole),svg=wellView(rows,hole,0);
  assert.equal((svg.match(/data-i=/g)||[]).length,rows.length);
  for(const c of s.casings)assert.ok(svg.includes(c.replace(' liner','')+' in '),hole+' '+c);
  assert.ok(!/NaN|undefined/.test(svg),hole+' '+p.name);
  assert.match(advice(rows,hole)[0],/basic items/);
 }
});
