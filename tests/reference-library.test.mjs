import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {resources,syncLibrary} from '../tools/sync-library.mjs';
const read=n=>readFileSync(new URL('../docs/'+n, import.meta.url),'utf8');
test('reference catalogue has unique stable ids and official HTTPS links',()=>{
 const ids=new Set(),urls=new Set();
 assert.ok(resources.length>=100);
 assert.ok(new Set(resources.map(r=>r.category)).size>=15);
 for(const r of resources){
  for(const key of ['id','category','type','access','title','publisher','url','description'])assert.ok(typeof r[key]==='string'&&r[key].trim(),key);
  assert.match(r.id,/^ref-\d{3,}$/);
  assert.ok(!ids.has(r.id)&&!urls.has(r.url),r.title);ids.add(r.id);urls.add(r.url);
  const url=new URL(r.url);assert.equal(url.protocol,'https:');assert.equal(url.username,'');assert.equal(url.password,'');
  assert.ok(!/telegram|t\.me|drive\.google|dropbox|sci-hub|libgen/i.test(url.hostname),r.url);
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

test('public PDF download actions and offshore sections are correctly classified',()=>{
 const page=read('references.html');
 const publicPDFs=resources.filter(r=>r.access==='Public PDF');
 assert.ok(publicPDFs.length>=41);
 assert.equal((page.match(/class="reference-download"/g)||[]).length,publicPDFs.length);
 for(const r of publicPDFs) assert.match(new URL(r.url).pathname,/\.pdf$/i);
 const offshoreBooks=resources.filter(r=>r.category==='Offshore drilling books & manuals');
 const offshorePDFs=resources.filter(r=>r.category==='Offshore drilling technical PDFs');
 assert.ok(offshoreBooks.length>=7&&offshorePDFs.length>=17);
 assert.ok(offshoreBooks.every(r=>r.access==='Publisher listing'));
 assert.ok(offshorePDFs.every(r=>r.access==='Public PDF'));
 assert.ok(page.includes('id="offshore-books"')&&page.includes('id="offshore-pdfs"'));
 assert.ok(page.includes('?pdf=1#ref-count')&&page.includes('?view=offshore-books#offshore-books'));
 assert.ok(read('field.html').includes('?view=offshore-books#offshore-books'));
});
