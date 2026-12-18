// Generates source-linked, no-JavaScript-readable resource cards from the curated catalogue.
import {readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const root = new URL('../', import.meta.url);
export const resources = JSON.parse(readFileSync(new URL('docs/reference-library.json',root),'utf8'));
const html = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const offshoreBooks='Offshore drilling books & manuals';
const offshorePDFs='Offshore drilling technical PDFs';
const categoryOrder=key=>key===offshoreBooks?0:key===offshorePDFs?1:2;
const values = key => [...new Set(resources.map(r=>r[key]))].sort((a,b)=>key==='category'?categoryOrder(a)-categoryOrder(b):0);
const options = (key,label) => '<option value="">'+html(label)+'</option>'+values(key).map(v=>'<option>'+html(v)+'</option>').join('');
const anchor = category => category===offshoreBooks?'offshore-books':category===offshorePDFs?'offshore-pdfs':'';
const count = predicate=>resources.filter(predicate).length;
export function renderLibrary(){
  return '<nav class="reference-quick" aria-label="Library quick access"><a href="./references.html?pdf=1#ref-count">Public PDF downloads <strong>'+count(r=>r.access==='Public PDF')+'</strong></a><a href="./references.html?view=offshore-books#offshore-books">Offshore drilling books <strong>'+count(r=>r.category===offshoreBooks)+'</strong></a><a href="./references.html?view=offshore-pdfs#offshore-pdfs">Offshore technical PDFs <strong>'+count(r=>r.category===offshorePDFs)+'</strong></a><a href="./references.html#ref-count">All resources</a></nav>'+
   '<section class="reference-controls panel" aria-label="Library filters">'+
   '<div><label for="ref-search">Search the library</label><input type="search" id="ref-search" placeholder="e.g. drilling rig, riser, cementing"></div>'+
   '<div><label for="ref-category">Discipline</label><select id="ref-category">'+options('category','All disciplines')+'</select></div>'+
   '<div><label for="ref-type">Resource type</label><select id="ref-type">'+options('type','All types')+'</select></div>'+
   '<div><label for="ref-access">Access</label><select id="ref-access">'+options('access','All access types')+'</select></div>'+
   '<div class="reference-filter-actions"><label class="reference-check"><input id="ref-saved" type="checkbox"> Saved resources only</label><button type="button" id="ref-clear">Clear filters</button></div></section>'+
   '<p class="reference-count" id="ref-count" aria-live="polite">'+resources.length+' resources</p>'+
   '<noscript><p>All reference links are available. For quick access, scroll to <a href="#offshore-books">offshore books</a> or <a href="#offshore-pdfs">offshore PDFs</a>. Enable JavaScript to filter and save.</p></noscript>'+
   values('category').map(category=>'<section class="reference-group"'+(anchor(category)?' id="'+anchor(category)+'"':'')+' data-category="'+html(category)+'"><h2>'+html(category)+'</h2>'+ (category===offshoreBooks?'<p class="reference-section-note">Books and commercially published manuals are listed separately. Follow the authorized publisher links for access.</p>':category===offshorePDFs?'<p class="reference-section-note">Free-to-access PDFs from regulators, government repositories and professional institutions.</p>':'')+'<div class="reference-grid">'+resources.filter(r=>r.category===category).map(r=>
   '<article class="reference-card" data-id="'+html(r.id)+'" data-type="'+html(r.type)+'" data-access="'+html(r.access)+'">'+
   '<div class="reference-meta"><span>'+html(r.type)+'</span><span>'+html(r.access)+'</span></div>'+
   '<h3><a href="'+html(r.url)+'" target="_blank" rel="noopener noreferrer">'+html(r.title)+' <span aria-hidden="true">↗</span></a></h3>'+
   '<p class="reference-publisher">'+html(r.publisher)+'</p><p>'+html(r.description)+'</p>'+
   '<div class="reference-card-actions">'+(r.access==='Public PDF'?'<a class="reference-download" href="'+html(r.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Open or download PDF: '+html(r.title)+'">Open / download PDF ↗</a>':'')+
   '<button class="reference-save" type="button" aria-pressed="false" aria-label="Save '+html(r.title)+'">Save</button></div></article>').join('')+'</div></section>').join('');
}
export function syncLibrary(s){
 const start='<!--library:content-->',end='<!--/library:content-->';
 const a=s.indexOf(start),b=s.indexOf(end);
 if(a<0||b<a) throw Error('Library markers missing');
 const page=s.slice(0,a+start.length)+renderLibrary()+s.slice(b);
 return page.replace(/(<div class="reference-hero-info">)<strong>\d+<\/strong><span>curated references<\/span><strong>\d+<\/strong><span>disciplines<\/span>/,
 '$1<strong>'+resources.length+'</strong><span>curated references</span><strong>'+values('category').length+'</strong><span>topic groups</span>')
 .replace(/(<div class="reference-hero-info">)<strong>\d+<\/strong><span>curated references<\/span><strong>\d+<\/strong><span>topic groups<\/span>/,
 '$1<strong>'+resources.length+'</strong><span>curated references</span><strong>'+values('category').length+'</strong><span>topic groups</span>');
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url){
 const path=new URL('docs/references.html',root);
 const old=readFileSync(path,'utf8'),next=syncLibrary(old);
 if(process.argv.includes('--check')){
  if(old!==next){console.error('Reference page out of sync');process.exitCode=1;}
 }else if(old!==next){writeFileSync(path,next);console.log('updated docs/references.html');}
}
