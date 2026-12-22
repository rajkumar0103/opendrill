import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scenarios,values} from '../docs/scenarios.mjs';
test('every scenario is complete and unique',()=>{
 assert.equal(new Set(scenarios.map(s=>s.id)).size,scenarios.length);
 for(const s of scenarios){assert.ok(s.options[s.answer],s.id);for(const k of ['readings','steps','calc','prevent'])assert.ok(s[k].length,s.id+' '+k);for(const r of s.readings)assert.equal(r.length,3,s.id);}
});
test('scenario arithmetic',()=>{
 const near=(a,b,t)=>assert.ok(Math.abs(a-b)<t,a+' vs '+b);
 near(values.kickKmw,10.855,.001);near(values.swabExpected,7.07,.01);near(values.lossDrop,156,.001);near(values.overbalance,682,.001);
 near(values.nozzle2-values.nozzle3,1680,25);near(values.stickSlip,1.083,.001);near(values.cementHeight,414,1);
});
