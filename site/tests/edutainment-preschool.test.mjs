import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {preschool,playable,caregiverActivities,pathTo,stages} from '../src/edutainment/catalog.mjs';
import {preschoolContent} from '../src/edutainment/preschool-content.mjs';
import {caregiverContent} from '../src/edutainment/caregiver-content.mjs';
test('full catalog links 63 games and nine distinct caregiver-only cards',()=>{
 assert.equal(preschool.activities.length,9);assert.equal(playable.length,63);assert.equal(caregiverActivities.length,9);assert.equal(stages.flatMap(s=>s.activities).length,72);
 assert.deepEqual(preschool.activities.filter(a=>a.status==='draft').map(a=>a.id),['alif']);
 assert.equal(new Set(Object.values(preschoolContent).map(x=>x.type)).size,9);
 for(const a of preschool.activities){assert.ok(preschoolContent[a.id].rounds.length>=4);if(a.status==='playable')assert.ok(a.code&&a.source);}
 for(const a of caregiverActivities){assert.equal(a.status,'caregiver');const c=caregiverContent[a.id];assert.equal(c.steps.length,3);for(const k of ['materials','age','safety'])assert.ok(c[k].ms&&c[k].en);assert.ok(!playable.includes(a));}
});
test('preschool counts, matching words and patterns use valid targets',()=>{
 for(const r of preschoolContent.bakul.rounds)assert.ok(r.target>=1&&r.target<=10);
 for(const r of preschoolContent.finder.rounds)assert.ok(r.targets.every(x=>r.objects.some(o=>o[1]===x)));
 for(const r of preschoolContent.cantum.rounds)assert.equal(r.parts.join(''),r.word);
 for(const r of preschoolContent.corak.rounds)assert.ok(r.answer.every(x=>r.palette.includes(x)));
 for(const r of preschoolContent.kebun.rounds)assert.ok(r.subjects.every(x=>x[2].every(y=>r.tools.includes(y))));
 for(const r of preschoolContent.alif.rounds)assert.equal(r.others.filter(x=>x===r.letter).length,1);
 assert.ok(new Set(preschoolContent.sahabat.rounds.map(r=>r.answer)).size>1);
});
test('all caregiver pages are printable, no game runtime, no sound controls or remote assets',()=>{
 if(!existsSync('dist'))return;
 for(const lang of ['ms','en']){
  const hub=readFileSync('dist/'+pathTo(lang).slice(1)+'index.html','utf8');
  for(const a of caregiverActivities){
   const path=pathTo(lang,a.id+'/');assert.ok(hub.includes(path));
   const page=readFileSync('dist'+path+'index.html','utf8');assert.match(page,/data-caregiver=/);assert.match(page,/window\.print\(\)/);assert.doesNotMatch(page,/data-game=|id="game-sound-toggle"|id="check-button"/);
   assert.doesNotMatch(page,/<(?:script|img|iframe)[^>]+src="https?:\/\//i);
  }
 }
});
