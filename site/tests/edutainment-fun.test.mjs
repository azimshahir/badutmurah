import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {BOOTH_POSES} from '../src/edutainment/fun-booth.mjs';
import {funActivities} from '../src/edutainment/fun-catalog.mjs';
import {twistModels,balloonGeometry} from '../src/edutainment/fun-twist.mjs';
test('separate Fun Zone contains five unique experiences and no curriculum claims',()=>{
 assert.deepEqual(funActivities.map(a=>a.name),['Twist','Booth','Juggle','Magik','Party']);
 for(const a of funActivities)assert.ok(a.label.ms&&a.label.en&&a.description.ms&&a.description.en&&!a.code);
});
test('guided balloon recipes conserve length, reserve virtual air and lock continuous segments',()=>{
 for(const [id,m] of Object.entries(twistModels)){
  if(id==='free')continue;
  let groups=[];
  for(const step of m.steps){
   if(step.kind==='bubble')groups.push({type:'bubble',length:step.len,angle:step.angle});
   if(step.kind==='lock'){const a=groups.at(-2),b=groups.at(-1);assert.equal(a.type,'bubble');assert.equal(b.type,'bubble');assert.equal(a.length,b.length);groups.splice(-2,2,{type:'lock',length:a.length,angle:step.angle});}
   if(step.kind==='fold'){const a=groups.at(-1);assert.equal(a.type,'bubble');groups.splice(-1,1,{type:'fold',length:a.length,angle:step.angle});}
  }
  const geo=balloonGeometry(groups);assert.ok(geo.length<=m.air&&140-m.air>=10);
  assert.ok(geo.paths.length>=3);
  const total=m.steps.filter(x=>x.kind==='bubble').reduce((n,x)=>n+x.len,0);assert.equal(geo.length,total);
 }
 const straight=balloonGeometry([{type:'bubble',length:10,angle:0},{type:'bubble',length:10,angle:0}]);
 const lock=balloonGeometry([{type:'lock',length:10,angle:0}]);assert.equal(straight.length,lock.length);assert.notDeepEqual(straight.pos,lock.pos);assert.equal(lock.paths.length,2);
 const fold=balloonGeometry([{type:'fold',length:10,angle:0}]);assert.deepEqual(fold.pos,[0,0]);assert.equal(fold.length,10);
});
test('all five bilingual routes are linked and have isolated runtime, no remote resource tags',()=>{
 if(!existsSync('dist'))return;
 for(const loc of ['ms','en']){
  const prefix=loc==='ms'?'/ms':'',hub=readFileSync('dist'+prefix+'/edutainment/index.html','utf8');
  assert.equal((hub.match(/class="mission-card/g)||[]).length,72);
  for(const a of funActivities){const path=prefix+'/edutainment/'+a.id+'/';assert.ok(hub.includes(path));const html=readFileSync('dist'+path+'index.html','utf8');assert.match(html,new RegExp('data-fun="'+a.id+'"'));assert.doesNotMatch(html,/<(?:script|img|iframe)[^>]+src="https?:\/\//i);assert.doesNotMatch(html,/google-analytics|googletagmanager|wa\.me/);}
 }
});

test('Booth randomizes from six supported poses per character and global style',()=>{assert.deepEqual(BOOTH_POSES,['original','peace','wave','thumbs','celebrate','lean']);});
