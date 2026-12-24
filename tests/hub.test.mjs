import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync,existsSync} from 'node:fs';
import {hubModels,disciplines,byDiscipline,counts,total,DRILLING_CORE,DRILLING_SERVICE} from '../docs/hub-catalogue.mjs';
import {extraModels} from '../docs/extra-models.mjs';
import {calculators} from '../docs/calculators.mjs';
import {serviceCalcs} from '../docs/service-calcs.mjs';
const read=f=>readFileSync(new URL('../docs/'+f,import.meta.url),'utf8');
const model=id=>extraModels.find(m=>m.id===id);
const run=(id,v)=>model(id).run(v).value;
const near=(a,b,tol=1e-6)=>assert.ok(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+' vs '+b);

test('every discipline is covered, ids are unique and counts add up',()=>{
 assert.deepEqual(disciplines.map(d=>d.id),['drilling','reservoir','geology','production','subsea','economics']);
 for(const d of disciplines.slice(1))assert.ok(byDiscipline(d.id).length>=4,d.id);
 assert.equal(new Set(hubModels.map(m=>m.id)).size,hubModels.length);
 assert.equal(DRILLING_CORE,22);assert.equal(DRILLING_SERVICE,24);assert.equal(calculators.length,22);assert.equal(serviceCalcs.length,24);
 assert.deepEqual(counts(),{drilling:46,reservoir:14,geology:9,production:10,subsea:6,economics:4});
 assert.equal(total(),89);
 assert.equal(hubModels.length,43);
});

test('worked values match independent hand calculations',()=>{
 // geology and petrophysics
 near(run('sonic',[55.5,85,189]),(85-55.5)/(189-55.5)*100);
 near(run('bvw',[.2,.3]),.06);
 near(run('timur',[20,20]),0.136*20**4.4/400);
 near(run('geotherm',[70,1.6,10000]),70+1.6*100);
 near(run('overburden',[2.3,10000]),0.433528*2.3*10000);
 near(run('effective-stress',[1,.465,10000]),10000-4650);
 // reservoir
 near(run('bg',[.9,200,3000]),0.02827*.9*(200+459.67)/3000);
 near(run('ct',[.7,.3,0,1e-5,3e-6,1e-4,4e-6]),.7e-5+.3*3e-6+4e-6);
 near(run('pz',[4000,.95,3000,.9,20]),20/(1-(3000/.9)/(4000/.95)));
 near(run('darcy-radial',[100,30,500,1,1.2,745,.328,0]),0.00708*100*30*500/(1.2*Math.log(745/.328)));
 near(run('darcy-radial',[100,30,500,1,1.2,745,.328,5]),0.00708*100*30*500/(1.2*(Math.log(745/.328)+5)));
 near(run('radius-inv',[50,100,.2,1,1e-5]),Math.sqrt(50*100/(948*.2*1*1e-5)));
 near(run('fw',[.5,.2,2,.5]),1/(1+(.5*.5)/(.2*2)));
 near(run('mobility-ratio',[.3,.5,.8,2]),(.3/.5)/(.8/2));
 // production
 near(run('vogel',[1565,3000,1000]),1565*(1-.2*(1/3)-.8*(1/9)));
 near(run('vogel-qmax',[3000,2000,800]),800/(1-.2*(2/3)-.8*(4/9)));
 near(run('flow-eff',[745,.328,5]),Math.log(745/.328)/(Math.log(745/.328)+5));
 near(run('gilbert',[400,32,.5]),400*32**1.89/(435*.5**.546));
 near(run('gaslift',[1000,800,200]),(800-200)*1000/1000);
 near(run('erosional',[100,8]),100/Math.sqrt(8));
 near(run('gas-deliverability',[3000,2000,.01,.85]),.01*(3000**2-2000**2)**.85);
 // subsea
 near(run('sw-pressure',[8.55,5000]),0.052*8.55*5000);
 near(run('buoyancy',[20000,150,64]),20000-150*64);
 near(run('riser-tension',[400000,1.2,.95,6,1]),400000*1.2*6/(.95*(6-1)));
 near(run('barlow',[52000,.5,10.75,.72]),2*52000*.5*.72/10.75);
 near(run('pipeline-dp',[.015,10000,.2,900,2]),.015*(10000/.2)*(900*2*2/2)/1000);
 near(run('line-velocity',[20000,6]),(20000*5.614583/86400)/(Math.PI*(6/12)**2/4),1e-5);
 // economics
 near(run('npv',[10,3,3.5,3.5,3,2.5,10]),-10+3/1.1+3.5/1.1**2+3.5/1.1**3+3/1.1**4+2.5/1.1**5);
 near(run('npv',[10,3,3.5,3.5,3,2.5,0]),-10+15.5);
 near(run('payback',[10,3]),10/3);
 near(run('fd-cost',[250,50]),5);
 near(run('breakeven',[300,200,20,.125]),500/(20*.875));
});

