// Renders docs/news.json (refreshed every few hours by .github/workflows/news.yml).
// All text goes in through textContent and links must be http(s): nothing from a feed is parsed as HTML.
const root=document.getElementById('news');
const list=document.getElementById('news-list');
const stamp=document.getElementById('news-updated');
const status=document.getElementById('news-status');

export function ago(iso,now=Date.now()){
 const t=Date.parse(iso);
 if(!Number.isFinite(t))return '';
 const m=Math.max(0,Math.round((now-t)/60000));
 if(m<2)return 'just now';
 if(m<60)return m+' min ago';
 const h=Math.round(m/60);
 if(h<24)return h+' h ago';
 const d=Math.round(h/24);
 return d===1?'yesterday':d+' days ago';
}
export function safeHref(u){
 try{const x=new URL(u);return x.protocol==='https:'||x.protocol==='http:'?x.href:null}catch{return null}
}
export function render(data,host,now=Date.now()){
 host.replaceChildren();
 const items=Array.isArray(data&&data.items)?data.items.slice(0,12):[];
 for(const it of items){
  const href=safeHref(it.url);
  if(!href||!it.title)continue;
  const li=document.createElement('li'),meta=document.createElement('p'),src=document.createElement('span'),time=document.createElement('time'),a=document.createElement('a');
  meta.className='news-meta';
  src.textContent=String(it.source||'');
  time.textContent=ago(it.date,now);
  time.dateTime=String(it.date||'');
  meta.append(src,time);
  a.href=href;a.target='_blank';a.rel='noopener noreferrer';
  a.textContent=String(it.title);
  li.append(meta,a);
  host.append(li);
 }
 return host.children.length;
}
async function load(){
 try{
  const r=await fetch('./news.json',{cache:'no-cache'});
  if(!r.ok)throw new Error('HTTP '+r.status);
  const data=await r.json();
  const n=render(data,list);
  if(!n)throw new Error('empty');
  stamp.textContent='Updated '+ago(data.updated)+' · refreshed every few hours';
  stamp.dateTime=String(data.updated);
  status.hidden=true;
  root.dataset.state='ready';
 }catch{
  root.dataset.state='error';
  status.hidden=false;
  status.textContent='Headlines are not available right now. Open the sources below for the latest.';
 }
}
if(root&&list)load();
