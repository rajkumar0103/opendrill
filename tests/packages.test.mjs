import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {packages,byId,categories,chapterTitles,validatePackages,toCsv,disclaimer} from '../docs/packages-data.mjs';
import {calculators} from '../docs/calculators.mjs';
import {pages} from '../tools/site.mjs';
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
const rows=p=>p.groups.flatMap(g=>g.items);
const text=p=>JSON.stringify(p);

test('package catalogue is internally consistent',()=>{
 assert.deepEqual(validatePackages(),[]);
 for(const c of categories)assert.ok(packages.some(p=>p.category===c.id),'empty category '+c.id);
 assert.match(disclaimer,/not a well programme/);
});

test('validator reports bad packages',()=>{
 const bad=[{id:'a',category:'x',title:'',summary:'',glance:[],groups:[]},
  {id:'a',category:'drilling',title:'t',summary:'s',glance:[['a','b'],['c','d'],['e','f']],groups:[{id:'g',name:'G',items:[{item:'i',size:'',spec:'s',qty:'1'}]}],lessons:[999]}];
 const p=validatePackages(bad);
 for(const t of ['unknown category','missing text','bad glance','no groups','duplicate id a','item missing size','unknown chapter 999'])assert.ok(p.some(x=>x.includes(t)),t);
});

test('every common hole section has a package with the right hole and casing pairing',()=>{
 const expected={'hole-36':['36"','30"'],'hole-26':['26"','20"'],'hole-17-5':['17-1/2"','13-3/8"'],'hole-12-25':['12-1/4"','9-5/8"'],'hole-8-5':['8-1/2"','7"'],'hole-6':['6"','4-1/2"']};
 for(const [id,[hole,casing]] of Object.entries(expected)){
  const p=byId(id);assert.ok(p,id);
  assert.ok(p.glance.some(([k,v])=>k==='Hole size'&&v===hole),id+' hole');
  assert.ok(p.glance.some(([k,v])=>k==='Casing / liner'&&v.startsWith(casing)),id+' casing');
  const ids=p.groups.map(g=>g.id);
  for(const g of ['bit','dir','bha','string','handling','pc','contingency','casing'])assert.ok(ids.includes(g),id+' missing group '+g);
 }
});