test('round trips: rate formulas reproduce their own inputs',()=>{
 const q=run('gilbert',[400,32,.5]);near(435*.5**.546*q/32**1.89,400);
 const qm=run('vogel-qmax',[3000,2000,800]);near(run('vogel',[qm,3000,2000]),800);
 near(run('vogel',[1000,3000,0]),1000);
 near(run('npv',[15.5,3,3.5,3.5,3,2.5,0]),0);
});

test('invalid inputs are rejected with a clear message',()=>{
 assert.throws(()=>run('ct',[.5,.3,0,1e-5,3e-6,1e-4,4e-6]),/total one/);
 assert.throws(()=>run('vogel',[1565,3000,3500]),/cannot exceed/);
 assert.throws(()=>run('pz',[4000,.95,4000,.95,20]),/below/);
 assert.throws(()=>run('bvw',[1.2,.3]),/at most one/);
 assert.throws(()=>run('payback',[10,-3]));
 assert.throws(()=>run('sonic',[55.5,40,189]),/between/);
 assert.throws(()=>run('effective-stress',[.4,.465,10000]),/cannot exceed/);
 assert.throws(()=>model('bvw').run([.2]),/Complete/);
 assert.throws(()=>run('darcy-radial',[100,30,500,1,1.2,.2,.328,0]),/exceed/);
 assert.ok(run('geotherm',[-20,1.6,10000])<230);
 assert.ok(run('npv',[10,-1,3,3,3,3,10])<run('npv',[10,3,3,3,3,3,10]));
});

test('the Calculators page is the sectioned hub and the worksheets moved out',()=>{
 const page=read('calculators.html');
 for(const d of disciplines)assert.ok(page.includes('id="d-'+d.id+'"'),d.id);
 assert.equal((page.match(/class="hub-card"/g)||[]).length,hubModels.length);
 assert.equal((page.match(/id="example-\d+"/g)||[]).length,22);
 for(const id of ['id="service-calcs"','id="svc-grid"','id="calculators"','id="filter"','id="unit-system"','id="hub-filter"'])assert.ok(page.includes(id),id);
 for(const id of ['drill-string-worksheet','well-builder','section-tool-packages','wob-package','wob-form'])assert.ok(!page.includes('id="'+id+'"'),id);
 assert.match(page,new RegExp('<h1>[^<]*calculators</h1>'));assert.ok(page.includes(String(total())+' calculators'));
 const ws=read('drilling-worksheets.html');
 for(const id of ['drill-string-worksheet','well-builder','section-tool-packages','wob-package','wob-form'])assert.ok(ws.includes('id="'+id+'"'),id);
 for(const src of ['./wob-package.mjs','wob-pdf'])assert.ok(ws.includes(src),src);
 assert.ok(!ws.includes('calculator-workspace.mjs'));
 // every local anchor on both pages points at an element that exists
 for(const [name,html] of [['calculators',page],['worksheets',ws]]){
  const own=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
  for(const [,h] of html.matchAll(/<a [^>]*href="#([^"]+)"/g))assert.ok(own.has(h)||h==='main',name+' #'+h);
 }
});

test('search index and offline cache know about the hub and the worksheets',()=>{
 const find=JSON.parse(read('find.json'));
 for(const m of hubModels)assert.ok(find.some(r=>r[1]==='./calculators.html#hub-'+m.id),m.id);
 assert.ok(find.some(r=>r[1]==='./drilling-worksheets.html'),'page');
 assert.ok(find.some(r=>r[1]==='./drilling-worksheets.html#wob-package'),'wob moved');
 assert.ok(!find.some(r=>/^\.\/calculators\.html#(wob-package|drill-string-worksheet|well-builder|section-tool-packages)$/.test(r[1])),'stale anchors');
 for(const [prefix,n] of [['./calculators.html#calc-',22],['./calculators.html#fc-',24],['./calculators.html#hub-',hubModels.length]])assert.equal(find.filter(r=>r[1].startsWith(prefix)).length,n,prefix);
 const sw=read('sw.js');
 for(const f of ['hub.css','hub-catalogue.mjs','extra-models.mjs','drilling-worksheets.html'])assert.ok(sw.includes("'"+f),f);
 assert.ok(sw.includes("'hub-calculators.mjs?v=5'")&&read('calculators.html').includes('./hub-calculators.mjs?v=5'),'script version matches cache');
 for(const f of ['hub-calculators.mjs','hub.css','extra-models.mjs','hub-catalogue.mjs','drilling-worksheets.html'])assert.ok(existsSync(new URL('../docs/'+f,import.meta.url)),f);
 // links elsewhere follow the moved worksheet
 assert.ok(read('bha.html').includes('./drilling-worksheets.html#wob-package'));
});

test('every extra model has a source, an explanation, limits and at least one step',()=>{
 for(const m of extraModels){
  assert.match(m.source,/^https:\/\//,m.id);
  assert.ok(m.why.length>20&&m.derive.length>40&&m.limit.length>20,m.id);
  assert.ok(m.run(m.fields.map(f=>f[1])).steps.length>=1,m.id);
  assert.ok(Number.isFinite(m.run(m.fields.map(f=>f[1])).value),m.id);
 }
});
