import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clean,matches} from '../docs/news.mjs';
import {newsPanel} from '../tools/news-panel.mjs';
const checked='2026-12-18T12:00:00Z',now=Date.parse(checked);
const item={title:'Abu Dhabi offshore drilling contract',url:'https://www.oedigital.com/story/1',published:checked,source:'Offshore Engineer'};
test('news index rejects off-domain links, duplicates, stale and future dates',()=>{
 const older={...item,url:'https://www.oedigital.com/story/2',published:'2026-12-17T11:00:00Z'};
 const items=[older,item,item,{...item,url:'javascript:alert(1)'},{...item,url:'https://www.oedigital.com.fake.com/1'},{...item,url:'https://oedigital.com/3',published:'2026-12-21T00:00:00Z'},{...item,url:'https://oedigital.com/4',published:'2024-01-01T00:00:00Z'}];
 assert.deepEqual(clean({checked,items},now).rows,[item,older]);
 assert.throws(()=>clean({checked,items:[]},now));
});
test('news topic and publisher filters work together',()=>{
 assert.ok(matches(item,'Middle East','Offshore Engineer'));
 assert.ok(matches(item,'Drilling & offshore',''));
 assert.ok(!matches(item,'Gas & LNG',''));
 assert.ok(!matches(item,'Middle East','LNG Prime'));
});
test('home and lab include the same working news panel',()=>{
 for(const file of ['index','forecast']){
 const html=readFileSync(new URL('../docs/'+file+'.html',import.meta.url),'utf8');
 assert.ok(html.includes(newsPanel));assert.ok(html.includes('./news.css'));
 assert.equal(html.split('id="industry-news"').length,2);
 }
});
