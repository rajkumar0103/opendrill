import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('../docs/'+name,import.meta.url),'utf8');

test('diagram and all six section examples live in the standalone guide, not in Calculators',()=>{
  const guide=read('well-packages.html'), calc=read('calculators.html');
  for(const id of ['well-builder','section-tool-packages','fishing-package','size-reference']){
    assert.ok(guide.includes('id="'+id+'"'),id);
    assert.ok(!calc.includes('id="'+id+'"'),id);
  }
  assert.equal((guide.match(/<summary>[^<]+-in hole \/ [^<]+<\/summary>/g)||[]).length,6);
  for(const id of ['drill-string-worksheet','hookload-wob','wob-package']){
    assert.ok(calc.includes('id="'+id+'"'),id);
  }
  assert.match(calc,/\.\/well-packages\.html/);
  assert.match(guide,/\.\/packages\.html/);
  assert.match(guide,/\.\/calculators\.html#wob-package/);
  assert.match(read('sw.js'),/'well-packages\.html'/);
});
