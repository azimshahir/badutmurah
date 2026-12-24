// Original physics-inspired juggling state. Time in seconds; two physical hands.
// 1/2/3/5 cross to opposite hand; 4 follows asynchronous fountain (same hand).
export const KEYS={1:['s'],2:['s','d'],3:['a','s','d'],4:['a','s','d','f'],5:['a','s','d','f',' ']};
export const PALETTE=['#e84b5d','#248ee9','#ffd04c','#4fb883','#a378e9'];
export const labelKey=k=>k===' '?'SPACE':k.toUpperCase();
export const pattern=n=>n===4?'fountain':n===2?'exchange':n===1?'toss':'cascade';
const LIMIT=5;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const lerp=(a,b,t)=>a+(b-a)*t;
export function createGame(count=2,practice=true){
 count=clamp(Math.round(count),1,LIMIT);
 return {count,practice,time:0,running:false,paused:false,over:false,endAt:null,catches:0,throws:0,streak:0,best:0,drops:0,score:0,last:null,balls:KEYS[count].map((key,id)=>({id,key,hand:id%2?'right':'left',state:'held',launch:0,land:0,catchAt:0,position:[0,0,0],color:PALETTE[id]}))};
}
export const timing=g=>{const base={1:1.65,2:1.55,3:1.47,4:1.50,5:1.82}[g.count];return {duration:base*(g.practice?1.25:1),window:g.practice?.42:.20,height:{1:1.24,2:1.42,3:1.68,4:1.74,5:2.45}[g.count]};};
export const side=h=>h==='left'?-1:1;
export const opposite=h=>h==='left'?'right':'left';
export function palm(hand,inside=false){return [side(hand)*(inside?.76:1.45),-0.06,0.86];}
export function heldPosition(g,ball){
 const same=g.balls.filter(b=>b.state==='held'&&b.hand===ball.hand);
 const i=same.findIndex(b=>b.id===ball.id),k=i-(same.length-1)/2;
 return [side(ball.hand)*(1.04+k*.29),.12+Math.max(0,Math.abs(k)-.5)*.19,.9-Math.abs(k)*.06];
}
export function getBallPosition(g,b){
 if(b.state==='held')return heldPosition(g,b);
 if(b.state==='flight'){
  const p=clamp((g.time-b.launch)/(b.land-b.launch),0,1.22),from=b.from,to=b.to;
  const x=lerp(from[0],to[0],Math.min(1,p));
  const y=lerp(from[1],to[1],Math.min(1,p))+4*b.height*p*(1-p);
  const z=lerp(from[2],to[2],Math.min(1,p))+.24*Math.sin(Math.PI*p)*(b.id%2?1:-1);
  return [x,y,z];
 }
 const dt=Math.max(0,g.time-b.dropAt),from=b.dropPos,v=-1.1;
 return [from[0]+side(b.hand)*.38*Math.min(dt,1),Math.max(-2.21,from[1]+v*dt-5.3*dt*dt),from[2]+Math.min(dt,.7)*.16];
}
export function isCatchable(g,b){return b.state==='flight'&&g.time>=b.land-timing(g).window&&g.time<=b.land+timing(g).window;}
export function action(g,key){
 if(g.over)return {type:'over'};if(g.paused)return {type:'paused'};
 const b=g.balls.find(x=>x.key===key);if(!b)return null;
 g.running=true;
 if(b.state==='held'){
  const t=timing(g);const from=heldPosition(g,b);const target=g.count===4?b.hand:opposite(b.hand);
  b.from=from;b.to=palm(target);b.to[1]=.20;b.launch=g.time;b.land=g.time+t.duration;b.height=t.height;b.target=target;b.state='flight';g.throws++;g.last={type:'throw',id:b.id,hand:b.hand,time:g.time};return g.last;
 }
 if(b.state==='flight'){
  if(!isCatchable(g,b)){g.last={type:'early',id:b.id,time:g.time};return g.last;}
  const error=Math.abs(g.time-b.land);b.hand=b.target;b.state='held';b.catchAt=g.time;g.catches++;g.streak++;g.best=Math.max(g.best,g.streak);g.score+=error<.075?20:10;g.last={type:'catch',id:b.id,hand:b.hand,perfect:error<.075,time:g.time};return g.last;
 }
 return null;
}
export function advance(g,dt){
 if(!g.running||g.paused)return;g.time+=Math.max(0,Math.min(dt,.12));
 if(g.over)return;
 const missed=g.balls.find(b=>b.state==='flight'&&g.time>b.land+timing(g).window);
 if(missed){
  g.over=true;g.endAt=g.time;g.drops++;g.streak=0;g.last={type:'drop',id:missed.id,time:g.time,hand:missed.target};
  // End the round. All airborne balls fall naturally; no key can recover or relaunch.
  for(const b of g.balls)if(b.state==='flight'){b.dropPos=getBallPosition(g,b);b.dropAt=g.time;b.hand=b.target;b.state='dropped';}
 }
}
