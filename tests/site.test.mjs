import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {pages,synced,sync,top} from '../tools/site.mjs';
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
test('every page shares generated chrome (run node tools/sync-site.mjs if this fails)',()=>{
 const r=spawnSync(process.execPath,['tools/sync-site.mjs','--check'],{cwd:new URL('..',import.meta.url),encoding:'utf8'});
 assert.equal(r.status,0,r.stderr);
});
test('page registry covers every html page and each page marks itself current exactly once',()=>{
 const files=readdirSync(new URL('../docs/',import.meta.url)).filter(f=>f.endsWith('.html')).sort();
 assert.deepEqual(pages.filter(p=>p.file).map(p=>p.file).sort(),files);
 for(const p of pages.filter(x=>x.file)){const s=read(p.file);assert.equal((s.match(/aria-current="page"/g)||[]).length,1,p.file);
  assert.ok(s.includes('<title>'+p.title.replace(/&/g,'&amp;')+'</title>'),p.file+' title');if(!p.custom)assert.equal((s.match(/workspace\.css/g)||[]).length,1,p.file+' css');}
});
test('titles and descriptions are unique and sized for search results',()=>{
 const t=new Set(),d=new Set();for(const p of pages.filter(x=>x.file)){assert.ok(!t.has(p.title)&&!d.has(p.description),p.file);t.add(p.title);d.add(p.description);
  assert.ok(p.title.length<=70,p.file+' title length');assert.ok(p.description.length>=60&&p.description.length<=200,p.file+' description length');}
});
test('sync fails loudly when markers are missing and nav lists every page',()=>{
 assert.throws(()=>sync('<html></html>',synced[0]),/missing/);
 const nav=top(synced[0]);for(const p of pages)assert.ok(nav.includes('href="'+p.href+'"'),p.href);
});
test('homepage is owner-designed and excluded from generated chrome',()=>{
 assert.ok(pages.find(p=>p.file==='index.html').custom);assert.ok(!synced.some(p=>p.file==='index.html'));
});
