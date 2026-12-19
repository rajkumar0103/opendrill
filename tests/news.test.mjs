import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {mkdtempSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {parseFeed,combine,safeUrl,clean,build} from '../tools/fetch-news.mjs';

const NOW=Date.parse('2026-12-18T16:00:00Z');
const rss=`<?xml version="1.0"?><rss version="2.0"><channel><title>x</title>
<item><title><![CDATA[Maurel &amp; Prom seals <b>$1.3B</b> deal]]></title><link>http://example.com/a?rss=true&amp;utm_source=x</link><pubDate>Fri, 18 Dec 2026 15:53:26 GMT</pubDate><description>body text not kept</description></item>
<item><title>Crude stocks drop &#039;sharply&#039;</title><link>https://example.com/b</link><pubDate>Fri, 18 Dec 2026 15:17:48 GMT</pubDate></item>
<item><title>Bad link</title><link>javascript:alert(1)</link><pubDate>Fri, 18 Dec 2026 15:00:00 GMT</pubDate></item>
<item><title>No date</title><link>https://example.com/c</link></item>
</channel></rss>`;
const atom=`<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Atom story</title><link rel="alternate" href="https://example.org/atom"/><updated>2026-12-17T10:00:00Z</updated></entry></feed>`;

test('parses RSS, strips markup and tracking, drops unsafe or undated items',()=>{
 const items=parseFeed(rss,'Test');
 assert.equal(items.length,2);
 assert.equal(items[0].title,'Maurel & Prom seals $1.3B deal');
 assert.equal(items[0].url,'https://example.com/a');
 assert.equal(items[1].title,"Crude stocks drop 'sharply'");
 assert.ok(items.every(i=>!('description' in i)));
});
test('parses Atom',()=>{
 const [i]=parseFeed(atom,'A');
 assert.deepEqual([i.title,i.url,i.date],['Atom story','https://example.org/atom','2026-12-17T10:00:00.000Z']);
});
test('safeUrl accepts only http(s)',()=>{
 assert.equal(safeUrl('javascript:alert(1)'),null);
 assert.equal(safeUrl('data:text/html,hi'),null);
 assert.equal(safeUrl('not a url'),null);
 assert.equal(safeUrl('http://a.com/x#frag'),'https://a.com/x');
});
test('clean decodes entities once and truncates',()=>{
 assert.equal(clean('&lt;script&gt;x&lt;/script&gt;ok'),'x ok');
 assert.ok(clean('a'.repeat(500)).length<=180);
});
test('combine dedupes, drops old and future items, caps per source, sorts newest first',()=>{
 const mk=(t,u,d,s='S')=>({title:t,url:u,date:d,source:s});
 const out=combine([[mk('One','https://a/1','2026-12-18T10:00:00Z'),mk('One','https://b/1','2026-12-18T11:00:00Z','T'),mk('Old','https://a/o','2026-11-01T00:00:00Z'),mk('Future','https://a/f','2027-01-01T00:00:00Z'),mk('Two','https://a/2','2026-12-18T12:00:00Z')]],NOW);
 assert.deepEqual(out.map(i=>i.title),['Two','One']);
 const many=Array.from({length:20},(_,n)=>mk('T'+n,'https://a/'+n,'2026-12-18T0'+(n%10)+':00:00Z'));
 assert.equal(combine([many],NOW).length,10);
});
test('end to end against local feed servers, tolerating a dead feed',async()=>{
 const srv=createServer((q,r)=>{
  if(q.url==='/ok'){r.setHeader('content-type','application/rss+xml');r.end(rss)}
  else if(q.url==='/atom'){r.end(atom)}
  else{r.statusCode=500;r.end('no')}
 });
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+srv.address().port;
 try{
  const d=await build({feeds:[{source:'A',url:base+'/ok'},{source:'B',url:base+'/atom'},{source:'C',url:base+'/dead'}],now:NOW});
  assert.equal(d.items.length,3);
  assert.equal(d.health.find(h=>h.name==='C').ok,false);
  assert.ok(d.items.every(i=>/^https:\/\//.test(i.url)));
 }finally{srv.close()}
});
test('workflow is scheduled, least-privilege and does not commit when unchanged',()=>{
 const y=readFileSync(new URL('../.github/workflows/news.yml',import.meta.url),'utf8');
 assert.match(y,/cron:/);assert.match(y,/workflow_dispatch/);
 assert.match(y,/contents: write/);assert.doesNotMatch(y,/pull-requests|id-token/);
 assert.match(y,/git diff --quiet/);
});
