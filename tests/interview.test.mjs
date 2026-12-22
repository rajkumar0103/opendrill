import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const read = n => readFileSync(new URL('../docs/'+n, import.meta.url), 'utf8');
test('interview bank has six questions per topic and stable unique identifiers', () => {
  const s = read('interview.html');
  const groups = [...s.matchAll(/<section class="qa-group" data-topic="(\d+)">(.*?)<\/section>/gs)];
  assert.equal(groups.length, 16);
  const ids = [];
  for (const [_, topic, body] of groups) {
    const questions = [...body.matchAll(/<details class="qa-item" data-level="([^"]+)" data-id="(\d+)">(.*?)<\/details>/gs)];
    assert.equal(questions.length, 6, 'topic '+topic);
    for (const [_, level, id, question] of questions) {
      assert.ok(['Foundation','Technical','Scenario'].includes(level));
      assert.ok(question.includes('data-reviewed="'+id+'"'));
      assert.match(question, /Model answer<\/strong><p>[^<]+/);
      ids.push(Number(id));
    }
  }
  assert.deepEqual(ids.sort((a,b)=>a-b), Array.from({length:96}, (_,i)=>i+1));
  assert.match(s, /max="96"/);
  assert.match(s, /96 original practice questions/);
  for (const id of ['qa-search','qa-topic','qa-level','qa-status','qa-random','qa-progress','qa-meter','qa-reset','qa-collapse','qa-count']) {
    assert.ok(s.includes('id="'+id+'"'),id);
  }
  assert.ok(read('interview.html').includes('96 original practice questions'));
  assert.ok(read('learn.html').includes('./interview.html'));
  assert.match(s,/Educational use only/);
});
test('interview script parses and preserves practice storage key', () => {
  const r = spawnSync(process.execPath, ['--check', new URL('../docs/interview.mjs',import.meta.url).pathname], {encoding:'utf8'});
  assert.equal(r.status,0,r.stderr);
  assert.ok(read('interview.mjs').includes('opendrill-interview-practice-v1'));
});