test('12-1/4" package lists the complete standard set with consistent sizes',()=>{
 const p=byId('hole-12-25'),all=rows(p),find=n=>all.find(i=>i.item.startsWith(n));
 assert.equal(find('Drill bit').size,'12-1/4"');assert.match(find('Drill bit').spec,/6-5\/8" API Reg/);
 assert.equal(find('String stabilisers').size,'12-1/8"');
 assert.equal(find('Drill collars').size,'8"');assert.match(find('Drill collars').spec,/6-5\/8" Reg/);
 assert.equal(find('Crossover subs').spec,'6-5/8" Reg box x NC50 pin');
 assert.equal(find('Drilling jar').size,'8"');
 assert.match(find('Drill pipe').size,/^5" 19\.5 ppf S-135, NC50/);
 assert.match(find('BOP or diverter').size,/13-5\/8"/);
 assert.equal(find('Casing or liner').size,'9-5/8"');
 assert.match(find('Centralisers').size,/9-5\/8" in 12-1\/4" hole/);
 for(const n of ['Drill pipe elevators','Rotary slips, drill pipe','Full-opening safety valve','Test plug','Float shoe','Cementing head'])assert.ok(find(n),n);
});

test('derived values follow the section parameters',()=>{
 assert.match(rows(byId('hole-8-5')).find(i=>i.item==='Crossover subs').spec,/^None needed: NC50 throughout$/);
 assert.equal(rows(byId('hole-8-5')).find(i=>i.item.startsWith('Bit sub')).spec,'4-1/2" Reg box x NC50 box');
 assert.equal(rows(byId('hole-6')).find(i=>i.item==='Crossover subs').spec,'None needed: NC38 throughout');
 assert.equal(rows(byId('hole-6')).find(i=>i.item==='Drill pipe').size,'3-1/2" 13.3 ppf S-135, NC38');
 assert.equal(byId('hole-6').groups.find(g=>g.id==='bit').items.some(i=>i.item==='Hole opener'),false,'6" has no pilot');
 assert.ok(byId('hole-26').groups.find(g=>g.id==='bit').items.some(i=>i.item==='Hole opener'&&i.optional));
});

test('non-drilling packages cover their operation',()=>{
 for(const n of ['Power casing tong','Casing elevators','Float shoe','Liner hanger'])assert.ok(rows(byId('tubular-running')).some(i=>i.item.startsWith(n)),n);
 for(const n of ['Annular preventer','Pipe rams','Blind / shear rams','BOP control unit','Choke manifold','Full-opening safety valve'])assert.ok(rows(byId('well-control')).some(i=>i.item.startsWith(n)),n);
 for(const n of ['Overshot','Spear','Reverse-circulating junk basket','Fishing jar','Washover'])assert.ok(rows(byId('fishing')).some(i=>i.item.startsWith(n)),n);
 for(const n of ['Cement plug','Bridge plug','Casing cutter','Casing scraper'])assert.ok(rows(byId('plug-abandon')).some(i=>i.item.startsWith(n)),n);
 assert.equal(byId('well-control').matrix.rows.length,6,'one stack row per hole section');
 assert.equal(byId('fishing').matrix.rows.length,6);
});

test('well-control package stays equipment-only',()=>{
 const t=text(byId('well-control')).toLowerCase();
 assert.ok(!/kill sheet|kill weight|kill mud|circulate out|driller's method|wait and weight/.test(t));
 assert.match(byId('well-control').summary,/Equipment only/);
});

test('no package names a supplier or customer',()=>{
 const t=text(packages).toLowerCase();
 for(const w of [/\bogi\b/,/schlumberger/,/halliburton/,/baker hughes/,/weatherford/,/\bnov\b/,/tenaris/])assert.ok(!w.test(t),String(w));
});

test('related chapters exist in the academy and related calculators exist',()=>{
 const learn=read('learn.html'),names=new Set(calculators.map(c=>c.name));
 for(const p of packages){
  for(const n of p.lessons||[]){
   assert.ok(learn.includes('id="chapter-'+n+'"'),p.id+' chapter '+n);
   const m=learn.match(new RegExp('id="chapter-'+n+'"[\\s\\S]*?<h2[^>]*>(.*?)</h2>'));
   assert.equal(m[1].replace(/<[^>]+>/g,'').trim(),chapterTitles[n],'title of chapter '+n);
  }
  for(const c of p.calcs||[])assert.ok(names.has(c),p.id+' calculator '+c);
 }
});

test('CSV export quotes sizes, guards against formula injection and honours the optional toggle',()=>{
 const p=byId('hole-12-25'),full=toCsv(p),essential=toCsv(p,{includeOptional:false});
 assert.match(full,/"12-1\/4"" hole section"/);
 assert.ok(full.split('\r\n').length>essential.split('\r\n').length);
 assert.ok(!/,Yes,/.test(essential)&&/,Yes,/.test(full));
 const evil={title:'=cmd',groups:[{name:'+g',items:[{item:'@x',size:'-1',spec:'=1+1',qty:'1',note:'a,b\nc',optional:false}]}]};
 const out=toCsv(evil);
 for(const bad of ['=cmd','+g','@x','-1','=1+1'])assert.ok(out.includes("'"+bad),bad);
 assert.ok(out.includes('"a,b\nc"'));
 assert.ok(toCsv(byId('well-control')).includes('Typical land stack bore and rating by hole section'));
});

test('page is registered, linked in navigation, sitemapped and searchable',()=>{
 const reg=pages.find(p=>p.file==='packages.html');assert.ok(reg);
 assert.equal(reg.group,'calculate');
 assert.ok(read('sitemap.xml').includes('/opendrill/packages.html'));
 assert.ok(read('bha.html').includes('href="./packages.html"'),'nav on other pages');
 const find=JSON.parse(read('find.json'));
 assert.ok(find.some(r=>r[1]==='./packages.html'));
 for(const p of packages)assert.ok(find.some(r=>r[1]==='./packages.html#'+p.id&&r[0].startsWith(p.title)),'search entry '+p.id);
});

test('page markup is accessible and renders data without innerHTML',()=>{
 const html=read('packages.html'),js=read('packages.mjs');
 assert.match(html,/<main id="main">/);assert.match(html,/<h1>/);
 assert.match(html,/Educational only/);assert.match(html,/not a well programme/);
 assert.match(html,/<script type="module" src="\.\/packages\.mjs">/);
 assert.match(html,/aria-label="Choose a package"/);
 assert.match(html,/@media print/);
 assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(js));
 assert.match(js,/scope:'col'/);assert.match(js,/scope:'row'/);
 assert.match(js,/location\.hash/);
});

test('clearance and crossover counts reflect the illustrated assemblies',()=>{
 for(const id of ['hole-6','hole-8-5'])assert.equal(rows(byId(id)).find(i=>i.item==='Crossover subs').qty,'0');
 const stack=rows(byId('hole-26')).find(i=>i.item.startsWith('BOP or diverter'));
 assert.doesNotMatch(stack.size+stack.spec,/21-1\/4/);
 assert.match(stack.note,/cannot pass/);
});
test('CSV matches visible item, optional and matrix filters',()=>{
 const p=byId('hole-26');
 assert.equal(toCsv(p,{query:' HOLE OPENER '}).trim().split('\n').length,2);
 assert.equal(toCsv(p,{query:'hole opener',includeOptional:false}).trim().split('\n').length,1);
 assert.equal(toCsv(byId('well-control'),{query:'29-1/2'}).trim().split('\n').length,2);
 assert.equal(toCsv(p,{query:'no-such-part'}).trim().split('\n').length,1);
});

test('hole and casing pairs match the agreed programme sizes',()=>{
 const pairs=[['hole-36','36"','30"'],['hole-26','26"','20"'],['hole-17-5','17-1/2"','13-3/8"'],['hole-12-25','12-1/4"','9-5/8"'],['hole-8-5','8-1/2"','7"'],['hole-6','6"','4-1/2"']];
 assert.deepEqual(packages.filter(p=>p.id.startsWith('hole-')).map(p=>p.id),pairs.map(x=>x[0]),'order, shallow to deep');
 for(const [id,hole,casing] of pairs){
  const g=Object.fromEntries(byId(id).glance);
  assert.equal(g['Hole size'],hole);assert.ok(g['Casing / liner'].startsWith(casing),id);
  assert.equal(rows(byId(id)).find(i=>i.item==='Casing or liner').size,casing,id);
 }
 assert.equal(Object.fromEntries(byId('hole-8-5').glance)['Casing / liner'],'7" casing');
 const six=byId('hole-6'),tub=rows(six).find(i=>i.item==='Completion tubing');
 assert.equal(tub.size,'3-1/2" or 2-7/8" tubing');assert.ok(tub.optional);
 assert.equal(Object.fromEntries(six.glance)['Tubing candidates'],'3-1/2" or 2-7/8" tubing');
 assert.ok(!rows(byId('hole-12-25')).some(i=>i.item==='Completion tubing'));
 const m=byId('tubular-running').matrix.rows;
 for(const r of [['30"','36"'],['2-7/8" tubing','4-1/2" liner']])assert.ok(m.some(x=>x[0]===r[0]&&x[1]===r[1]),r.join(' in '));
 assert.ok(m.some(x=>x[0]==='3-1/2" tubing'&&x[1].includes('4-1/2" liner')));
});

test('packages page works offline: page and modules are in the service worker cache',()=>{
 const sw=read('sw.js');
 for(const f of ['packages.html','packages.mjs','packages-data.mjs','calculators.mjs'])assert.ok(sw.includes("'"+f+"'"),f);
});

test('conductor equipment and completion fit are design dependent',()=>{
 const top=rows(byId('hole-36'));
 assert.ok(top.find(i=>i.item.startsWith('BOP or diverter')).qty.includes('design'));
 assert.ok(!top.some(i=>i.item.startsWith('Test plug')));
 assert.match(toCsv(byId('hole-36')),/shallow-gas/);
 assert.match(toCsv(byId('hole-6')),/minimum drift/);
 assert.match(toCsv(byId('tubular-running')),/coupling OD/);
});
