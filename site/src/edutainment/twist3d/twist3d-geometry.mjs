/**
 * Original virtual balloon topology and tube mesh builder.
 * No renderer, DOM or interaction; coordinates are in balloon-length units.
 *
 * layoutBalloon([{id,length,group?,lockGroup?,kind?,loop?}], {mode:'dog'|'free', remainder:0, tailTip:.35})
 *   Returns ordered {segments:[{id,length,group,kind,points:Vector3[]}],
 *     joints:[{id,position:Vector3}], knot:Vector3, tip:Vector3,
 *     remainderPath:Vector3[]|null, tipPath:Vector3[]|null, bounds:Box3}.
 *   Points are an ordered continuous centerline; adjacent segment endpoints share their
 *   Vector3 instances. Adjacent equal non-null group values fold into a pair with
 *   one common base twist and one common far fold. An explicit loop folds a single
 *   segment back to its own starting twist. "remainder" is the live inflated tube.
 *   Tube radii & all centerline lengths are in scene units, not real-world cm.
 * createLatexTube(points,radius=.21,{radialSegments=16,tubularSegments=32,taper:true})
 *   Creates an indexed, capped BufferGeometry with smooth parallel-transport frames.
 * createKnotGeometry(radius=.21), createConnectorGeometry(radius=.21)
 *   Centered decorative geometries; caller chooses materials and orientation.
 */
