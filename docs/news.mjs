const urls=[
 'https://raw.githubusercontent.com/rajkumar0103/opendrill/opendrill-news/headlines.json',
 'https://api.github.com/repos/rajkumar0103/opendrill/contents/headlines.json?ref=opendrill-news'
];
const hosts=new Map([['OilPrice.com','oilprice.com'],['Offshore Engineer','oedigital.com'],['Offshore Energy','offshore-energy.biz'],['U.S. EIA','eia.gov'],['LNG Prime','lngprime.com']]);
export const topics={
 'Oil & markets':/\b(oil|crude|opec\w*|brent|wti|refin\w*|diesel|gasoline|prices?|market\w*|petroleum)\b/i,
 'Gas & LNG':/\b(gas|lng|lpg|flng|methane|liquef\w*|regas\w*|pipeline\w*)\b/i,
 'Drilling & offshore':/\b(offshore|subsea|rigs?|drill\w*|fpso\w*|well\w*|explor\w*|discover\w*|production|oilfield\w*|platform\w*|deepwater)\b/i,
 'Middle East':/\b(middle east|gcc|saudi\w*|aramco|emirati\w*|adnoc|dubai|abu dhabi|uae|oman\w*|qatar\w*|iran\w*|iraq\w*|kuwait\w*|hormuz|bahrain\w*|yemen\w*|israel\w*|levant|persian gulf|arabian gulf)\b/i
};
export function clean(data,now=Date.now()){
 const checked=Date.parse(data?.checked);
 if(!Number.isFinite(checked)||checked>now+300000||!Array.isArray(data.items))throw Error('Invalid feed');
 const seen=new Set();
 const rows=data.items.filter(row=>{
  try{
   const url=new URL(row.url),date=Date.parse(row.published);
   if(url.protocol!=='https:'||url.username||url.password||url.port||url.hostname.replace(/^www\./,'')!==hosts.get(row.source)||typeof row.title!=='string'||!row.title.trim()||seen.has(row.url)||!(date<=now&&date>=now-30*86400000))return false;
   seen.add(row.url);return true;
  }catch{return false}
 }).sort((a,b)=>Date.parse(b.published)-Date.parse(a.published));
 if(!rows.length)throw Error('Empty feed');
 return {checked,rows};
}
export function matches(row,topic,source){
 return (!source||row.source===source)&&(!topic||topics[topic]?.test(row.title)||(topic==='Gas & LNG'&&row.source==='LNG Prime')||(topic==='Drilling & offshore'&&row.source==='Offshore Engineer'));
}
async function getNews(){
 for(const [i,url] of urls.entries()){
  try{
   const res=await fetch(url,{signal:AbortSignal.timeout(10000),cache:'no-store',referrerPolicy:'no-referrer',headers:i?{Accept:'application/vnd.github.raw+json'}:{}});
   if(res.ok)return await res.json();
  }catch{}
 }
 throw Error('Offline');
}
function start(root){
 const find=s=>root.querySelector(s),topic=find('[name="news-topic"]'),source=find('[name="news-source"]'),list=find('ul'),status=find('[role="status"]'),more=find('[data-more]'),refresh=find('[data-refresh]'),count=find('[data-count]');
 const date=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZoneName:'short'});
 const cache='opendrill:headlines:1';
 let limit=3,feed,lastTry=0;
 for(const key of Object.keys(topics))topic.add(new Option(key,key));
 function render(){
  if(!feed)return;
  const visible=feed.rows.filter(row=>matches(row,topic.value,source.value));
  list.replaceChildren();
  for(const row of visible.slice(0,limit)){
   const card=document.createElement('li'),link=document.createElement('a'),pub=document.createElement('span'),title=document.createElement('strong'),time=document.createElement('time');
   link.href=row.url;link.target='_blank';link.rel='noopener noreferrer';
   pub.textContent=row.source+' ↗';title.textContent=row.title;
   time.dateTime=row.published;time.textContent=date.format(Date.parse(row.published));
   link.append(pub,title,time);card.append(link);list.append(card);
  }
  count.textContent=visible.length?Math.min(limit,visible.length)+' of '+visible.length+' articles · Newest first':'No articles match. Try a different topic or publisher.';
  more.hidden=visible.length<=3;
  more.textContent=limit<visible.length?'Show more articles':'Show fewer articles';
 }
 function show(data,cached=false){
  const next=clean(data);
  if(!feed||next.checked>=feed.checked)feed=next;
  const old=Date.now()-feed.checked>2*3600000;
  status.textContent=(cached?'Saved headlines · ':old?'Update delayed · ':'')+'Feeds checked '+date.format(feed.checked);
  root.classList.toggle('delayed',old||cached);
  const picked=source.value;
  source.replaceChildren(new Option('All publishers',''));
  for(const name of [...new Set(feed.rows.map(r=>r.source))].sort())source.add(new Option(name,name));
  if([...source.options].some(o=>o.value===picked))source.value=picked;
  topic.disabled=source.disabled=false;render();
 }
 async function refreshNews(){
  if(refresh.disabled)return;
  lastTry=Date.now();refresh.disabled=true;refresh.textContent='Checking…';
  try{
   const data=await getNews();show(data);
   if(Date.parse(data.checked)===feed.checked)try{localStorage.setItem(cache,JSON.stringify(data))}catch{}
  }catch{
   root.classList.add('delayed');
   status.textContent=feed?'Refresh unavailable · Saved headlines from '+date.format(feed.checked):'Feed unavailable. Open a publisher below or retry.';
  }finally{refresh.disabled=false;refresh.textContent='Refresh'}
 }
 topic.onchange=source.onchange=()=>{limit=3;render()};
 more.onclick=()=>{if(!feed)return;const total=feed.rows.filter(row=>matches(row,topic.value,source.value)).length;
 if(limit>=total){limit=3;root.scrollIntoView({block:'start'})}else limit+=6;render()};
 refresh.onclick=refreshNews;
 try{show(JSON.parse(localStorage.getItem(cache)),true)}catch{}
 refreshNews();
 function tick(){if(!document.hidden&&Date.now()-lastTry>=300000)refreshNews()}
 setInterval(tick,60000);document.addEventListener('visibilitychange',tick);
 window.addEventListener('online',refreshNews);
}
if(typeof document!=='undefined'){const root=document.querySelector('#industry-news');if(root)start(root)}
