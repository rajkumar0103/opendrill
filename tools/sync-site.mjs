// Usage: node tools/sync-site.mjs          rewrite shared chrome in every page
//        node tools/sync-site.mjs --check  exit 1 if any page is out of sync
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {synced as pages,sync,sitemap,robots} from './site.mjs';
import {buildSearchIndex,serializeSearchIndex} from './search-index.mjs';
const check=process.argv.includes('--check');let bad=0;
for(const p of pages){const f=new URL('../docs/'+p.file,import.meta.url);if(!existsSync(f)){console.error('missing docs/'+p.file);bad++;continue;}
 const cur=readFileSync(f,'utf8'),next=sync(cur,p);
 if(cur!==next){if(check){console.error('out of sync: docs/'+p.file);bad++;}else{writeFileSync(f,next);console.log('updated docs/'+p.file);}}}
if(bad)process.exit(1);
const learn=readFileSync(new URL('../docs/learn.html',import.meta.url),'utf8');
for(const [name,body] of [['sitemap.xml',sitemap()],['robots.txt',robots()],['search-index.json',serializeSearchIndex(buildSearchIndex(learn))]]){const f=new URL('../docs/'+name,import.meta.url);
 const cur=existsSync(f)?readFileSync(f,'utf8'):null;if(cur!==body){if(check){console.error('out of sync: docs/'+name);process.exit(1);}writeFileSync(f,body);console.log('updated docs/'+name);}}
