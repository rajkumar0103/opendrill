import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {trajectory,parseSurvey,sample} from '../docs/survey.mjs';import {surveyWorked} from '../docs/survey-worked.mjs';import {makeReport,surveyReport} from '../docs/report.mjs';
test('academy has four levels and complete learning sections',()=>{const s=readFileSync(new URL('../docs/learn.html',import.meta.url),'utf8');assert.equal((s.match(/class="academy-chapter panel"/g)||[]).length,31);for(const l of ['foundation','core','advanced','professional'])assert.ok(s.includes('data-level="'+l+'"'));for(const phrase of ['Start here · in plain English','Engineering fundamentals','Go deeper · graduate-level concepts','Worked classroom example','Key terminology','Check your understanding','Reveal answer and explanation'])for(const chapter of s.matchAll(/<article class="academy-chapter panel"[\s\S]*?<\/article>/g))assert.ok(chapter[0].includes(phrase),phrase+' missing from '+chapter[0].slice(0,100));});
test('survey worked steps include tangent and interval arithmetic',()=>{const rows=trajectory(parseSurvey(sample)),s=surveyWorked(rows);assert.equal(s.length,rows.length);for(const interval of s.slice(1))for(const name of ['Dot product terms','Cross product N','Cross product E','Cross product D','Dogleg radians','Ratio factor','North increment','East increment','TVD increment','Dogleg severity','Horizontal closure'])assert.ok(interval.rows.some(r=>r[0]===name));assert.ok(makeReport(surveyReport(rows)).includes('Worked interval 5'));});
test('survey trace handles vertical and azimuth wrap',()=>{for(const r of [[[0,0,0],[100,0,270]],[[0,90,359],[100,90,1]],[[0,0,0],[100,90,90]]])assert.equal(surveyWorked(trajectory(r)).length,2);});

test('academy offers a compact reading view that keeps the opened chapter readable',()=>{
 const html=readFileSync(new URL('../docs/learn.html',import.meta.url),'utf8');
 assert.match(html,/<button id="academy-compact" type="button" aria-pressed="true">/);
 const reader=readFileSync(new URL('../docs/reader.mjs',import.meta.url),'utf8');
 assert.ok(html.includes('reader.mjs'));
 assert.ok(reader.includes('jump.onchange'));
 assert.ok(reader.includes("addEventListener('hashchange'"));
});
import {lessons} from '../docs/lessons-data.mjs';
import {order,adjacent,urlFor,stages} from '../docs/sequence.mjs';
test('one lifecycle route covers every existing lesson and chapter once in both directions',()=>{
 assert.equal(stages.length,11);
 assert.equal(order.length,31+lessons.length);
 assert.deepEqual(new Set(order),new Set([...lessons.map(l=>l.id),...Array.from({length:31},(_,i)=>i+1)]));
 for(let i=1;i<order.length;i++){
  assert.equal(adjacent(order[i-1],1),urlFor(order[i]));
  assert.equal(adjacent(order[i],-1),urlFor(order[i-1]));
 }
});
