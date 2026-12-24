import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {models,fmt} from '../docs/subsurface.mjs';
import {pages,sync} from './site.mjs';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const bank=Object.fromEntries(read('content/rounds.txt','utf8').trim().split(/^# /m).filter(Boolean).map(s=>{
 const [slug,...lines]=s.trim().split('\n');
 if(lines.length!==4||lines.some(row=>row.split('|').length!==4))throw Error(slug);
 return [slug,lines.map(row=>row.split('|').map(esc))];
}));
const keys=['Foundation','Interpretation','Worked numerical','Case discussion'];
const base='./subsurface.html';
const items=JSON.parse(read('docs/find.json','utf8')).filter(row=>!row[1].startsWith(base));
const groups=[...new Set(models.map(m=>m.group))];
const nav=groups.map(g=>'<optgroup label="'+g+'">'+models.filter(m=>m.group===g).map(m=>'<option value="'+m.id+'">'+esc(m.title)+'</option>').join('')+'</optgroup>').join('');
function lesson(m,i){
 const {id,title,fields,unit}=m,r=m.run(fields.map(f=>f[1]));
 items.push([title,base+'#'+id,'Calculator • '+m.group]);
 const form=fields.map(([name,val,max,zero],j)=>`<label>${esc(name)}<input aria-label="${esc(name)}" type="number" step="any" min="0" ${max===1?'max="1"':''} value="${val}" required></label>`).join('');
 const steps=r.steps.map(([name,expr,y])=>`<li>${esc(name)}<code>${expr} ≈ ${fmt(y)}</code></li>`).join('');
 const rounds=bank[id].map(([q,a,f,b],j)=>{
 const key=id+'-'+j;
 items.push([q,base+'#q-'+key,'Interview • '+title],[f,base+'#follow-'+key,'Follow-up • '+title]);
 return `<details id="q-${key}" class="round"><summary><small>${keys[j]}</small>${q}</summary><p>${a}</p><details id="follow-${key}"><summary>Follow-up · ${f}</summary><p>${b}</p></details><label><input type="checkbox" data-done="${key}"> Practised both answers</label></details>`;
 }).join('');
 return `<article id="${id}" class="lesson"><div class="sb-lead"><small>TOOL ${i+1} / 13 &nbsp; · &nbsp; ${m.group}</small><h2>${title}</h2><h3>${esc(m.why)}</h3><p>${esc(m.derive)}</p></div>
 <div class="sb-grid"><form hidden><h3>Inputs</h3>${form}<button type="reset">Restore example</button></form>
 <section class="math"><small>RESULT · ${unit}</small><output aria-live="polite">${fmt(r.value)} ${unit}</output><h3>Calculation steps</h3><ol>${steps}</ol><p><b>Check your result</b> · ${esc(m.limit)}</p></section></div>
 <p class="readings"><a href="${esc(m.source)}">${m.source.includes('aapg')?'AAPG Wiki':m.source.includes('tamu')?'Texas A&amp;M lecture (PDF)':'SLB Energy Glossary'} ↗</a> · <a href="./glossary.html">Glossary</a> · <a href="./methodology.html#subsurface-checks">Model scope</a></p>
 <section class="practice" id="practice-${id}"><h3>Interview round</h3><p>Answer aloud before opening each question. Then try the follow-up.</p>${rounds}</section></article>`;
}
const main=`<main id="main" class="sb">
<p><a href="./calculators.html">All calculators by discipline</a> &nbsp; / &nbsp; 13 worked subsurface and production lessons</p>
<h1>From rock to production</h1><p>Explore one calculation at a time or <a href="./case.html">follow Sable 01</a> through five disciplines. Use the units shown and fictional data. Displayed values use up to nine significant digits.</p>
<div class="sb-nav" hidden><label>Choose a calculator<select id="pick-model">${nav}</select></label><button id="next-model">Next tool →</button><button id="draw-round">Random interview</button><a href="#practice-density" id="jump-round">Practise this topic ↓</a><span role="status" id="pair-progress"></span></div>
<noscript>Worked examples and all answers are available below. Enable JavaScript to edit the inputs.</noscript>
${models.map(lesson).join('')}<script type="module" src="./rounds.mjs?v=2"></script></main>`;
const skeleton='<!doctype html><html lang="en"><head><!--chrome:head--><!--/chrome:head--><!--chrome:links--><!--/chrome:links--></head><body><!--chrome:top--><!--/chrome:top-->'+main+'<!--chrome:foot--><!--/chrome:foot--><script type="module" src="./workspaces.mjs"></script></body></html>';
write('docs/subsurface.html',sync(skeleton,pages.find(p=>p.file==='subsurface.html')));
write('docs/find.json',JSON.stringify(items));
