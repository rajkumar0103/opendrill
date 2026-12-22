const prefix='opendrill-tools-',version=prefix+'20261222-academy-view';
const files=['news.css','news.mjs','forecast.html','forecast.mjs','forecast-models.mjs','forecast-plot.mjs','forecast.css','subsurface.html','rounds.mjs','rounds.mjs?v=2','subsurface.mjs','subsurface.css','calculator-workspace.mjs?v=steps1','case.html','field-case.mjs','glossary.html','study.mjs','guide.mjs','calculators.html','workspace.css','control.css','control.mjs','find.json','manifest.webmanifest','brand.svg','calculator-workspace.mjs','calculators.mjs','wob.mjs','wob-package.mjs','service-calcs.mjs','service-calcs-ui.mjs','packages.html','packages.mjs','packages-data.mjs','construction.html','construction.mjs','construction-data.mjs','checks.mjs','units.mjs','worked.mjs','report.mjs','survey-worked.mjs','survey.mjs','visual-lab.html','visual-lab.css','visual-lab.mjs','visual-lab-model.mjs','visual-lab-draw.mjs','methodology.html','benchmarks.mjs','wellsite.html','wellsite.mjs','bha.html','bha.mjs','bha-tools.mjs','well-view.mjs','troubleshooting.html','scenarios.mjs'];
const paths=new Set(files.map(f=>new URL(f,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!paths.has(u.href))return;
 e.respondWith((async()=>{const cache=await caches.open(version);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await cache.put(e.request,r.clone());return r}catch{return await cache.match(e.request)||Response.error()}})());
});
