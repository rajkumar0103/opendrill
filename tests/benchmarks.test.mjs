import {test} from 'node:test';
import assert from 'node:assert/strict';
import {benchmarks} from '../docs/benchmarks.mjs';
test('22 additional hand-solvable examples agree within one part per million',()=>{
 const rows=benchmarks();
 assert.equal(new Set(rows.map(r=>r.calc.name)).size,22);
 for(const r of rows)assert.ok(r.pass,r.calc.name+' '+r.actual+' vs '+r.expected);
});
