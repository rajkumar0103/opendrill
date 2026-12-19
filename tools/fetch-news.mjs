// Builds docs/news.json from public oil and gas RSS/Atom feeds.
// Stores headline, link, source and date only (no article text). Run by .github/workflows/news.yml.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

export const FEEDS=[
 {source:'Rigzone',url:'https://www.rigzone.com/news/rss/rigzone_latest.aspx'},
 {source:'Offshore Technology',url:'https://www.offshore-technology.com/feed/'},
 {source:'Oilprice.com',url:'https://oilprice.com/rss/main'}
];
export const LIMITS={maxItems:24,perSource:10,maxAgeDays:10,minItems:4,title:180};

const NAMED={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' ',ndash:'–',mdash:'—',lsquo:'‘',rsquo:'’',ldquo:'“',rdquo:'”',hellip:'…'};
export function decode(s){
 return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(m,e)=>{
  if(e[0]==='#'){const n=e[1].toLowerCase()==='x'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);return n>0&&n<0x110000?String.fromCodePoint(n):''}
  return NAMED[e.toLowerCase()]??m});
}
export function clean(s,max=LIMITS.title){
 s=String(s??'');
 s=s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1');
 s=decode(s).replace(/<[^>]*>/g,' ');
 s=decode(s).replace(/[\u0000-\u001f\u007f]/g,' ').replace(/\s+/g,' ').trim();
 return s.length>max?s.slice(0,max-1).trimEnd()+'…':s;
}
export function safeUrl(u){
 try{
  const url=new URL(clean(u,600));
  if(url.protocol!=='https:'&&url.protocol!=='http:')return null;
  url.protocol='https:';
  url.hash='';
  url.searchParams.delete('rss');
  for(const k of [...url.searchParams.keys()])if(/^utm_/i.test(k))url.searchParams.delete(k);
  return url.href;
 }catch{return null}
}
function tag(block,name){
 const m=block.match(new RegExp('<'+name+'(?:\\s[^>]*)?>([\\s\\S]*?)</'+name+'>','i'));
 return m?m[1]:'';
}
function atomLink(block){
 const links=[...block.matchAll(/<link\b([^>]*)\/?>/gi)].map(m=>m[1]);
 const pick=links.find(a=>/rel=["']alternate["']/i.test(a))||links.find(a=>!/rel=/i.test(a))||links[0];
 const h=pick&&pick.match(/href=["']([^"']+)["']/i);
 return h?h[1]:'';
}
export function parseFeed(xml,source){
 const out=[];
 const blocks=[...xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(m=>m[2]);
 for(const b of blocks){
  const title=clean(tag(b,'title'));
  let link=clean(tag(b,'link'),600)||atomLink(b)||clean(tag(b,'guid'),600);
  link=safeUrl(link);
  const raw=tag(b,'pubDate')||tag(b,'published')||tag(b,'updated')||tag(b,'dc:date');
  const t=Date.parse(clean(raw,80));
  if(!title||!link||!Number.isFinite(t))continue;
  out.push({title,url:link,source,date:new Date(t).toISOString()});
 }
 return out;
}
export function combine(lists,now=Date.now(),L=LIMITS){
 const cutoff=now-L.maxAgeDays*864e5,seen=new Set(),count={},items=[];
 const all=lists.flat().filter(i=>{const t=Date.parse(i.date);return t>=cutoff&&t<=now+36e5}).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date));
 for(const i of all){
  const key=i.url.toLowerCase()+'|'+i.title.toLowerCase().replace(/[^a-z0-9]+/g,'');
  const k2=i.title.toLowerCase().replace(/[^a-z0-9]+/g,'');
  if(seen.has(key)||seen.has(k2))continue;
  if((count[i.source]||0)>=L.perSource)continue;
  seen.add(key);seen.add(k2);count[i.source]=(count[i.source]||0)+1;items.push(i);
  if(items.length>=L.maxItems)break;
 }
 return items;
}
export async function fetchFeed(feed,fetchImpl=fetch){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),15000);
 try{
  const r=await fetchImpl(feed.url,{signal:ctl.signal,redirect:'follow',headers:{'user-agent':'OpenDrillNewsBot/1.0 (+https://rajkumar0103.github.io/opendrill/)',accept:'application/rss+xml, application/atom+xml, application/xml, text/xml, */*'}});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const xml=(await r.text()).slice(0,2_000_000);
  return parseFeed(xml,feed.source);
 }finally{clearTimeout(timer)}
}
export async function build({feeds=FEEDS,now=Date.now(),fetchImpl=fetch,log=()=>{}}={}){
 const lists=[],sources=[];
 for(const f of feeds){
  try{const items=await fetchFeed(f,fetchImpl);lists.push(items);sources.push({name:f.source,ok:true,count:items.length});log(`${f.source}: ${items.length} items`)}
  catch(e){sources.push({name:f.source,ok:false});log(`${f.source}: failed (${e.message})`)}
 }
 const items=combine(lists,now);
 return {updated:new Date(now).toISOString(),sources:sources.map(s=>s.name),items,health:sources};
}
export async function main(argv=process.argv.slice(2),env=process.env){
 const out=new URL('../docs/news.json',import.meta.url);
 const feeds=env.NEWS_FEEDS?JSON.parse(env.NEWS_FEEDS):FEEDS;
 const data=await build({feeds,log:m=>console.log(m)});
 if(data.items.length<LIMITS.minItems){
  console.error(`Only ${data.items.length} items; keeping the existing news.json.`);
  return 1;
 }
 const {health,...pub}=data;
 const next=JSON.stringify(pub,null,1)+'\n';
 const path=fileURLToPath(out);
 if(existsSync(path)){
  const prev=JSON.parse(readFileSync(path,'utf8'));
  if(JSON.stringify(prev.items)===JSON.stringify(pub.items)){console.log('No new headlines.');return 0}
 }
 writeFileSync(path,next);
 console.log(`Wrote ${pub.items.length} headlines.`);
 return 0;
}
if(process.argv[1]===fileURLToPath(import.meta.url))process.exit(await main());
