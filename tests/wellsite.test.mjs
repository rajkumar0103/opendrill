import {test} from 'node:test';
import assert from 'node:assert/strict';
import {killSheet,strokes,rop,spp,cement,capacity} from '../docs/wellsite.mjs';
const near=(a,b,t=.05)=>assert.ok(Math.abs(a-b)<t,a+' vs '+b);
test('kill sheet worked example and round-up of kill weight',()=>{
 const r=killSheet({mw:10,tvd:10000,sidpp:520,scrp:600});
 near(r.hydrostatic,5200);assert.equal(r.kmw,11);assert.equal(r.icp,1120);near(r.fcp,660);
 assert.equal(killSheet({mw:10,tvd:10000,sidpp:521,scrp:600}).kmw,11.1);
});
test('strokes, ROP, SPP and cement volumes',()=>{
 const s=strokes({pipeId:4.276,pipeOd:5,hole:8.5,length:10000,liner:6,stroke:12,efficiency:95});
 near(s.output,.0997,.0001);near(s.inside,177.6);near(s.annulus,459,.1);
 assert.equal(rop({footage:450,hours:9}),50);assert.equal(spp({surface:100,string:1100,bit:1300,annulus:260}),2760);
 const c=cement({hole:12.25,casingOd:9.625,casingId:8.681,openLength:2000,excess:30,shoeTrack:80,collarDepth:8000,yieldFt3:1.18});
 near(c.annulus,145.1,.1);near(c.track,5.9,.1);assert.equal(c.sacks,Math.ceil(c.total*5.6146/1.18));
});
test('invalid inputs are rejected',()=>{
 assert.throws(()=>capacity(5,8));assert.throws(()=>rop({footage:1,hours:0}));assert.throws(()=>killSheet({mw:NaN,tvd:1,sidpp:0,scrp:1}));
});
test('step-by-step working ends on the calculated answers',async()=>{
 const {working}=await import('../docs/wellsite.mjs');
 assert.match(working.kill({mw:10,tvd:10000,sidpp:520,scrp:600}).at(-1),/= 660 psi/);
 assert.match(working.cement({hole:12.25,casingOd:9.625,casingId:8.681,openLength:2000,excess:30,shoeTrack:80,collarDepth:8000,yieldFt3:1.18}).join(' '),/rounded up to 718\./);
 assert.throws(()=>working.rop({footage:1,hours:0}));
});
