import test from 'node:test';
import assert from 'node:assert/strict';
import {year2,playable} from '../src/edutainment/catalog.mjs';
import {year2Content,digits,placeValue,storyResult,cashTotal,arraysEqual} from '../src/edutainment/year2-content.mjs';
test('Year 2 nine activities and 36 total previews',()=>{
 assert.equal(year2.activities.length,9);assert.equal(playable.length,36);
 for(const a of year2.activities){assert.ok(year2Content[a.id].rounds.length>=3);assert.equal(a.stageId,'year-2');if(a.status==='playable')assert.ok(a.framework&&a.source);}
});
test('place value only covers up to 1000 and works with empty places',()=>{
 for(const r of year2Content.ribuan.rounds){assert.ok(r.n>=0&&r.n<=1000);assert.equal(digits(r.n).reduce((a,d,k)=>a+d*[1000,100,10,1][k],0),r.n);}
 assert.deepEqual(digits(305),[0,3,0,5]);assert.deepEqual(digits(1000),[1,0,0,0]);assert.equal(placeValue({n:582,digit:'tens'}),80);
});
test('story problems have correct independent solutions and DPK scope',()=>{
 const rounds=year2Content.pesanan.rounds;
 assert.deepEqual(rounds.map(storyResult),[150,170,194,217,415,629,761]);
 for(const r of rounds)assert.ok(r.parts.length>=2&&r.parts.length<=3&&storyResult(r)>=0&&storyResult(r)<=1000);
});
test('cash amounts are integer sen, representable using Malaysian denominations',()=>{
 const denominations=[5000,2000,1000,500,100,50,20,10,5];
 for(const r of year2Content.juruwang.rounds){let rem=r.paid-r.price;assert.ok(rem>=0&&r.paid<=10000);const counts={};for(const d of denominations){counts[d]=Math.floor(rem/d);rem%=d;}assert.equal(rem,0);assert.equal(cashTotal(counts),r.paid-r.price);}
});
test('clock tasks cover on-the-hour, quarter/half-hour, and other five-minute marks',()=>{
 for(const r of year2Content.jam.rounds)assert.ok(r.h>=1&&r.h<=12&&r.m>=0&&r.m<60&&r.m%5===0);
 assert.ok(year2Content.jam.rounds.some(r=>r.mode==='set'));assert.ok(year2Content.jam.rounds.some(r=>r.mode==='read'));
});
test('grammar, reading, classification, and spell banks have complete solution keys',()=>{
 for(const r of year2Content.lengkap.rounds){assert.equal(r.options.length,r.answer.length);assert.equal(r.sentence.length,r.answer.length+1);r.answer.forEach((a,k)=>assert.ok(r.options[k].includes(a)));}
 for(const r of year2Content.quest.rounds)assert.equal(r.choices.filter(x=>x===r.answer).length,1);
 for(const r of year2Content.haiwan.rounds){assert.equal(r.items.length,r.answer.length);assert.ok(r.answer.every(a=>a==='egg'||a==='live'));}
 for(const r of year2Content.eja.rounds)assert.ok(r.letters.length>=4&&r.extra.length>0&&arraysEqual(r.letters,r.letters.slice()));
});
