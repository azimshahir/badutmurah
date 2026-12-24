import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const mat=(color,extra={})=>new T.MeshPhysicalMaterial({color,roughness:.38,clearcoat:.35,...extra});
const ball=(r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const m0=new T.Mesh(new T.SphereGeometry(r,28,18),m);m0.position.set(x,y,z);m0.scale.set(sx,sy,sz);m0.castShadow=true;m0.receiveShadow=true;return m0;};
const mesh=(geom,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geom,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;return o;};
function group(id,...items){const g=new T.Group();g.name=id;g.add(...items);g.traverse(o=>{if(o.isMesh)o.userData.id=id;});return g;}
const brass=mat(0xd89544,{metalness:.58,roughness:.25}),trim=mat(0xffcd66,{metalness:.45,roughness:.25}),red=mat(0xe64360,{roughness:.35}),black=mat(0x19233e),cream=mat(0xfffae9),pink=mat(0xf7a5be),skin=mat(0xf0b991),navy=mat(0x25304a),purple=mat(0x8563c1),gold=mat(0xffcf59);
export function cup(id){
 // Hollow lathed cup with a real open bottom, inner wall and closed top.
 const profile=[[.49,0],[.49,.075],[.39,.145],[.28,.48],[.27,.59],[.285,.63],[.265,.68],[0,.68],[0,.61],[.22,.61],[.23,.49],[.345,.14],[.435,.065],[.435,0],[.49,0]].map(([x,y])=>new T.Vector2(x,y));
 const own=brass.clone(),body=mesh(new T.LatheGeometry(profile,48),own);
 const rim=mesh(new T.TorusGeometry(.475,.025,10,48),trim,0,.04,0);rim.rotation.x=Math.PI/2;
 const stripe=mesh(new T.TorusGeometry(.315,.017,8,48),trim,0,.42,0);stripe.rotation.x=Math.PI/2;
 return group(id,body,rim,stripe);
}
export function wand(){
 const shaft=mesh(new T.CylinderGeometry(.045,.045,1.05,16),black);shaft.rotation.z=Math.PI/2;
 const cap=(x)=>{const o=mesh(new T.CylinderGeometry(.057,.057,.18,18),cream,x,0,0);o.rotation.z=Math.PI/2;return o;};return group('wand',shaft,cap(-.55),cap(.55));
}
export function glove(id,side=1){
 const g=group(id,ball(.28,cream,0,0,0,1,.78,.8),ball(.18,cream,-side*.24,.06,.04,.75,1,1),
 mesh(new T.CylinderGeometry(.22,.24,.30,22),purple,0,-.29,0));
 const fingers=[];for(let i=0;i<4;i++){const f=mesh(new T.CapsuleGeometry(.072,.14,6,14),cream,(i-1.5)*.105,.08,.16);f.rotation.x=1.10;g.add(f);f.userData.id=id;fingers.push(f);}
 g.userData.fingers=fingers;return g;
}
export function silk(){
 const geo=new T.PlaneGeometry(.70,.74,20,24);const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,.08*Math.sin(x*19+y*5)+.07*Math.sin(y*14));}geo.computeVertexNormals();
 const m=mat(0xda3164,{side:T.DoubleSide,roughness:.22,clearcoat:.55});const cloth=mesh(geo,m);cloth.rotation.x=-.36;return group('silk',cloth);
}
export function tip(){const profile=[[0,0],[.14,0],[.15,.12],[.147,.25],[.12,.31],[.045,.33],[0,.33],[0,.30],[.10,.30],[.11,.24],[.11,.04],[0,.04]].map(([x,y])=>new T.Vector2(x,y));return group('tip',mesh(new T.LatheGeometry(profile,32),skin));}
export function hat(){
 const p=[[.64,0],[.65,.06],[.48,.12],[.42,.24],[.43,.72],[.46,.78],[.41,.79],[.37,.72],[.37,.26],[.40,.14],[.60,.08],[.64,0]].map(([x,y])=>new T.Vector2(x,y));
 const brim=mesh(new T.CylinderGeometry(.78,.78,.065,48),black,0,.015,0);
 const wall=mesh(new T.LatheGeometry(p,48),black);
 const band=mesh(new T.CylinderGeometry(.48,.51,.14,48,1,true),purple,0,.18,0);
 // An opaque bottom and open crown make the false insert visible when moved.
 return group('hat',brim,wall,band);
}
export function flap(){const disc=mesh(new T.CylinderGeometry(.39,.39,.055,40),navy);const handle=ball(.065,trim,0,.04,0,1,.5,1);return group('flap',disc,handle);}
export function rabbit(){
 const r=group('rabbit',ball(.24,cream,0,.21,0,.86,1,1),ball(.22,cream,0,.52,0,1,.9,.95),
 ball(.115,cream,-.12,.86,0,.65,2.3,.7),ball(.115,cream,.12,.86,0,.65,2.3,.7),ball(.072,pink,-.12,.86,.06,.55,2.6,.35),ball(.072,pink,.12,.86,.06,.55,2.6,.35),ball(.055,black,-.071,.55,.183,.75,1,.45),ball(.055,black,.071,.55,.183,.75,1,.45),ball(.055,pink,0,.47,.20,1,.7,.6),ball(.1,cream,-.15,.08,.10,1.2,.6,1.5),ball(.1,cream,.15,.08,.10,1.2,.6,1.5),ball(.10,cream,0,.23,-.22));
 return r;
}
export function star(){const pts=[];for(let i=0;i<10;i++){const r=i%2?.14:.35,a=Math.PI/2+i*Math.PI/5;pts.push(new T.Vector2(Math.cos(a)*r,Math.sin(a)*r));}const shape=new T.Shape(pts);return group('star',mesh(new T.ExtrudeGeometry(shape,{depth:.065,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelSegments:2,steps:1}),mat(0xffd165,{emissive:0x715119,emissiveIntensity:.4}))); }
export function makeProps(){return {cupL:cup('cupL'),cupC:cup('cupC'),cupR:cup('cupR'),ball:group('ball',ball(.17,red)),spare:group('spare',ball(.17,red)),wand:wand(),star:star(),fist:glove('fist',1),backhand:glove('backhand',-1),silk:silk(),tip:tip(),hat:hat(),flap:flap(),rabbit:rabbit()};}
