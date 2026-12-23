import test from 'node:test';
import assert from 'node:assert/strict';
import {year3,playable} from '../src/edutainment/catalog.mjs';
import {year3Content,objects,fractionEqual,orderTotal,bagEqual,clockText} from '../src/edutainment/year3-content.mjs';
test('Year 3 distinct worlds, 36 total review previews, explicit draft status',()=>{
 assert.equal(year3.activities.length,9);assert.equal(playable.length,36);assert.equal(new Set(Object.values(year3Content).map(x=>x.type)).size,9);
 assert.deepEqual(year3.activities.filter(a=>a.status==='draft').map(a=>a.id),['padanan']);
 for(const a of year3.activities){assert.ok(year3Content[a.id].rounds.length>=3);assert.equal(a.stageId,'year-3');if(a.status==='playable')assert.ok(a.code&&a.source.startsWith('https://'));}
});
test('all factory grouping problems stay in curriculum range and exactly divisible',()=>{
 for(const r of year3Content.kilang.rounds){const total=r.boxes*r.per*r.unit;assert.ok(total>=1&&total<=10000);assert.equal(total/r.boxes,r.per*r.unit);assert.ok(r.per>=1&&r.boxes<=9);}
});
test('pizza equal partitions support each solution; numerator/denominator comparison is exact',()=>{
 for(const r of year3Content.pizza.rounds){assert.ok(r.n<r.d&&r.d<=10);assert.ok(r.cuts.some(n=>Number.isInteger(n*r.n/r.d)&&fractionEqual(n*r.n/r.d,n,r.n,r.d)));assert.ok(r.cuts.every(n=>n>=2&&n<=10));}
 assert.ok(fractionEqual(4,8,1,2));assert.ok(!fractionEqual(3,8,1,2));
});
test('timeline operations include addition, subtraction and crossing hour; five minute boundaries',()=>{
 const r=year3Content.tempoh.rounds;assert.ok(r.some(x=>x.end<x.start));assert.ok(r.some(x=>Math.floor(x.start/60)!==Math.floor(x.end/60)));for(const x of r){assert.ok(x.start>=0&&x.end>=0&&x.start%5===0&&x.end%5===0);}
 assert.equal(clockText(735),'12:15');assert.equal(clockText(790),'13:10');
});
test('market totals use integer sen and correct denomination change, duplicates and discount covered',()=>{
 const rs=year3Content.runcit.rounds;assert.ok(rs.some(r=>new Set(r.list).size<r.list.length));assert.ok(rs.some(r=>r.discount>0));
 for(const r of rs){assert.ok(orderTotal(r)>=0&&orderTotal(r)<=r.payment);let n=r.payment-orderTotal(r);for(const d of [5000,2000,1000,500,100,50,20,10,5])n%=d;assert.equal(n,0);}
 assert.ok(bagEqual(['book','pencil','pencil'],['pencil','book','pencil']));assert.ok(!bagEqual(['book','pencil'],['book','pencil','pencil']));
});
test('investigation evidence, sentence token sets and Jawi match pairs have consistent solutions',()=>{
 for(const r of year3Content.petunjuk.rounds){assert.equal(r.correct.length,2);assert.ok(r.correct.every(k=>r.clues[k]));assert.ok(r.summary[r.answer]);}
 for(const r of year3Content.builder.rounds){assert.ok(r.words.length>=5);assert.match(r.words[0],/^[A-Z]/);assert.ok(r.words.at(-1).endsWith('.'));assert.ok(r.extra.every(x=>!r.words.includes(x)));}
 for(const r of year3Content.padanan.rounds){assert.equal(new Set(r.items.map(x=>x[0])).size,r.items.length);assert.equal(new Set(r.items.map(x=>x[1])).size,r.items.length);}
});
test('water model distinguishes named solid/ordinary objects and all experiment rounds can be classified',()=>{
 assert.equal(objects.find(o=>o.id==='ice').result,'float');assert.equal(objects.find(o=>o.id==='steel').result,'sink');for(const r of year3Content.apung.rounds)assert.ok(r.ids.every(id=>objects.some(o=>o.id===id)));
});
