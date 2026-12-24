import test from 'node:test';import assert from 'node:assert/strict';import {RECIPES,newState,pump,readyTie,tie,getStep,pinch,lock,finish,remaining,exampleShape} from '../src/edutainment/twist3d/twist3d-state.mjs';import {layoutBalloon} from '../src/edutainment/twist3d/twist3d-geometry.mjs';
for(const [name,r] of Object.entries(RECIPES)){test(name+' pressure, all steps, locks, continuity, conserved length',()=>{
 const s=newState(name);assert.equal(s.air,.025);assert.equal(readyTie(s),false);pump(s,1);assert.equal(readyTie(s),false);pump(s,-.16);assert.equal(readyTie(s),true);assert.equal(tie(s),true);
 while(getStep(s).type!=='finish'){const step=getStep(s);if(step.type==='twist')assert.equal(pinch(s,step.length),true);else assert.equal(lock(s,step.type==='loop'),true);}
 assert(finish(s));assert.equal(getStep(s).type,'done');assert(remaining(s)<1e-6);const l=layoutBalloon(s.segments,{mode:name,remainder:0});
 l.segments.forEach((seg,i)=>{let n=0;for(let k=1;k<seg.points.length;k++)n+=seg.points[k].distanceTo(seg.points[k-1]);assert(Math.abs(n-seg.length)<.015,name+' length');if(i)assert(l.segments[i-1].points.at(-1).distanceTo(seg.points[0])<1e-6,name+' joint');assert(seg.points.every(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Number.isFinite(p.z)));});assert.equal(l.segments.length,s.segments.length);
 assert.equal(exampleShape(name).finished,true);
});}
