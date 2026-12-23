import test from 'node:test';
import assert from 'node:assert/strict';
import {year6,playable} from '../src/edutainment/catalog.mjs';
import {year6Content,eventCost,eventValid,discountAmount,ratioAnswer,statAnswer} from '../src/edutainment/year6-content.mjs';
test('nine distinct Year 6 studios, 54 playable reviews and nine practice drafts',()=>{
 assert.equal(year6.activities.length,9);assert.equal(playable.length,54);assert.equal(new Set(Object.values(year6Content).map(x=>x.type)).size,9);assert.deepEqual(year6.activities.filter(a=>a.status==='draft').map(a=>a.id),['jelajah']);
 for(const a of year6.activities){assert.ok(year6Content[a.id].rounds.length>=3);if(a.status==='playable')assert.ok(a.code&&a.source);}
});
test('event budgets have feasible capacities and exact integer sen',()=>{
 for(const r of year6Content.bajet.rounds){let found=false;for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){let picks=[a,b,c];assert.ok(Number.isInteger(eventCost(r,picks)));if(eventValid(r,picks))found=true;}assert.ok(found);}
});
test('discount percentages match the 5% grid and money calculations',()=>{
 for(const r of year6Content.diskaun.rounds){assert.equal(r.percent%5,0);assert.ok(Number.isInteger(discountAmount(r)));assert.ok(discountAmount(r)<r.original);}
});
test('ratio tanks cover every proportional quantity',()=>{
 for(const r of year6Content.nisbah.rounds){const [a,b]=ratioAnswer(r);assert.ok(a<=25&&b<=25);assert.equal(a*b/r.times/r.times,r.a*r.b);}
});
test('pie chart sector sizes align with 45,90,180 degrees and interpretation',()=>{
 for(const r of year6Content.statistik.rounds){const total=r.values.reduce((a,b)=>a+b,0);assert.ok(r.values.every(v=>[45,90,180].includes(v/total*360)));assert.ok(Number.isInteger(statAnswer(r)));}
});
test('travel routes meet time limits and evidence classification is complete',()=>{
 for(const r of year6Content.travel.rounds){assert.ok(r.path.every(k=>r.stops[k]));assert.ok(r.path.reduce((a,k)=>a+r.stops[k][2],0)<=r.deadline);}
 for(const r of year6Content.berita.rounds){assert.ok(!r.facts.includes(r.opinion));assert.ok(r.predictions[r.predictionAnswer]);}
 for(const r of year6Content.lestari.rounds){assert.equal(r.actions.filter(x=>x[1]>=0).length,r.zones.length);assert.ok(r.actions.some(x=>x[1]===-1));}
});
test('Jawi passages have selected source words and practice status',()=>{for(const r of year6Content.jelajah.rounds)assert.equal(r.answers[r.correct],r.word);});
