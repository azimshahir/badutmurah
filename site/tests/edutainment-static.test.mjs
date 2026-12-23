import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {stages,year1,playable,pathTo} from '../src/edutainment/catalog.mjs';
import {activityContent,queueRounds,queueAnswers,bondRounds,bondCorrect,orderCorrect,queueNames} from '../src/edutainment/game-content.mjs';
test('all eight stages have nine distinct one-word missions, preschool through Year 6 and caregiver activities are linked',()=>{
 assert.equal(stages.length,8);
 assert.equal(stages.flatMap(s=>s.activities).length,72);
 const names=stages.flatMap(s=>s.activities.map(a=>a.name));
 assert.equal(new Set(names).size,72);
 for(const stage of stages){
   assert.equal(stage.activities.length,9);
   for(const a of stage.activities){
    assert.match(a.name,/^\p{L}+$/u);
    assert.ok(a.subject.ms&&a.subject.en&&a.topic.ms&&a.topic.en);
    if(!['year-1','year-2','year-3','year-4','year-5','year-6','preschool'].includes(stage.id))assert.equal(a.status,'caregiver');
   }
 }
 assert.equal(year1.activities.length,9);
 assert.equal(playable.filter(a=>a.status==='playable').length,53);
 assert.deepEqual(playable.filter(a=>a.status==='draft').map(a=>a.id),['match','sambung','lengkap','quest','eja','padanan','rangkai','petikan','jelajah','alif']);
 for(const a of playable){
   assert.ok(activityContent[a.id]?.rounds.length);
   if(a.status==='playable')assert.ok(a.code&&a.source.startsWith('https://'));
   else assert.equal(a.code,undefined);
 }
});
test('ordinal answers remain in range and reflect front direction; progression covers ten positions',()=>{
 for(const r of queueRounds){
  const expected=queueAnswers(r);
  assert.equal(expected.length,r.mode==='pair'?2:1);
  assert.ok(expected.every(i=>i>=0&&i<r.size));
  assert.equal(r.from==='right'?r.size-expected[0]:expected[0]+1,r.rank);
  if(r.mode==='after')assert.equal(r.rank,r.clue+1);
  if(r.mode==='before')assert.equal(r.rank,r.clue-1);
  if(r.mode==='pair')assert.equal(r.from==='right'?r.size-expected[1]:expected[1]+1,r.second);
 }
 assert.equal(queueNames.length,10);
 assert.ok(queueRounds.some(r=>r.rank===10));
 assert.ok(queueRounds.some(r=>r.from==='right'));
});
test('number bond logic accepts correct solutions and requires a genuinely different later pair',()=>{
 for(const r of bondRounds){
  let options=[];
  for(let a=0;a<=9;a++)for(let b=0;b<=9;b++)if(bondCorrect(r,a,b,r.different?[1,7]:null))options.push([a,b]);
  assert.ok(options.length);
  assert.ok(options.every(([a,b])=>a+b===r.target));
  if(r.fixed!==null)assert.deepEqual(options,[[r.fixed,r.target-r.fixed]]);
  if(r.different)assert.ok(!options.some(([a,b])=>a===1&&b===7||a===7&&b===1));
 }
 assert.equal(bondCorrect({target:8,fixed:null},0,8),false);
 assert.equal(bondCorrect({target:8,fixed:null},4.5,3.5),false);
 assert.equal(bondCorrect({target:8,fixed:null,different:true},6,2,[2,6]),false);
 assert.equal(bondCorrect({target:8,fixed:null,different:true},3,5,[2,6]),true);
});
test('each choice and ordered-token round has a valid unique answer key',()=>{
 for(const content of Object.values(activityContent)){
  if(content.type==='choice')for(const round of content.rounds){
    assert.equal(round.choices.filter(c=>c.id===round.answer).length,1);
    assert.equal(new Set(round.choices.map(c=>c.id)).size,round.choices.length);
    assert.ok(round.hint.ms&&round.hint.en&&round.explain.ms&&round.explain.en);
  }
  if(content.type==='order')for(const round of content.rounds){
    assert.ok(orderCorrect(round,round.answer));
    assert.ok(!orderCorrect(round,[]));
    assert.ok(!orderCorrect(round,[...round.answer,'extra']));
  }
 }
});
test('both locales have genuine static game routes and no remote resource tags in child layouts',()=>{
 if(!existsSync('dist'))return;
 for(const locale of ['ms','en']){
  const hub=pathTo(locale).slice(1);
  const html=readFileSync('dist/'+hub+'index.html','utf8');
  assert.equal((html.match(/class="mission-card/g)||[]).length,72);
  for(const localeGame of playable){
   const p='dist/'+pathTo(locale,localeGame.id+'/').slice(1)+'index.html';
   const body=readFileSync(p,'utf8');
   assert.match(body,/data-game=/);
   assert.match(body,/meta name="robots" content="noindex,nofollow"/);
   assert.doesNotMatch(body,/<(?:script|link|img|iframe)[^>]+(?:src|href)="https?:\/\/(?!badutmurah\.my\/)/i);
   assert.doesNotMatch(body,/wa\.me|fonts\.googleapis|google-analytics|googletagmanager/);
   assert.ok(html.includes(pathTo(locale,localeGame.id+'/')));
  }
 }
});
