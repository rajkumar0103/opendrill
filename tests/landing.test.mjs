import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {stages,selectStage} from '../docs/field-atlas.mjs';const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
test('field atlas keeps workspaces and calculator controls',()=>{const s=read('index.html');for(const v of ['class="landing-home"','id="field-model"','id="platform"','id="calculator-section"','id="calculators"','./rig3d.html','./wellbore3d.html','./learn.html','./bha.html','./ddr.html','./survey.html','./landing.css','./field-atlas.mjs','Educational use only','NOT TO SCALE'])assert.ok(s.includes(v),v);assert.ok(!s.includes('landing-bit.mjs'));for(const id of Object.keys(stages))assert.equal((s.match(new RegExp('data-stage="'+id+'"','g'))||[]).length,2);assert.match(read('brand.svg'),/viewBox="0 0 80 80"/);});
test('stage controls update inspector and accessible selection state',()=>{const buttons=Object.keys(stages).map(id=>({dataset:{stage:id},setAttribute(k,v){this[k]=v;}}));const nodes=Object.fromEntries(['number','title','description','status','link'].map(k=>['field-stage-'+k,{}]));const root={querySelectorAll:()=>buttons,getElementById:id=>nodes[id]};for(const id of Object.keys(stages)){assert.equal(selectStage(id,root),true);assert.equal(nodes['field-stage-title'].textContent,stages[id].title);assert.equal(nodes['field-stage-link'].href,stages[id].link);assert.equal(buttons.filter(b=>b['aria-pressed']==='true').length,1);}assert.equal(selectStage('unknown',root),false);});

test('coastal field artwork is a local responsive WebP with offshore learning controls',()=>{
 const s=read('index.html');
 assert.match(s,/<img class="field-atlas-art" src="\.\/field-atlas-coast\.webp" width="1536" height="1024"/);
 assert.match(s,/Animated conceptual illustration/);
 assert.equal((s.match(/data-stage="offshore"/g)||[]).length,2);
 assert.equal(stages.offshore.link,'./references.html?view=offshore-pdfs#offshore-pdfs');
 const image=readFileSync(new URL('../docs/field-atlas-coast.webp',import.meta.url));
 assert.equal(image.toString('ascii',0,4),'RIFF');assert.equal(image.toString('ascii',8,12),'WEBP');assert.ok(image.length<600000,'image should remain optimized');
 assert.match(read('landing.css'),/\.pin-offshore\{left:/);
});

import {readFileSync as _read} from 'node:fs';
import {disciplines as _disciplines} from '../docs/skill-roadmap.mjs';
test('every roadmap discipline is placed in a visible group (regression: facilities crashed the roadmap)',()=>{
 const src=_read(new URL('../docs/skill-roadmap.mjs',import.meta.url),'utf8');
 const groups=[...src.matchAll(/\['(?:Subsurface|Well & field|Cross-disciplinary)',\[([^\]]*)\]\]/g)].flatMap(m=>[...m[1].matchAll(/'([a-z]+)'/g)].map(x=>x[1]));
 for(const d of _disciplines)assert.ok(groups.includes(d.id),d.id+' missing from roadmap groups');
 assert.equal(new Set(groups).size,groups.length,'duplicate group entries');
});

test('homepage explains OpenDrill before the field and links directly to each destination',()=>{
 const html=read('index.html');
 const intro=html.slice(html.indexOf('class="field-intro home-start"'),html.indexOf('<aside class="open-record"'));
 assert.match(intro,/OpenDrill is a free learning platform for petroleum engineering/);
 const links=[...intro.matchAll(/<a href="([^"]+)"|<a class="field-primary" href="([^"]+)"/g)].map(m=>m[1]||m[2]);
 const expected=['./learn.html#chapter-1','#field-tour','./calculators.html','./subsurface.html','./forecast.html','./visual-lab.html','./rig3d.html','./packages.html','./interview.html','./references.html','./case.html','#industry-news'];
 assert.deepEqual(links.sort(),expected.sort());
 for(const href of links){
  const [file,id]=href.split('#');
  const dest=file?read(file):html;
  if(id)assert.equal(dest.split('id="'+id+'"').length,2,href);
  assert.ok(dest.length>0,href);
 }
});

test('project credits lead to the author, numerical checks, history and contribution guide',()=>{
 const html=read('index.html');
 const record=html.slice(html.indexOf('<aside class="open-record"'),html.indexOf('id="field-tour"'));
 for(const href of ['./about.html','./methodology.html#reproduce','https://github.com/rajkumar0103/opendrill/commits/main/','https://github.com/rajkumar0103/opendrill/blob/main/CONTRIBUTING.md']){
  assert.ok(record.includes('href="'+href+'"'),href);
 }
 assert.ok(record.includes('Rajkumar Mandapalli'));
 assert.ok(read('methodology.html').includes('id="reproduce"'));
});
