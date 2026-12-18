// Usage: node tools/sync-site.mjs          rewrite shared chrome in every page
//        node tools/sync-site.mjs --check  exit 1 if any page is out of sync
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {synced as pages,sync} from './site.mjs';
const check=process.argv.includes('--check');let bad=0;
for(const p of pages){const f=new URL('../docs/'+p.file,import.meta.url);if(!existsSync(f)){console.error('missing docs/'+p.file);bad++;continue;}
 const cur=readFileSync(f,'utf8'),next=sync(cur,p);
 if(cur!==next){if(check){console.error('out of sync: docs/'+p.file);bad++;}else{writeFileSync(f,next);console.log('updated docs/'+p.file);}}}
process.exit(bad?1:0);
