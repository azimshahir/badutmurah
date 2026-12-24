import test from 'node:test';
import assert from 'node:assert/strict';
import {createGame,action,advance,isCatchable,getBallPosition,timing,KEYS,pattern} from '../src/edutainment/juggle3d/state.mjs';
function tickTo(g,t){while(g.time<t-1e-6)advance(g,Math.min(.1,t-g.time));}
for(let count=1;count<=5;count++)test(count+' ball key map, actual hand transfer and catch timing',()=>{
 const g=createGame(count);
 assert.deepEqual(g.balls.map(b=>b.key),KEYS[count]);
 for(const b of g.balls){assert.equal(action(g,b.key).type,'throw');assert.equal(b.state,'flight');const pos=getBallPosition(g,b);assert(pos.every(Number.isFinite));assert.equal(action(g,b.key).type,'early');}
 const flightStart=g.balls.map(b=>b.hand);
 tickTo(g,g.balls[0].land-.05);
 for(const b of g.balls){assert(isCatchable(g,b));assert.equal(action(g,b.key).type,'catch');assert.equal(b.state,'held');assert.equal(b.hand,count===4?flightStart[b.id]:flightStart[b.id]==='left'?'right':'left');}
 assert.equal(g.catches,count);assert.equal(g.streak,count);assert.equal(g.score,20*count);assert.equal(pattern(count),count===4?'fountain':count===3||count===5?'cascade':count===2?'exchange':'toss');
});
test('miss ends round, in-flight balls fall, keys cannot recover, reset clears state',()=>{const g=createGame(2,false);action(g,'s');action(g,'d');tickTo(g,g.balls[0].land+.3);assert.equal(g.balls[0].state,'dropped');assert.equal(g.balls[1].state,'dropped');assert.equal(g.drops,1);assert.equal(g.streak,0);assert.equal(g.over,true);tickTo(g,g.time+.8);assert.equal(action(g,'s').type,'over');assert.equal(g.balls[0].state,'dropped');const next=createGame(2,false);assert.equal(next.over,false);assert.equal(next.drops,0);assert(next.balls.every(b=>b.state==='held'));});
test('pause freezes simulation and key actions',()=>{const g=createGame(3);action(g,'a');g.paused=true;advance(g,1);assert.equal(g.time,0);assert.equal(action(g,'s').type,'paused');});
