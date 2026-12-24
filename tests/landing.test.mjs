import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {stages,selectStage} from '../docs/field-atlas.mjs';const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
test('field atlas keeps workspaces and calculator controls',()=>{const s=read('field.html');for(const v of ['class="landing-home"','id="field-model"','./tools.html','./calculators.html','./rig3d.html','./wellbore3d.html','./learn.html','./bha.html','./ddr.html','./survey.html','./landing.css','./field-atlas.mjs','Educational use only','NOT TO SCALE'])assert.ok(s.includes(v),v);assert.ok(!s.includes('landing-bit.mjs'));for(const id of Object.keys(stages))assert.equal((s.match(new RegExp('data-stage="'+id+'"','g'))||[]).length,2);assert.match(read('brand.svg'),/viewBox="0 0 80 80"/);});
test('stage controls update inspector and accessible selection state',()=>{const buttons=Object.keys(stages).map(id=>({dataset:{stage:id},setAttribute(k,v){this[k]=v;}}));const nodes=Object.fromEntries(['number','title','description','status','link'].map(k=>['field-stage-'+k,{}]));const root={querySelectorAll:()=>buttons,getElementById:id=>nodes[id]};for(const id of Object.keys(stages)){assert.equal(selectStage(id,root),true);assert.equal(nodes['field-stage-title'].textContent,stages[id].title);assert.equal(nodes['field-stage-link'].href,stages[id].link);assert.equal(buttons.filter(b=>b['aria-pressed']==='true').length,1);}assert.equal(selectStage('unknown',root),false);});

test('coastal field artwork is a local responsive WebP with offshore learning controls',()=>{
 const s=read('field.html');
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

test('home introduces the platform with two actions and four destinations',()=>{
 const main=read('index.html').split('<main id="main">')[1].split('</main>')[0];
 assert.ok(main.includes('Start learning'));
 assert.equal((main.match(/<a href=/g)||[]).length,5);
 for(const id of ['academy','tools','field','interview'])assert.ok(main.includes('./'+id+'.html'));
 for(const script of ['field-experience.mjs','news.mjs','field-telemetry.mjs'])assert.ok(!main.includes(script));
});

test('project credits lead to the author, numerical checks, history and contribution guide',()=>{
 const html=read('about.html');
 const record=html.slice(html.indexOf('<aside class="open-record"'),html.indexOf('id="field-tour"'));
 for(const href of ['./about.html','./methodology.html#reproduce','https://github.com/rajkumar0103/opendrill/commits/main/','https://github.com/rajkumar0103/opendrill/blob/main/CONTRIBUTING.md']){
  assert.ok(record.includes('href="'+href+'"'),href);
 }
 assert.ok(record.includes('Rajkumar Mandapalli'));
 assert.ok(read('methodology.html').includes('id="reproduce"'));
});
