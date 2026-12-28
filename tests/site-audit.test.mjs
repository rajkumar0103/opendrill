import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {disciplines} from '../docs/skill-roadmap.mjs';
import {SITE,sitemap} from '../tools/site.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('drilling roadmap links work in the static fallback and interactive navigator',()=>{
 const staticCard=read('docs/academy.html').match(/<h3[^>]*>Drilling engineering<\/h3>[\s\S]*?<\/article>/)?.[0];
 assert.ok(staticCard);
 assert.match(staticCard,/href="\.\/tools\.html"/);
 assert.match(staticCard,/46 drilling calculators/);
 const drilling=disciplines.find(d=>d.id==='drilling');
 assert.equal(drilling.href,'./tools.html');
 assert.ok(existsSync(new URL('../docs/tools.html',import.meta.url)));
});
test('public curriculum beta uses its canonical path and is included in generated sitemap',()=>{
 const url=SITE+'curriculum/';
 assert.ok(read('docs/curriculum/index.html').includes('<link rel="canonical" href="'+url+'">'));
 assert.ok(sitemap().includes('<loc>'+url+'</loc>'));
 assert.equal(read('docs/sitemap.xml'),sitemap());
});
test('README describes local Three.js and avoids repeated foundation curriculum copy',()=>{
 const readme=read('README.md');
 assert.doesNotMatch(readme,/lifecycle\., from units/);
 assert.match(readme,/Requires WebGL and uses a locally bundled Three\.js build/);
 assert.match(read('docs/rig3d.html'),/"three":"\.\/vendor\/three\.mjs"/);
});
