import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {well,stages,strings,completion,stringById,stageById,buildBha,clearance,validateWell,fmt,yOf,anchors,programRows,toCsv,disclaimer} from '../docs/construction-data.mjs';
import {sections,byId} from '../docs/packages-data.mjs';
import {calculators} from '../docs/calculators.mjs';
import {pages} from '../tools/site.mjs';
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
const sec=Object.fromEntries(sections.map(s=>[s.id,s]));

test('example well is internally consistent',()=>{
 assert.deepEqual(validateWell(),[]);
 assert.match(disclaimer,/not a well programme/);
 assert.equal(stages.at(-1).holeTdM,well.tdM);
});

test('hole and casing pairs match the agreed programme sizes, shallow to deep',()=>{
 const pairs=[['36"','30"'],['26"','20"'],['17-1/2"','13-3/8"'],['12-1/4"','9-5/8"'],['8-1/2"','7"'],['6"','4-1/2"']];
 assert.deepEqual(stages.map(s=>[sec[s.sectionId].hole,stringById(s.stringId).size]),pairs);
 assert.deepEqual(completion.tubing.map(t=>t.size),['3-1/2"','2-7/8"']);
});

test('depths nest: each shoe is near its hole TD, liners overlap the previous string, cement tops are inside the string',()=>{
 let prevTd=0;
 for(const [i,s] of stages.entries()){
  const st=stringById(s.stringId);
  assert.ok(s.holeTdM>prevTd);assert.ok(st.shoeM<=s.holeTdM&&s.holeTdM-st.shoeM<=10,st.size+' rat hole');
  assert.ok(st.tocM>=st.topM&&st.tocM<=st.shoeM);
  if(st.topM>0){const prev=stringById(stages[i-1].stringId);assert.equal(prev.shoeM-st.topM,st.overlapM);assert.ok(st.overlapM>=50,'usable overlap');}
  prevTd=s.holeTdM;
 }
 assert.ok(stringById('c45').topM<stringById('c7').shoeM,'4-1/2" liner hangs inside the 7"');
});

test('every bit passes the previous casing drift and the BOP bore, using API drift values',()=>{
 for(const s of stages){const c=clearance(s);assert.ok(c.ok,s.id);
  if(c.prevString)assert.ok(c.hole<c.prevString.driftIn,s.id+' bit vs drift');
  if(c.boreIn)assert.ok(c.hole<c.boreIn,s.id+' bit vs bore');}
 const known={c20:[19.124,18.936],c13:[12.415,12.259],c9:[8.681,8.525],c7:[6.184,6.059],c45:[3.920,3.795]};
 for(const [id,[idIn,drift]] of Object.entries(known)){const st=stringById(id);assert.equal(st.idIn,idIn,id);assert.equal(st.driftIn,drift,id);assert.ok(drift<idIn);}
 assert.ok(clearance(stageById('s12')).driftMarginIn<0.02,'the 12-1/4" margin in 13-3/8" 68 ppf is the tight one');
 assert.ok(clearance(stageById('s26')).boreMarginIn>0,'26" bit passes the 29-1/2" diverter');
});

test('BHAs follow the package sizes and every connection mates',()=>{
 for(const s of stages){
  const p=sec[s.sectionId],b=buildBha(s),c=b.components;
  assert.equal(c[0].name,'Drill bit');assert.equal(c[0].od,p.hole);
  if(p.bitConn)assert.equal(c[0].top,p.bitConn.replace('API ',''));
  for(let i=1;i<c.length;i++)assert.equal(c[i-1].top,c[i].bot,s.id+' '+c[i].name);
  assert.ok(c.some(x=>x.name==='Drill collar'&&x.od===p.dc),s.id+' collars');
  assert.ok(c.filter(x=>x.name==='String stabiliser').every(x=>x.od===p.stab));
  assert.ok(b.bhaLenM<s.holeTdM&&b.bhaLenM>20);
  const total=b.bhaLenM+b.stringRows.reduce((a,r)=>a+(r.name==='Drill pipe'?r.lenM:0),0);
  assert.ok(Math.abs(total-s.holeTdM)<2,s.id+' string reaches TD');
 }
 const xo=id=>buildBha(stageById(id)).components.filter(x=>x.auto).map(x=>x.note);
 assert.deepEqual(xo('s12'),['6-5/8" Reg to NC50.']);
 assert.deepEqual(xo('s8'),[]);assert.deepEqual(xo('s6'),[]);
 assert.ok(buildBha(stageById('s36')).components.every(x=>x.name!=='MWD / LWD'&&x.name!=='Positive displacement motor (PDM)'));
});

test('the 6" section runs a tapered string with the crossover between sizes',()=>{
 const rows=buildBha(stageById('s6')).stringRows;
 assert.deepEqual(rows.map(r=>r.od),['3-1/2"','5"','5"']);
 assert.equal(rows[1].spec,'NC38 box x NC50 pin');
 assert.ok(stageById('s6').bop.stack.some(e=>/variable bore 3-1\/2" to 5"/.test(e.spec)),'rams cover both pipe sizes');
});