import * as THREE from 'three';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const EPS=1e-7, N=40;
const unit=(x,y,z)=>V(x,y,z).normalize();
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
function pathLen(points){let n=0;for(let i=1;i<points.length;i++)n+=points[i].distanceTo(points[i-1]);return n;}
function cleanLength(x){return Number.isFinite(+x)?Math.max(0,+x):0;}
function orthogonal(axis,preferred=Z){
 const v=preferred.clone().addScaledVector(axis,-preferred.dot(axis));
 if(v.lengthSq()<EPS){v.copy(Y).addScaledVector(axis,-Y.dot(axis));if(v.lengthSq()<EPS)v.copy(X).addScaledVector(axis,-X.dot(axis));}
 return v.normalize();
}
function linear(start,axis,len,steps=N){
 const end=start.clone().addScaledVector(axis,len);
 const pts=Array.from({length:steps+1},(_,i)=>start.clone().lerp(end,i/steps));
 pts[0]=start;pts[steps]=end;return pts;
}
function bowed(start,end,perp,amp,steps=N){
 const p=Array.from({length:steps+1},(_,i)=>{const t=i/steps;return start.clone().lerp(end,t).addScaledVector(perp,amp*Math.sin(Math.PI*t));});
 p[0]=start;p[steps]=end;return p;
}
// Choose a bow so a folded centerline retains its original segment length.
function fittedBow(start,end,perp,length){
 const chord=start.distanceTo(end);
 if(length<=chord+EPS)return bowed(start,end,perp,0);
 let lo=0,hi=length;
 for(let k=0;k<32;k++){const m=(lo+hi)/2;const got=pathLen(bowed(start,end,perp,m));if(got<length)lo=m;else hi=m;}
 return bowed(start,end,perp,(lo+hi)/2);
}
// One bubble folded into a continuous almond-like loop. Scale sample polygon to exact length.
function singleLoop(anchor,axis,side,len){
 const p=Array.from({length:N+1},(_,i)=>{const t=i/N,ang=t*Math.PI*2;return anchor.clone().addScaledVector(axis,(1-Math.cos(ang))*.85).addScaledVector(side,Math.sin(ang)*.58);});
 const scale=len/(pathLen(p)||1);
 for(let i=1;i<p.length-1;i++)p[i].sub(anchor).multiplyScalar(scale).add(anchor);
 p[0]=anchor;p[N]=anchor;return p;
}
function heartLoop(anchor,len){
 const pts=Array.from({length:101},(_,i)=>{const t=Math.PI+2*Math.PI*i/100;return V(16*Math.pow(Math.sin(t),3),13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t)+17,0);});
 const scale=len/pathLen(pts);for(const v of pts)v.multiplyScalar(scale).add(anchor);pts[0]=anchor;pts[pts.length-1]=anchor;return pts;
}
const dogKinds=['muzzle','ear','ear','neck','front','front','body','back','back','tail'];
const isPair=(a,b)=>a&&b&&!a.loop&&a.kind!=='loop'&&!b.loop&&b.kind!=='loop'&&a.group!=null&&a.group!==''&&a.group===b.group;
function axisForPair(kind,n,dir,mode){
 if(mode==='dog'){
  if(kind==='ear')return unit(0,1,.03);
  if(kind==='front')return unit(.08,-1,0);
  if(kind==='back')return unit(-.03,-1,0);
 }
 const choices=[Y,V(0,-.87,.5),V(0,.35,-.94),V(0,.35,.94),V(0,-.82,-.57)];
 return orthogonal(dir,choices[n%choices.length]);
}
function straightAxis(kind,mode,last){
 if(mode!=='dog')return last.clone();
 if(kind==='neck')return unit(.73,-.68,0);
 if(kind==='body')return X.clone();
 if(kind==='tail')return unit(.68,.73,.08);
 // A still-unlocked bubble is an unformed length, visually in the same direction.
 return last.clone();
}
export function layoutBalloon(input=[],{remainder=0,mode='dog',tailTip=.35}={}){
 const ordered=input.map((a,i)=>({id:a.id??'bubble-'+i,length:cleanLength(a.length),group:a.group??a.lockGroup??null,
  kind:a.kind??(mode==='dog'?(dogKinds[i]??'bubble'):'bubble'),loop:!!a.loop,axis:a.axis}));
 let cursor=V(),direction=X.clone(),foldNum=0;
 const knot=cursor,segments=[],allPoints=[knot],jointMap=new Map(),joints=[];
 const joint=(position)=>{
  const key=[position.x,position.y,position.z].map(v=>Math.round(v*1000000)).join(':');
  if(!jointMap.has(key)){const x={id:'joint-'+joints.length,position};jointMap.set(key,x);joints.push(x);}
  return jointMap.get(key).position;
 };
 function push(s,points){
  // Canonicalized joint objects let successive pieces and connector meshes share exact endpoints.
  points[0]=joint(points[0]);points[points.length-1]=joint(points.at(-1));
  const x={id:s.id,length:s.length,kind:s.kind,group:s.group,points};
  segments.push(x);allPoints.push(...points);return x;
 }
 for(let i=0;i<ordered.length;i++){
  const s=ordered[i],next=ordered[i+1];if(s.length<EPS)continue;
  if(isPair(s,next)&&next.length>EPS){
   const axis=s.axis?unit(...s.axis):axisForPair(s.group==='ear'||s.group==='front'||s.group==='back'?s.group:s.kind,foldNum++,direction,mode);
   const side=orthogonal(axis,Z);const chord=Math.min(s.length,next.length)*.72;
   const apex=cursor.clone().addScaledVector(axis,chord);
   // Opposite sides form a 3-D loop, with both base and far twist shared.
   const a=fittedBow(cursor,apex,side,s.length),b=fittedBow(apex,cursor,side.clone().negate(),next.length);
   push(s,a);push(next,b);cursor=b.at(-1);i++;
   // After lock the loose end emerges again from the common base, ready to make another bubble.
   // Dog body progression stays roughly horizontal except the following neck/tail.
   if(mode==='dog')direction=X.clone();
  }else if(s.loop||s.kind==='loop'){
   const axis=s.axis?unit(...s.axis):axisForPair(s.kind,foldNum++,direction,mode);
   const side=orthogonal(axis,mode==='dog'?Z:V(-axis.y,axis.x,.18));
   const p=s.kind==='heart'?heartLoop(cursor,s.length):singleLoop(cursor,axis,side,s.length);
   push(s,p);cursor=p.at(-1);
  }else{
   const axis=s.axis?unit(...s.axis):straightAxis(s.kind,mode,direction);
   const p=linear(cursor,axis,s.length);
   push(s,p);cursor=p.at(-1);direction=axis;
  }
 }
 let remainderPath=null;remainder=cleanLength(remainder);
 if(remainder>EPS){
  const nextKind=mode==='dog'?(dogKinds[ordered.length]??'tail'):'bubble';
  // Keep a pinchable spare tube straight; after two locked legs it naturally exits horizontally.
  const axis=straightAxis(nextKind,mode,direction);
  remainderPath=linear(cursor,axis,remainder,Math.max(N,Math.ceil(remainder*20)));
  push({id:'remainder',length:remainder,kind:'remainder',group:null},remainderPath);
  cursor=remainderPath.at(-1);direction=axis;
 }
 tailTip=cleanLength(tailTip);
 const tipPath=tailTip>EPS?linear(cursor,direction,tailTip,8):null;
 if(tipPath)allPoints.push(...tipPath);
 const tip=tipPath?.at(-1)??cursor;
 return {segments,joints,knot,tip,remainderPath,tipPath,bounds:new THREE.Box3().setFromPoints(allPoints)};
}

