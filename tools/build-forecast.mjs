import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {lessons,solve,n} from '../docs/forecast-models.mjs';
import {newsPanel} from './news-panel.mjs';
import {plot} from '../docs/forecast-plot.mjs';
import {pages,sync} from './site.mjs';
const bank=Object.fromEntries(read('content/forecast.txt','utf8').trim().split(/^# /m).filter(Boolean).map(s=>{const [key,...lines]=s.trim().split('\n');return [key,lines.map(l=>l.split('|'))]}));
const idx=JSON.parse(read('docs/find.json','utf8')).filter(row=>!row[1].startsWith('./forecast.html'));
const path='./forecast.html#';
const label=['01','02','03','04'];
function build(m,i){
 const r=solve(m,m.fields.map(f=>f[1]));
 idx.push([m.name+' • '+m.title,path+m.id,'Reservoir lab']);
 const fields=m.fields.map(([name,d,min,max,step],j)=>`<label>${name} <strong>${d}</strong><input aria-label="${name}" type="range" value="${d}" min="${min}" max="${max}" step="${step}"></label>`).join('');
 const cards=bank[m.id].map(([q,a,f,b],k)=>{
 const key=m.id+'-'+(k+1);
 idx.push([q,path+'ask-'+key,m.name+' interview'],[f,path+'follow-'+key,m.name+' follow-up']);
 return `<details id="ask-${key}" class="fc-question"><summary><small>${k<4?'Foundation':k<8?'Calculation':'Case'} · ${k+1}</small> ${q}</summary><p>${a}</p><details id="follow-${key}"><summary>Follow-up · ${f}</summary><p>${b}</p></details><label><input type="checkbox" data-pair="${key}"> Practised this pair</label></details>`;
 }).join('');
 return `<article id="${m.id}"><div class="fc-text"><small>${label[i]} / 04 · ${m.name}</small><h2>${m.title}</h2><p>${m.story}</p><p>${m.theory}</p></div>
 <div class="fc-panel"><div class="fc-controls" hidden><h3>Change the assumptions</h3>${fields}<button type="button">Restore example</button></div>
 <div class="fc-view"><small>${r.caption}</small><output aria-live="polite">${n(r.value)} ${r.unit}</output><div class="fc-sub">${r.secondary}</div><figure>${plot(r)}</figure><ol>${r.steps.map(s=>'<li>'+s+'</li>').join('')}</ol></div></div>
 <div class="fc-text"><h3>Worked example · starting values</h3><p>${m.example}</p><p class="fc-try"><b>Try it.</b> ${m.tryIt}</p><h3>Where the model can mislead</h3><p>${m.caution}</p><h3>60-second recap</h3><p>${m.recap}</p><p>${m.refs.map(([name,url])=>'<a href="'+url+'">'+name+' ↗</a>').join(' · ')}</p></div>
 <section id="round-${m.id}"><h2>Interview practice</h2><p>Answer aloud, then reveal the explanation and try the follow-up.</p>${cards}</section>
 <a class="fc-next" href="#${lessons[(i+1)%4].id}">Next · ${lessons[(i+1)%4].name} →</a></article>`;
}
const body=`<main id="main" class="fc"><small>ACADEMY / RESERVOIR &amp; PRODUCTION</small><h1>What controls a well’s output?</h1><p>Four independent field examples with fictional data. Choose a model to compare assumptions, study the math and practise interview questions.</p>
${newsPanel}
<nav aria-label="Choose a model">${lessons.map((m,i)=>'<a href="#'+m.id+'">'+label[i]+' '+m.name+'</a>').join('')}</nav>
<div class="fc-bar" hidden><a href="#round-decline">Interview practice ↓</a><span role="status"></span></div>
${lessons.map(build).join('')}<p>Use these models for study. <a href="./methodology.html#forecast-checks">Read the assumptions and test scope</a> · <a href="./subsurface.html">Open the subsurface tools</a></p><script type="module" src="./forecast.mjs"></script></main>`;
const html='<!doctype html><html lang="en"><head><!--chrome:head--><!--/chrome:head--><!--chrome:links--><!--/chrome:links--></head><body><!--chrome:top--><!--/chrome:top-->'+body+'<!--chrome:foot--><!--/chrome:foot--></body></html>';
write('docs/forecast.html',sync(html,pages.find(x=>x.file==='forecast.html')));
write('docs/find.json',JSON.stringify(idx));
