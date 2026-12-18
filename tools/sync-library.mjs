// Generates source-linked, no-JavaScript-readable resource cards from the curated catalogue.
import {readFileSync,writeFileSync} from 'node:fs';
const root = new URL('../', import.meta.url);
export const resources = JSON.parse(readFileSync(new URL('docs/reference-library.json',root),'utf8'));
const html = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const values = key => [...new Set(resources.map(r=>r[key]))];
const options = (key,label) => '<option value="">'+html(label)+'</option>'+values(key).map(v=>'<option>'+html(v)+'</option>').join('');
export function renderLibrary(){
  return '<section class="reference-controls panel" aria-label="Library filters">'+
   '<div><label for="ref-search">Search the library</label><input type="search" id="ref-search" placeholder="e.g. cementing, reservoir, IWCF"></div>'+
   '<div><label for="ref-category">Discipline</label><select id="ref-category">'+options('category','All disciplines')+'</select></div>'+
   '<div><label for="ref-type">Resource type</label><select id="ref-type">'+options('type','All types')+'</select></div>'+
   '<div><label for="ref-access">Access</label><select id="ref-access">'+options('access','All access types')+'</select></div>'+
   '<div class="reference-filter-actions"><label class="reference-check"><input id="ref-saved" type="checkbox"> Saved resources only</label><button type="button" id="ref-clear">Clear filters</button></div></section>'+
   '<p class="reference-count" id="ref-count" aria-live="polite">'+resources.length+' resources</p>'+
   '<noscript><p>All reference links are available. Enable JavaScript to use filters and saving.</p></noscript>'+
   values('category').map(category=>'<section class="reference-group" data-category="'+html(category)+'"><h2>'+html(category)+'</h2><div class="reference-grid">'+resources.filter(r=>r.category===category).map(r=>
   '<article class="reference-card" data-id="'+html(r.id)+'" data-type="'+html(r.type)+'" data-access="'+html(r.access)+'">'+
   '<div class="reference-meta"><span>'+html(r.type)+'</span><span>'+html(r.access)+'</span></div>'+
   '<h3><a href="'+html(r.url)+'" target="_blank" rel="noopener noreferrer">'+html(r.title)+' <span aria-hidden="true">↗</span></a></h3>'+
   '<p class="reference-publisher">'+html(r.publisher)+'</p><p>'+html(r.description)+'</p>'+
   '<button class="reference-save" type="button" aria-pressed="false" aria-label="Save '+html(r.title)+'">Save</button></article>').join('')+'</div></section>').join('');
}
export function syncLibrary(s){
 const start='<!--library:content-->',end='<!--/library:content-->';
 const a=s.indexOf(start),b=s.indexOf(end);
 if(a<0||b<a) throw Error('Library markers missing');
 return s.slice(0,a+start.length)+renderLibrary()+s.slice(b);
}
if(process.argv[1] && new URL('file:'+process.argv[1]).href===import.meta.url){
 const path=new URL('docs/references.html',root);
 const old=readFileSync(path,'utf8'),next=syncLibrary(old);
 if(process.argv.includes('--check')){
  if(old!==next){console.error('Reference page out of sync');process.exitCode=1;}
 }else if(old!==next){writeFileSync(path,next);console.log('updated docs/references.html');}
}
