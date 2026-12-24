import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {motionOffset,pointOnPath,MOTION_PATCHES,SCENE_WIDTH,SCENE_HEIGHT,startFieldMotion} from '../docs/field-motion.mjs';
const read=n=>readFileSync(new URL('../docs/'+n,import.meta.url),'utf8');
test('layer movement is bounded, continuous and periodic',()=>{
 for(const t of [0,.1,1,6,12,120]){
  assert.ok(Math.abs(motionOffset(t,19,15))<=19);
  assert.ok(Math.abs(motionOffset(t+15,19,15)-motionOffset(t,19,15))<1e-9);
 }
 for(const p of MOTION_PATCHES){
  assert.ok(p.x>=0&&p.y>=0&&p.x+p.w<=SCENE_WIDTH&&p.y+p.h<=SCENE_HEIGHT);
  assert.ok(p.feather>0&&p.feather*2<Math.min(p.w,p.h));
 }
 assert.deepEqual([...new Set(MOTION_PATCHES.map(p=>p.kind))].sort(),['aircraft','satellite','vessel','wave']);
});
test('signals interpolate by path distance and clamp endpoints',()=>{
 const points=[[0,0],[3,0],[3,4]];
 assert.deepEqual(pointOnPath(points,0),[0,0]);
 assert.deepEqual(pointOnPath(points,3/7),[3,0]);
 assert.deepEqual(pointOnPath(points,1),[3,4]);
 assert.deepEqual(pointOnPath(points,-1),[0,0]);
 assert.deepEqual(pointOnPath(points,2),[3,4]);
 assert.deepEqual(pointOnPath([[1,2],[1,2]],.5),[1,2]);
});
test('field page has static art fallback, motion canvas and opt-in control',()=>{
 const s=read('field.html'),css=read('landing.css'),js=read('field-motion.mjs');
 assert.match(s,/<img class="field-atlas-art"/);
 assert.match(s,/<canvas id="field-animation"[^>]+aria-hidden="true"/);
 assert.match(s,/id="field-motion-toggle"[^>]+hidden/);
 assert.ok(s.includes('./field-motion.mjs'));
 assert.match(css,/\.field-animation\{[^}]*pointer-events:none/);
 assert.match(js,/prefers-reduced-motion: reduce/);
 assert.match(js,/visibilitychange/);
 assert.match(js,/IntersectionObserver/);
 assert.equal(startFieldMotion({getElementById:()=>null,querySelector:()=>null},{}),null);
});