// Polyline arc-length resampling, preserving the centerline endpoints exactly.
function resample(points,count){
 const lengths=[0];
 for(let i=1;i<points.length;i++)lengths[i]=lengths[i-1]+points[i].distanceTo(points[i-1]);
 const total=lengths.at(-1);if(total<EPS)return null;
 const out=[];let j=1;
 for(let i=0;i<=count;i++){
  const pos=i*total/count;
  while(j<points.length-1&&lengths[j]<pos)j++;
  const d=lengths[j]-lengths[j-1],t=d>EPS?clamp((pos-lengths[j-1])/d,0,1):0;
  out.push(points[j-1].clone().lerp(points[j],t));
 }
 out[0]=points[0];out[count]=points.at(-1);return {points:out,total};
}
export function createLatexTube(points,radius=.21,{radialSegments=16,tubularSegments=32,taper=true}={}){
 const geometry=new THREE.BufferGeometry();
 const input=(points??[]).map(p=>p?.isVector3?p:V(p.x??p[0],p.y??p[1],p.z??p[2]));
 const radial=clamp(Math.floor(radialSegments),6,64),slices=clamp(Math.floor(tubularSegments),4,240);
 if(input.length<2||!(radius>0))return geometry;
 const data=resample(input,slices);if(!data)return geometry;
 const centers=data.points,pts=[],uv=[],idx=[];
 // Short bubbles become slightly more bean-like; avoid radius larger than half their length.
 const r=Math.min(radius,data.total*.43);
 const tangents=centers.map((p,i)=>{
  const before=centers[Math.max(0,i-1)],after=centers[Math.min(slices,i+1)];
  const v=after.clone().sub(before);
  return v.lengthSq()>EPS?v.normalize():(i?centers[i].clone().sub(centers[i-1]).normalize():X.clone());
 });
 let normal=orthogonal(tangents[0],Y);
 const firstNormal=normal.clone();
 const transform=new THREE.Quaternion();
 // Parallel transport prevents abrupt rolling/flip when a piece curves in 3D.
 for(let i=0;i<=slices;i++){
  const tangent=tangents[i];
  if(i){transform.setFromUnitVectors(tangents[i-1],tangent);normal.applyQuaternion(transform);
   normal.addScaledVector(tangent,-normal.dot(tangent));if(normal.lengthSq()<EPS)normal=orthogonal(tangent,firstNormal);else normal.normalize();}
  const binormal=new THREE.Vector3().crossVectors(tangent,normal).normalize();
  const fraction=i/slices,edge=Math.min(fraction,1-fraction);
  // Twisted latex constricts at joint, while keeping a visible cap/neck.
  const ramp=taper?(.36+.64*Math.sin(Math.PI*.5*clamp(edge/.18,0,1))):1;
  const rr=r*ramp;
  for(let k=0;k<=radial;k++){
   const a=k/radial*Math.PI*2;
   const v=centers[i].clone().addScaledVector(normal,Math.cos(a)*rr).addScaledVector(binormal,Math.sin(a)*rr);
   pts.push(v.x,v.y,v.z);uv.push(k/radial,fraction);
  }
 }
 const stride=radial+1;
 for(let i=0;i<slices;i++)for(let k=0;k<radial;k++){
  const a=i*stride+k,b=(i+1)*stride+k,c=(i+1)*stride+k+1,d=i*stride+k+1;
  // Winding faces outward: tangent × binormal points inward, so ring first.
  idx.push(a,d,b,d,c,b);
 }
 // Caps at both ends, including the tiny twist necks; no holes in silhouette.
 const startCenter=pts.length/3;pts.push(centers[0].x,centers[0].y,centers[0].z);uv.push(.5,0);
 const endCenter=pts.length/3;pts.push(centers.at(-1).x,centers.at(-1).y,centers.at(-1).z);uv.push(.5,1);
 for(let k=0;k<radial;k++){idx.push(startCenter,k+1,k);const a=slices*stride+k;idx.push(endCenter,a,a+1);}
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 geometry.setIndex(idx);geometry.computeVertexNormals();
 // Average duplicated seam normals for uninterrupted highlights.
 const normals=geometry.getAttribute('normal');
 for(let i=0;i<=slices;i++){const a=i*stride,b=a+radial;const v=V(normals.getX(a)+normals.getX(b),normals.getY(a)+normals.getY(b),normals.getZ(a)+normals.getZ(b)).normalize();normals.setXYZ(a,v.x,v.y,v.z);normals.setXYZ(b,v.x,v.y,v.z);}
 normals.needsUpdate=true;geometry.computeBoundingSphere();geometry.computeBoundingBox();return geometry;
}
export function createConnectorGeometry(radius=.21){
 const g=new THREE.SphereGeometry(radius*.39,16,10);g.scale(1.15,1,1);return g;
}
export function createKnotGeometry(radius=.21){
 // Small tapered nozzle/knot bead, centered at the joining end. Caller can rotate.
 const profile=[[.025,-.47],[.18,-.35],[.38,-.16],[.46,0],[.34,.13],[.21,.24],[.28,.33],[.14,.43],[.015,.48]].map(([x,y])=>new THREE.Vector2(x*radius,y*radius));
 return new THREE.LatheGeometry(profile,18);
}
