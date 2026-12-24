import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {calculators} from '../docs/calculators.mjs';
import {check,expected,published} from '../docs/checks.mjs';
import {reservoirY} from '../docs/field-detail.mjs';
import {layerHeight} from '../docs/field-model-data.mjs';
import {telemetryScenarios} from '../docs/field-telemetry.mjs';
const read=p=>readFileSync(new URL('../docs/'+p,import.meta.url),'utf8');
test('well endpoints stay inside the highlighted reservoir interval',()=>{
 for(let x=-9;x<=9;x+=.1){assert.ok(reservoirY(x)<layerHeight(x,5.6,4));assert.ok(reservoirY(x)>layerHeight(x,5.6,5))}
});
test('22 baseline calculations and transparent labels',()=>{
 assert.equal(expected.length,22);assert.equal(calculators.filter((c,i)=>published(i)).length,2);
 calculators.forEach((c,i)=>{assert.ok(check(i,c.run(...c.fields.map(f=>f[1]))),c.name);assert.ok(read('methodology.html').includes('id="case-'+i+'"'));assert.ok(read('calculators.html').includes('id="example-'+i+'"'))});
});
test('offline assets cover transitive module imports',()=>{
 const cache=read('sw.js');const walk=(file,seen=new Set())=>{if(seen.has(file))return;seen.add(file);assert.ok(cache.includes("'"+file+"'"),file);for(const [,child] of read(file).matchAll(/from\s+['"]\.\/([^'"]+)['"]/g))walk(child,seen)};
 walk('calculator-workspace.mjs');walk('visual-lab.mjs');
});
test('search covers academy, directory and all calculator names',()=>{
 const items=JSON.parse(read('find.json'));for(const [prefix,n] of [['./learn.html#chapter-',31],['./references.html#ref-',100],['./calculators.html#calc-',22]])assert.equal(items.filter(([,url])=>url.startsWith(prefix)).length,n);
 assert.equal(telemetryScenarios.drilling.series.length,5);
});
test('field page has field controls, no legacy topbar or placeholder cards',()=>{
 const s=read('field.html');for(const word of ['Release candidate 4','Educational prototype','app-topbar','Not yet implemented','AI-assisted'])assert.ok(!s.includes(word),word);
 assert.ok(s.includes('id="field-tour"'));assert.ok(read('field-experience.mjs').includes('world?.dive'));assert.ok(read('field-world.mjs').includes('InstancedMesh'));
});
