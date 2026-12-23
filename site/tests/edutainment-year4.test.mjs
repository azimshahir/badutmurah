import test from 'node:test';
import assert from 'node:assert/strict';
import {year4,playable} from '../src/edutainment/catalog.mjs';
import {year4Content,ledgerAnswer,gridMetrics,fractionText,shadowClass,shadowCorrect} from '../src/edutainment/year4-content.mjs';
test('nine unique Year 4 worlds and 54 playable reviews, Jawi draft',()=>{
 assert.equal(year4.activities.length,9);assert.equal(playable.length,54);assert.equal(new Set(Object.values(year4Content).map(a=>a.type)).size,9);assert.deepEqual(year4.activities.filter(a=>a.status==='draft').map(a=>a.id),['rangkai']);
 for(const a of year4.activities){assert.ok(year4Content[a.id].rounds.length>=3);if(a.status==='playable')assert.ok(a.source&&a.code);}
});
test('ledger calculations are exact integer sen and all supplied answers match',()=>{
 const r=year4Content.pasar.rounds;assert.deepEqual(r.map(ledgerAnswer),r.map(x=>x.answer));assert.ok(r.some(x=>x.receipts.every(y=>y.kind==='out')));assert.ok(r.some(x=>x.receipts.every(y=>y.kind==='in')));
 for(const q of r)assert.ok(q.receipts.length<=2&&q.answer>=0&&q.answer<=10000000);
});
test('blueprint metrics count exposed edges, recognize rectangles, and targets fit 8×8',()=>{
 assert.deepEqual(gridMetrics([0,1,8,9]),{area:4,perimeter:8,width:2,height:2,rectangular:true});
 assert.deepEqual(gridMetrics([0,1,8]),{area:3,perimeter:8,width:2,height:2,rectangular:false});assert.equal(gridMetrics([7,8]).perimeter,8);
 for(const r of year4Content.arkitek.rounds){let found=false;for(let w=1;w<=8;w++)for(let h=1;h<=8;h++){const cells=Array.from({length:w*h},(_,k)=>Math.floor(k/w)*8+k%w),m=gridMetrics(cells);if(m.area===r.area&&m.perimeter===r.perimeter)found=true;}assert.ok(found);}
});
test('recipe fractions reduced accurately and targets reachable without floating point',()=>{
 assert.equal(fractionText(6),'1/2');assert.equal(fractionText(15),'1 1/4');assert.equal(fractionText(10),'5/6');assert.equal(fractionText(24),'2');
 for(const r of year4Content.resipi.rounds){const reachable=new Set([0]);for(let n=0;n<=36;n++)if(reachable.has(n))for(const scoop of r.spoons)if(n+scoop<=36)reachable.add(n+scoop);assert.ok(reachable.has(r.target));}
});
test('shadow model measures relative distance and distinguishes opacity',()=>{
 assert.equal(shadowClass(85,'opaque'),'large');assert.equal(shadowClass(10,'opaque'),'small');assert.equal(shadowClass(45,'opaque'),'medium');assert.equal(shadowClass(85,'transparent'),'none');assert.equal(shadowClass(10,'translucent'),'faint');
});
test('adjective, English case and transformation chain keys uniquely match choices',()=>{
 for(const r of year4Content.sifat.rounds){assert.equal(new Set(r.traits.map(x=>x[1]).concat(r.decoys)).size,r.traits.length+r.decoys.length);}
 for(const r of year4Content.detective.rounds){assert.ok(r.places[r.answer]);assert.ok(r.summary[r.summaryAnswer]);assert.equal(r.story.length,2);}
 for(const r of year4Content.tenaga.rounds)assert.equal(new Set(r.steps.concat(r.extra)).size,r.steps.length+r.extra.length);
 for(const r of year4Content.rangkai.rounds)assert.ok(r.words.length>=3&&r.extra.length>=2);
});

test('shadow size/opacity missions accept any shape unless the prompt specifies one',()=>{
 const r=year4Content.bayang.rounds;
 assert.ok(shadowCorrect(r[0],85,'opaque','square'));
 assert.ok(shadowCorrect(r[1],10,'opaque','triangle'));
 assert.ok(shadowCorrect(r[3],45,'transparent','square'));
 assert.equal(shadowCorrect(r[2],45,'opaque','triangle'),false);
 assert.ok(shadowCorrect(r[2],45,'opaque','square'));
 assert.equal(shadowCorrect(r[4],45,'translucent','circle'),false);
 assert.ok(shadowCorrect(r[4],45,'translucent','square'));
 assert.equal(shadowCorrect(r[5],85,'opaque','square'),false);
 assert.ok(shadowCorrect(r[5],85,'opaque','triangle'));
});
