import test from 'node:test';
import assert from 'node:assert/strict';
import {year5,playable} from '../src/edutainment/catalog.mjs';
import {year5Content,budgetCost,fractionQuantity,circuitLights} from '../src/edutainment/year5-content.mjs';
test('nine unique Year 5 interactive studios, 45 playable reviews',()=>{
 assert.equal(year5.activities.length,9);assert.equal(playable.length,45);assert.equal(new Set(Object.values(year5Content).map(x=>x.type)).size,9);assert.deepEqual(year5.activities.filter(a=>a.status==='draft').map(a=>a.id),['petikan']);
 for(const a of year5.activities){assert.ok(year5Content[a.id].rounds.length>=3);if(a.status==='playable')assert.ok(a.code&&a.source);}
});
test('all budget missions feasible with exact integer sen',()=>{
 for(const r of year5Content.karnival.rounds){assert.ok(Number.isInteger(budgetCost(r)));assert.ok(budgetCost(r)<=r.budget);assert.equal(r.items.length,r.counts.length);}
});
test('measurement targets reachable with instrument denominations',()=>{
 for(const r of year5Content.sukatan.rounds){const reachable=new Set([0]);for(let n=0;n<=r.target;n++)if(reachable.has(n))for(const p of r.parts)if(n+p<=r.target)reachable.add(n+p);assert.ok(reachable.has(r.target));}
});
test('fraction quantity missions consist of equal integer groups',()=>{
 for(const r of year5Content.bahagi.rounds){assert.equal(r.total%r.den,0);assert.ok(r.num<=r.den&&r.den<=10);assert.equal(fractionQuantity(r),r.total/r.den*r.num);}
});
test('chart values and range calculation meaningful, maze paths adjacent',()=>{
 for(const r of year5Content.graf.rounds){assert.equal(r.labels.length,r.values.length);assert.ok(r.values.every(v=>v>=0&&v<=10));assert.ok(Math.max(...r.values)>Math.min(...r.values));}
 for(const r of year5Content.escape.rounds){assert.equal(r.path[0],0);assert.equal(new Set(r.path).size,r.path.length);for(let k=1;k<r.path.length;k++){const a=r.path[k-1],b=r.path[k];assert.equal(Math.abs(Math.floor(a/4)-Math.floor(b/4))+Math.abs(a%4-b%4),1);assert.ok(r.tiles.includes(b));}}
});
test('series and parallel switch effect, unique facts, valid passage answers',()=>{
 assert.deepEqual(circuitLights('series',2,[true,true],[true,false]),[false,false]);assert.deepEqual(circuitLights('parallel',2,[true,true],[true,false]),[true,false]);assert.deepEqual(circuitLights('series',2,[true,false],[true,true]),[false,false]);assert.deepEqual(circuitLights('parallel',2,[true,false],[true,true]),[true,false]);
 for(const r of year5Content.reporter.rounds)assert.equal(new Set(r.points.concat(r.decoys)).size,6);
 for(const r of year5Content.petikan.rounds)assert.ok(r.answers[r.correct]);
});
