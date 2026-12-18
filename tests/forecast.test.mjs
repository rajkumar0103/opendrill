import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {lessons,solve} from '../docs/forecast-models.mjs';
import {plot} from '../docs/forecast-plot.mjs';
const [decline,gas,vogel,node]=lessons;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+' vs '+b);
for(const [i,m] of lessons.entries())test(m.name+' starting result and chart',()=>{
 const v=m.fields.map(f=>f[1]),r=solve(m,v);
 near(r.value,[330816.3756326831,100,868,1200][i]);
 assert.doesNotMatch(plot(r),/NaN|Infinity|undefined/);
 assert.throws(()=>solve(m,[]));
 assert.throws(()=>solve(m,[NaN,...v.slice(1)]));
});
test('Exponential integral agrees with midpoint quadrature, including flat production',()=>{
 for(const d of [0,1,20,80]){
 const r=solve(decline,[1000,d,60]);let sum=0;
 for(let i=0;i<20000;i++)sum+=r.curves[0][1]((i+.5)*60/20000);
 near(r.value,sum*365*5/20000);
 }
});
test('Dry gas depletion recovers known inventory and rejects inconsistent pressure surveys',()=>{
 for(const withdrawal of [5,10,30,60]){
 const p=4000*(1-withdrawal/100)*.85;
 near(solve(gas,[3600,.9,p,.85,withdrawal]).value,100);
 }
 assert.throws(()=>solve(gas,[3600,.9,3400,.85,20]),/fall/);
 assert.throws(()=>solve(gas,[3600,.9,4000,1.2,20]));
});
test('Vogel reproduces the measured point and both endpoints',()=>{
 for(const [p,q] of [[0,1000],[1500,700],[3000,0]])near(solve(vogel,[3000,1500,700,p]).value,q);
 assert.throws(()=>solve(vogel,[3000,3000,700,900]));
 assert.throws(()=>solve(vogel,[3000,1500,700,3200]));
});
test('Matched rates close both pressure equations and no forward flow has no marker',()=>{
 for(const j of [.5,2,4,5])for(const k of [0,.5,2]){
 const r=solve(node,[3000,1800,j,k]);
 near(3000-r.value/j,1800+k*r.value);
 }
 for(const b of [3000,3400]){
 const r=solve(node,[3000,b,2,.5]);assert.equal(r.value,0);assert.equal(r.point,null);
 }
});
test('52 questions and follow-ups have distinct indexed deep links',()=>{
 const read=f=>readFileSync(new URL('../docs/'+f,import.meta.url),'utf8');
 const html=read('forecast.html'),idx=JSON.parse(read('find.json')).filter(x=>x[1].startsWith('./forecast.html#'));
 assert.equal(new Set(idx.map(x=>x[0])).size,108);
 assert.equal(new Set(idx.map(x=>x[1])).size,108);
 for(const [,url] of idx)assert.ok(html.includes('id="'+url.split('#')[1]+'"'));
 for(const lesson of lessons)assert.equal(html.split('data-pair="'+lesson.id+'-').length-1,13);
 for(const file of ['forecast.html','forecast.css','forecast.mjs','forecast-models.mjs','forecast-plot.mjs'])assert.ok(read('sw.js').includes("'"+file+"'"));
});
