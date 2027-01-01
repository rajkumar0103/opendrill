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
 const files=readdirSync(new URL('../docs/',import.meta.url)).filter(f=>f.endsWith('.html')&&f!=='404.html').sort();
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
test('custom home retains its design with generated navigation',()=>{
 assert.ok(pages.find(p=>p.file==='index.html').custom);assert.ok(synced.some(p=>p.file==='index.html'));
});
test('generated pages carry canonical, social and theme metadata',()=>{
 for(const p of synced){const s=read(p.file);
  const url='https://rajkumar0103.github.io/opendrill/'+(p.file==='index.html'?'':p.file);
  assert.ok(s.includes('<link rel="canonical" href="'+url+'">'),p.file+' canonical');
  for(const k of ['og:title','og:description','og:url','og:image','twitter:card','theme-color'])assert.ok(s.includes(k),p.file+' '+k);
  assert.ok(s.includes('aria-label="Main navigation"'),p.file+' navigation label');}
});
test('sitemap, robots, 404 and social image exist and agree with the registry',()=>{
 const sm=read('sitemap.xml');for(const p of pages.filter(x=>x.file))assert.ok(sm.includes('<loc>https://rajkumar0103.github.io/opendrill/'+(p.file==='index.html'?'':p.file)+'</loc>'),p.file);
 assert.ok(!sm.includes('404.html'));assert.match(read('robots.txt'),/Sitemap: https:\/\/rajkumar0103\.github\.io\/opendrill\/sitemap\.xml/);
 assert.match(read('404.html'),/noindex/);
 const png=readFileSync(new URL('../docs/og-image.png',import.meta.url));
 assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);assert.ok(png.length<400000,'og image size');
});
test('3D pages use locally pinned dependencies',()=>{
 for(const f of ['rig3d.html','wellbore3d.html'])assert.ok(read(f).includes('./vendor/RoomEnvironment.mjs'),f);
});

test('homepage uses its own 1200x630 social card under 400 KB; other pages keep the shared one',()=>{
 const jpg=readFileSync(new URL('../docs/og-home.jpg',import.meta.url));
 assert.ok(jpg.length<400*1024,'size');
 let i=2,w=0,h=0;while(i<jpg.length){if(jpg[i]!==0xff){i++;continue}const m=jpg[i+1];if(m>=0xc0&&m<=0xc3){h=jpg.readUInt16BE(i+5);w=jpg.readUInt16BE(i+7);break}i+=2+jpg.readUInt16BE(i+2)}
 assert.deepEqual([w,h],[1200,630]);
 assert.match(readFileSync(new URL('../docs/index.html',import.meta.url),'utf8'),/og:image" content="https:\/\/rajkumar0103\.github\.io\/opendrill\/og-home\.jpg"/);
 assert.match(readFileSync(new URL('../docs/calculators.html',import.meta.url),'utf8'),/og-image\.png/);
});

test('every page uses the same destinations and no overflow menu',()=>{
 for(const p of pages){
  const html=read(p.file);
  assert.ok(html.includes('aria-label="Site map"'),p.file);
  assert.ok(!html.includes('<summary>More</summary>'));
  for(const group of ['Academy','Engineering tools','Simulation lab','Career centre','Library','About']){
   assert.ok(html.includes('<summary>'+group+'</summary>'),p.file+' '+group);
  }
  for(const other of pages)assert.ok(html.includes('href="'+other.href+'"'),p.file+' '+other.href);
 }
});

test('homepage describes the site and creator in visible text and structured metadata',()=>{
 const html=read('index.html');
 const data=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1])['@graph'];
 assert.equal(data.find(x=>x['@type']==='WebSite').alternateName,'OpenDrill Petroleum Engineering');
 assert.equal(data.find(x=>x['@type']==='WebPage').author.name,'Raj Kumar Mandapalli');
 assert.match(html,/OpenDrill Petroleum Engineering · Open-source learning/);
 assert.doesNotMatch(html,/<meta name="robots" content="noindex/);
});
