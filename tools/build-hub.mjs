// Generates docs/calculators.html: the discipline-sectioned calculator hub.
// Hand-maintained pieces (the 22 pre-rendered drilling examples, their filter bar and the 24 service calculators)
// are read back from the existing page, so running this twice gives the same file.
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {hubModels,disciplines,byDiscipline,counts,total,fmt,DRILLING_CORE,DRILLING_SERVICE} from '../docs/hub-catalogue.mjs';
import {pages,sync} from './site.mjs';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const html=read('docs/calculators.html','utf8');
const grab=(re,what)=>{const m=html.match(re);if(!m)throw Error('Cannot find '+what+' in docs/calculators.html');return m};
const grid=grab(/<div class="grid" id="calculators">([\s\S]*?)<\/div><noscript>/,'drilling example cards')[1];
if(!grid.includes('id="example-21"'))throw Error('Drilling example cards are incomplete');
const tools=grab(/<div class="tools">[\s\S]*?<\/div>(?=<p id="count")/,'filter bar')[0].replace('Find a calculator','Filter these '+DRILLING_CORE+' tools');
const svc=grab(/<section id="service-calcs"[\s\S]*?<\/section>/,'service calculators')[0].replace('<h2 id="svc-heading">','<h3 id="svc-heading">').replace('</h2>','</h3>');
const label=src=>src.includes('petrowiki')?'PetroWiki search':src.includes('aapg')?'AAPG Wiki':src.includes('tamu')?'Texas A&amp;M lecture':src.includes('slb')?'SLB Energy Glossary':'Source';
function card(m){
 const r=m.run(m.fields.map(f=>f[1]));
 const form=m.fields.map(([name,val,max,mode])=>`<label>${esc(name)}<input aria-label="${esc(name)}" type="number" step="any" ${mode==='any'?'':'min="0"'} ${max===1?'max="1"':''} value="${val}" required></label>`).join('');
 const steps=r.steps.map(([n,e,y])=>`<li>${esc(n)}<code>${esc(e)} ≈ ${fmt(y)}</code></li>`).join('');
 return `<article class="hub-card" id="hub-${m.id}" data-search="${esc((m.title+' '+m.group+' '+m.why+' '+m.unit).toLowerCase())}"><small>${esc(m.group)}</small><h3>${esc(m.title)}</h3><p class="why">${esc(m.why)}</p>
<div class="hub-body"><form hidden><h4>Inputs</h4>${form}<button type="reset">Restore example</button></form>
<section class="math"><small>RESULT · ${esc(m.unit)}</small><output aria-live="polite">${fmt(r.value)} ${esc(m.unit)}</output><h4>Calculation steps</h4><ol>${steps}</ol></section></div>
<details><summary>How it works and its limits</summary><p>${esc(m.derive)}</p><p><b>Check your result.</b> ${esc(m.limit)}</p><p class="readings"><a href="${esc(m.source)}">${label(m.source)} ↗</a>${m.lab?` · <a href="${m.lab}">Open in the full lesson</a>`:''}</p></details></article>`;
}
const c=counts(),n=total(),dn=Object.fromEntries(disciplines.map(d=>[d.id,d.name]));
const jump=disciplines.map(d=>`<a href="#d-${d.id}">${esc(d.name)} <b>${c[d.id]}</b></a>`).join('');
const drilling=`<nav class="hub-subnav" aria-label="Drilling calculator groups"><a href="#d-drilling-core">Hydraulics, pumps and torque and drag <b>${DRILLING_CORE}</b></a><a href="#service-calcs">Well control, tubulars, fishing <b>${DRILLING_SERVICE}</b></a><a href="./wellsite.html">Well-site toolkit →</a><a href="./drilling-worksheets.html">Drilling worksheets →</a></nav>
<div class="hub-sub" id="d-drilling-core"><h3>Hydraulics, pumps, buoyancy and torque and drag (${DRILLING_CORE})</h3>${tools}<p id="count" aria-live="polite"></p><div class="grid" id="calculators">${grid}</div><noscript>These worked examples are available offline after installation. Enable JavaScript to edit values.</noscript></div>
<div class="hub-sub">${svc}</div>`;
const sections=disciplines.map(d=>{
 const cards=byDiscipline(d.id).map(card).join('');
 const extra=cards?`<div class="hub-sub"><h3>${d.id==='drilling'?'':'Worked calculators ('+byDiscipline(d.id).length+')'}</h3><div class="hub-grid">${cards}</div></div>`.replace('<h3></h3>',''):'';
 return `<section class="hub-section" id="d-${d.id}" aria-labelledby="h-${d.id}"><div class="hub-head"><h2 id="h-${d.id}">${esc(d.name)} <span>${c[d.id]} calculators</span></h2><p>${esc(d.blurb)}</p></div>${d.id==='drilling'?drilling:''}${extra}</section>`;
}).join('');
const main=`<main id="main" class="hub"><h1>Petroleum engineering calculators</h1>
<p class="lead">${n} calculators in ${disciplines.length} disciplines. Each shows its formula, working, units and limits. Inputs are fictional examples for learning, not design values.</p>
<nav class="hub-jump" aria-label="Calculator disciplines">${jump}</nav>
<div class="hub-search"><label for="hub-filter">Search all ${n} calculators</label><input id="hub-filter" type="search" placeholder="e.g. Vogel, MAASP, porosity, riser, NPV"><p id="hub-count" role="status" aria-live="polite"></p></div>
<p class="hub-links">Looking for something longer? <a href="./drilling-worksheets.html">Drilling worksheets</a> build a drill string or a well section row by row. <a href="./subsurface.html">Subsurface lessons</a> and the <a href="./forecast.html">Reservoir lab</a> add interview practice and plots. <a href="./methodology.html">See how results are checked</a>.</p>
${sections}<noscript>Worked examples and steps are shown for every calculator. Enable JavaScript to edit the inputs.</noscript></main>`;
const tail='<!--chrome:foot--><!--/chrome:foot--><script type="module" src="./calculator-workspace.mjs?v=steps1"></script><script type="module" src="./service-calcs-ui.mjs"></script><script type="module" src="./hub-calculators.mjs?v=5"></script></body></html>';
const skeleton='<!doctype html><html lang="en"><head><!--chrome:head--><!--/chrome:head--><!--chrome:links--><!--/chrome:links--></head><body><!--chrome:top--><!--/chrome:top-->'+main+tail;
write('docs/calculators.html',sync(skeleton,pages.find(p=>p.file==='calculators.html')));
// Search index: one row per hub calculator, and the moved worksheets point at their new page.
const moved=new Set(['wob-package','drill-string-worksheet','well-builder','section-tool-packages']);
const items=JSON.parse(read('docs/find.json','utf8')).filter(r=>!r[1].startsWith('./calculators.html#hub-')).map(r=>{
 const m=r[1].match(/^\.\/calculators\.html#(.+)$/);
 return m&&moved.has(m[1])?[r[0],'./drilling-worksheets.html#'+m[1],r[2]]:r;
});
const worksheets='./drilling-worksheets.html';
if(!items.some(r=>r[1]===worksheets))items.push(['Drilling worksheets • Drill string tally, weight on bit, well cross-section and hole-section packages',worksheets,'Page']);
for(const m of hubModels)items.push([m.title+' • '+dn[m.discipline],'./calculators.html#hub-'+m.id,'Calculator • '+dn[m.discipline]]);
write('docs/find.json',JSON.stringify(items));
console.log('hub:',n,'calculators',JSON.stringify(c));
