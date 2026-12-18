import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resources,syncLibrary} from '../tools/sync-library.mjs';
const read=n=>readFileSync(new URL('../docs/'+n, import.meta.url),'utf8');
test('reference catalogue has unique stable ids and official HTTPS links',()=>{
 const ids=new Set(),urls=new Set();
 assert.ok(resources.length>=65);
 assert.ok(new Set(resources.map(r=>r.category)).size>=13);
 for(const r of resources){
  for(const key of ['id','category','type','access','title','publisher','url','description'])assert.ok(typeof r[key]==='string'&&r[key].trim(),key);
  assert.match(r.id,/^ref-\d{3,}$/);
  assert.ok(!ids.has(r.id)&&!urls.has(r.url),r.title);ids.add(r.id);urls.add(r.url);
  const url=new URL(r.url);assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'');
  assert.ok(!/telegram|t\.me|drive\.google|dropbox/i.test(url.hostname),r.url);
 }
});
test('generated library content agrees with the catalogue and navigation',()=>{
 const page=read('references.html');
 assert.equal(syncLibrary(page),page);
 assert.equal((page.match(/class="reference-card"/g)||[]).length,resources.length);
 for(const id of ['ref-search','ref-category','ref-type','ref-access','ref-saved','ref-clear','ref-count'])assert.ok(page.includes('id="'+id+'"'),id);
 assert.ok(page.includes('not a redistribution licence'));
 assert.ok(read('index.html').includes('./references.html'));
 const result=spawnSync(process.execPath,['--check',new URL('../docs/references.mjs',import.meta.url).pathname],{encoding:'utf8'});assert.equal(result.status,0,result.stderr);
});