test('BOP stages step up in the right order and rating',()=>{
 const t=id=>stageById(id).bop;
 assert.equal(t('s36').stack.length,0);
 assert.match(t('s26').title,/Diverter/);assert.equal(t('s26').boreIn,29.5);
 assert.equal(t('s17').boreIn,21.25);assert.equal(t('s12').boreIn,13.625);
 for(const id of ['s17','s12','s8','s6']){
  const names=t(id).stack.map(e=>e.name);
  assert.ok(names.some(n=>/Annular/.test(n)),id+' annular');assert.ok(names.some(n=>/Blind/.test(n)),id+' blind/shear');assert.ok(names.some(n=>/Drilling spool/.test(n)),id+' spool');
  assert.ok(names.some(n=>/pipe ram/i.test(n)),id+' pipe rams');
  assert.ok(/Annular/.test(names.at(-2)),id+' annular sits just under the bell nipple');
 }
 assert.ok(t('s12').stack.some(e=>/13-5\/8" 5,000 psi/.test(e.spec)&&/Annular/.test(e.name)),'annular rating differs from the rams');
 assert.ok(t('s12').stack.some(e=>/Casing spool \(B-section\)/.test(e.name)),'B-section is installed before the 13-5/8" stack');
 assert.ok(t('s17').stack.some(e=>/Casing head housing \(A-section\)/.test(e.name)));
 assert.match(JSON.stringify(t('s12').notes),/annular is commonly rated lower/);
});

test('completion is placed relative to the liners and perforations',()=>{
 const c45=stringById('c45'),c7=stringById('c7');
 assert.ok(completion.packerM>c7.topM&&completion.packerM<c45.topM,'packer inside the 7", above the 4-1/2" top');
 const tail=completion.tubing.at(-1);assert.ok(tail.toM<completion.perforations[0]);
 assert.ok(completion.perforations[1]<c45.shoeM-20);
 assert.ok(completion.tubing[0].driftIn<c7.driftIn);
 assert.ok(tail.size==='2-7/8"'&&tail.idIn<c45.driftIn);
 assert.ok(completion.tools.some(t=>/safety valve/.test(t.name)&&t.depthM<=300));
 assert.ok(completion.wellhead.some(w=>/Christmas tree/.test(w.name)));
});

test('depth formatting and the schematic mapping behave',()=>{
 assert.equal(fmt(5000,'m'),'5,000 m');assert.equal(fmt(1000,'ft'),'3,281 ft');assert.equal(fmt(9.4,'m',1),'9.4 m');
 let prev=-1;for(const d of [0,30,62,300,650,1900,2500,3300,4300,5000]){const y=yOf(d);assert.ok(y>prev,'monotonic at '+d);prev=y;}
 assert.equal(yOf(5000),anchors.at(-1)[1]);assert.equal(yOf(9999),anchors.at(-1)[1]);
});

test('program rows and CSV cover every stage and guard against formula injection',()=>{
 const rows=programRows();assert.equal(rows.length,6);assert.equal(rows[3].string,'9-5/8"');
 const csv=toCsv();
 for(const s of stages)assert.ok(csv.includes('"'+sec[s.sectionId].hole+' hole"')||csv.includes(sec[s.sectionId].hole.replace(/"/g,'""')+' hole'),s.id);
 assert.ok(csv.includes('Completion tool')&&csv.includes('Wellhead and tree'));
 assert.ok(!/^[=+@]/m.test(csv.split('\r\n').slice(1).map(l=>l.split(',')[0]).join('\n')),'first cells are not formulas');
});

test('well and package pages agree on sizes',()=>{
 for(const s of stages){
  const pk=byId('hole-'+s.sectionId),g=Object.fromEntries(pk.glance);
  assert.equal(g['Hole size'],sec[s.sectionId].hole);
  assert.ok(g['Casing / liner'].startsWith(stringById(s.stringId).size),s.id+' casing');
 }
 assert.match(Object.fromEntries(byId('hole-6').glance)['Tubing candidates'],/3-1\/2" or 2-7\/8" tubing/);
});

test('related chapters and links exist',()=>{
 const learn=read('learn.html'),js=read('construction.mjs'),html=read('construction.html');
 for(const n of [17,18,19,8,30])assert.ok(learn.includes('id="chapter-'+n+'"'),'chapter '+n);
 assert.ok(js.includes('[17,18,19,8,30]'));
 for(const f of ['packages.html','bha.html','wellbore3d.html'])assert.ok(readFileSync(new URL('../docs/'+f,import.meta.url)).length>0,f);
 for(const id of ['hole-36','hole-26','hole-17-5','hole-12-25','hole-8-5','hole-6','fishing','tubular-running'])assert.ok(byId(id),'package '+id);
 assert.match(html,/Educational only/);assert.match(html,/not a well programme/);
});

test('page is registered, searchable, offline-cached and accessible',()=>{
 const reg=pages.find(p=>p.file==='construction.html');assert.ok(reg);
 assert.ok(read('sitemap.xml').includes('/opendrill/construction.html'));
 assert.ok(read('bha.html').includes('href="./construction.html"'),'in navigation');
 const find=JSON.parse(read('find.json'));
 for(const h of ['','#s36','#s26','#s17','#s12','#s8','#s6','#completion'])assert.ok(find.some(r=>r[1]==='./construction.html'+h),'search '+h);
 const sw=read('sw.js');
 for(const f of ['construction.html','construction.mjs','construction-data.mjs','packages-data.mjs'])assert.ok(sw.includes("'"+f+"'"),'cache '+f);
 const js=read('construction.mjs'),html=read('construction.html');
 assert.ok(!/innerHTML|insertAdjacentHTML|document\.write/.test(js));
 assert.match(html,/<svg id="schematic"[^>]*role="img"[^>]*aria-labelledby/);
 assert.match(js,/role:'tablist'|role:'tab'/);assert.match(js,/ArrowRight/);assert.match(js,/aria-selected/);
 assert.match(js,/scope:'col'/);assert.match(js,/scope:'row'/);assert.match(html,/@media print/);
 assert.match(js,/location\.hash/);
 for(const name of ['Annular velocity'])assert.ok(calculators.some(c=>c.name===name));
});
