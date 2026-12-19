import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {analyse,bhaPackages,buoyancyFactor,steelWeight} from '../docs/wob.mjs';
import {byId} from '../docs/packages-data.mjs';
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
const close=(a,b,t=1e-6)=>assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)),a+' vs '+b);
const collar=(n,extra={})=>({kind:'collar',name:'Collars',n,len:30,w:150,od:8,id:2.8125,bha:true,...extra});

test('buoyancy and collar weight match hand calculations',()=>{
 close(buoyancyFactor(10),1-10/65.5);
 assert.ok(Math.abs(steelWeight(8,2.8125)-149.8)<0.6);
 assert.throws(()=>buoyancyFactor(0));assert.throws(()=>buoyancyFactor(65.5));
});
test('single collar section: air, buoyed and axial weight, WOB limit and neutral point',()=>{
 const a=analyse({mud:10,inclination:30,target:20000,factor:0.85,sections:[collar(10)]});
 const bf=1-10/65.5,air=10*30*150,axial=air*bf*Math.cos(Math.PI/6);
 close(a.rows[0].air,45000);close(a.rows[0].axial,axial);
 close(a.maxWob,0.85*axial);close(a.required,20000/0.85);
 close(a.np.at,20000/(axial/300));            // neutral point, feet above bit
 assert.equal(a.ok,a.margin>=0);
});
test('jar present: only weight below it counts and an under-weighted jar is flagged',()=>{
 const s=[collar(4,{name:'low'}),{kind:'jar',name:'Jar',n:1,len:32,w:150,od:8,id:2.8125,bha:true},collar(10,{name:'high'})];
 const a=analyse({mud:10,target:30000,factor:0.85,sections:s});
 const bf=1-10/65.5;close(a.governing,4*30*150*bf);
 assert.equal(a.jar.ok,false);
 const b=analyse({mud:10,target:10000,factor:0.85,sections:s});assert.equal(b.jar.ok,true);
});
test('shortfall reports whole collar joints to add; surplus reports joints to remove',()=>{
 const short=analyse({mud:10,target:60000,factor:0.85,sections:[collar(5)]});
 assert.equal(short.ok,false);
 const need=short.joint.add;assert.ok(need>=1);
 const fixed=analyse({mud:10,target:60000,factor:0.85,sections:[collar(5+need)]});assert.ok(fixed.ok);
 const fewer=analyse({mud:10,target:60000,factor:0.85,sections:[collar(5+need-1)]});assert.ok(!fewer.ok);
});
test('invalid inputs are rejected with clear errors',()=>{
 const base={mud:10,target:20000,factor:0.85,sections:[collar(3)]};
 assert.throws(()=>analyse({...base,inclination:90}),/inclination/i);
 assert.throws(()=>analyse({...base,factor:1.5}),/design factor/i);
 assert.throws(()=>analyse({...base,target:0}),/target/i);
 assert.throws(()=>analyse({...base,sections:[collar(2.5)]}),/whole number/);
 assert.throws(()=>analyse({...base,sections:[collar(3,{id:9})]}),/ID smaller/);
 assert.throws(()=>analyse({...base,sections:[collar(0)]}),/at least one section/);
 assert.throws(()=>analyse({...base,sections:[collar(3,{bha:false})]}),/Carries compression/);
});
test('every teaching package matches the equipment packages page and passes its own target',()=>{
 const inch=t=>{const m=t.match(/^(\d+)(?:-(\d+)\/(\d+))?"/);return +m[1]+(m[2]?+m[2]/+m[3]:0)};
 for(const p of bhaPackages){
  const pk=byId('hole-'+p.id);assert.ok(pk,p.id);
  const dc=pk.groups.flatMap(g=>g.items).find(i=>i.item==='Drill collars');
  const low=p.rows.find(r=>r.name==='Drill collars below the jar');
  assert.equal(low.od,inch(dc.size),'collar OD for '+p.id);
  const a=analyse({mud:p.mud,inclination:0,target:p.target,factor:0.85,sections:p.rows});
  assert.ok(a.ok,p.id+' margin '+a.margin);
  assert.ok(a.np.inBha,p.id+' neutral point inside collars');
  if(a.jar)assert.ok(a.jar.ok,p.id+' jar');
 }
});
test('calculators page wires the WOB section and it works offline',()=>{
 const h=read('calculators.html');
 for(const v of ['id="wob-package"','id="wob-form"','id="wob-table"','./wob-package.mjs','./packages.html','Educational only'])assert.ok(h.includes(v),v);
 const sw=read('sw.js');for(const f of ['wob.mjs','wob-package.mjs'])assert.ok(sw.includes("'"+f+"'"),f);
 assert.doesNotMatch(read('wob-package.mjs'),/innerHTML|insertAdjacentHTML|document\.write/);
});
