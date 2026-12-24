import * as T from 'three';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const mat=(color,roughness=.52)=>new T.MeshPhysicalMaterial({color,roughness,clearcoat:.15});
const sphere=(r,m,x=0,y=0,z=0,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(new T.SphereGeometry(r,28,18),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;return o;};
function capsule(radius,height,m){const o=new T.Mesh(new T.CapsuleGeometry(radius,height,8,20),m);o.castShadow=true;return o;}
function torus(rad,tube,m,x,y,z){const o=new T.Mesh(new T.TorusGeometry(rad,tube,14,36),m);o.position.set(x,y,z);o.castShadow=true;return o;}
function segment(o,a,b){o.position.copy(a).lerp(b,.5);o.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());o.scale.y=a.distanceTo(b)/o.userData.len;}
export function makeClown(){
 const root=new T.Group();const skin=mat(0xeeb28a),white=mat(0xfff9e8),red=mat(0xe74042,.33),yellow=mat(0xffcd38),green=mat(0x32975b,.35),pink=mat(0xf46b92),black=mat(0x263047),blue=mat(0x2f9fd2),stripe=mat(0xf8d2de);
 // Yellow shirt, red trousers, wide shoes, rainbow braces.
 const torso=sphere(.85,yellow,0,-1.05,-.02,1,.79,.53);root.add(torso);
 root.add(sphere(.62,red,0,-1.74,-.02,1.24,.44,.68));
 for(const side of [-1,1]){root.add(sphere(.34,red,side*.37,-1.95,-.02,.92,1.09,.78));root.add(sphere(.31,red,side*.39,-2.20,.21,1.14,.48,1.3));root.add(sphere(.16,blue,side*.42,-1.73,.40,.75,1.3,.3));const brace=new T.Mesh(new T.BoxGeometry(.075,.88,.075),side<0?green:blue);brace.position.set(side*.42,-1.19,.41);brace.rotation.z=side*.16;root.add(brace);}
 const head=new T.Group();head.position.set(0,.0,-.08);root.add(head);head.add(sphere(.62,skin,0,0,0,1,.98,.88));head.add(sphere(.54,white,0,-.12,.38,1,.92,.48));
 for(const side of [-1,1]){head.add(sphere(.16,skin,side*.58,-.025,0,.8,1,.7));head.add(sphere(.085,pink,side*.31,-.17,.61,1,.75,.25));head.add(sphere(.112,black,side*.215,.145,.52,.74,1,.35));head.add(sphere(.035,white,side*.215-.02,.177,.562));}
 head.add(sphere(.145,red,0,.002,.67,1.08,1,1));
 // Smiling mouth, makeup and oversized green glasses
 const smilePts=[];for(let i=0;i<=32;i++){const a=Math.PI*.12+Math.PI*.76*i/32;smilePts.push(V(Math.cos(a)*.25,-.175-Math.sin(a)*.19,.603));}
 const smile=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(smilePts),32,.037,10,false),black);head.add(smile);
 const glasses=new T.Group();for(const side of [-1,1]){const ring=torus(.188,.037,green,side*.235,.145,.61);ring.scale.set(1.2,.88,1);glasses.add(ring);}glasses.add(sphere(.07,green,0,.145,.61,1.4,.37,.5));head.add(glasses);
 const colors=[0xfa4a54,0xffbd35,0x42b966,0x2ba6e5,0x8c63d3];const wigMats=colors.map(x=>mat(x,.67));
 for(let i=0;i<24;i++){const a=Math.PI*(i/23),col=Math.min(4,Math.floor(i/5)),x=.63*Math.cos(a),y=.11+.63*Math.sin(a);head.add(sphere(.19+((i*13)%4)*.017,wigMats[col],x,y,-.03+(i%3)*.09,1.04,1,1));}
 for(let i=0;i<9;i++){let a=i*2.399;head.add(sphere(.20,wigMats[i%5],.43*Math.cos(a),.50+.12*Math.sin(a),-.22,1,1.1,1));}
 // Bow tie with individual painted dots and ruffled collar
 root.add(sphere(.28,white,0,-.48,.19,1.33,.27,1.2));for(const side of [-1,1]){const bow=sphere(.24,pink,side*.21,-.64,.49,1.25,.75,.26);bow.rotation.z=side*.35;root.add(bow);for(let i=0;i<4;i++)root.add(sphere(.040,i%2===0?yellow:blue,side*(.12+.1*(i%2)),-.70+.12*Math.floor(i/2),.55,1,1,.30));}root.add(sphere(.105,pink,0,-.64,.54,1,1,.55));
 const arms=[];
 for(const s of [-1,1]){
   const arm=new T.Group();root.add(arm);const shoulder=V(s*.65,-.84,.05),elbow=V(s*1.53,-.84,.34),palm=V(s*1.08,-.08,.89);
   const upper=capsule(.205,1,yellow);upper.userData.len=1.41;arm.add(upper);
   const forearm=capsule(.152,1,pink);forearm.userData.len=1.30;arm.add(forearm);
   const rings=[];for(let i=0;i<5;i++){const ring=new T.Mesh(new T.CylinderGeometry(.158,.158,.075,20),stripe);ring.castShadow=true;arm.add(ring);rings.push(ring);}
   const wrist=sphere(.165,white,0,0,0,1,.8,1);arm.add(wrist);
   const hand=new T.Group();arm.add(hand);hand.add(sphere(.19,white,0,0,0,1.20,.58,.94));const fingers=[];
   for(let i=0;i<4;i++){const f=capsule(.048,.14,white);f.position.set((i-1.5)*.09,.045,.12);f.rotation.x=Math.PI*.35;hand.add(f);fingers.push(f);}
   const thumb=capsule(.055,.10,white);thumb.position.set(-s*.22,.035,.04);thumb.rotation.z=-s*.65;hand.add(thumb);
   arms.push({s,upper,forearm,rings,wrist,hand,fingers,shoulder,elbow,current:palm});
 }
 return {root,head,arms,update(g,t,getPos,catchable){
   for(const a of arms){const side=a.s<0?'left':'right',held=g.balls.filter(b=>b.state==='held'&&b.hand===side),incoming=g.balls.filter(b=>b.state==='flight'&&b.target===side).sort((x,y)=>x.land-y.land)[0];
    let tx=a.s*1.04,ty=-.08,tz=.90;
    if(incoming&&incoming.land-g.time<.42){const pos=getPos(g,incoming);tx=pos[0];ty=Math.max(-.08,Math.min(.48,pos[1]-.22));tz=pos[2];}
    else if(held.length){tx=held.reduce((sum,b)=>sum+getPos(g,b)[0],0)/held.length;ty=-.08;}
    if(g.last?.type==='throw'&&g.last.hand===side&&g.time-g.last.time<.20){const k=1-(g.time-g.last.time)/.20;tx=a.s*(1.04-.26*k);ty=.26*k;}
    if(g.last?.type==='catch'&&g.last.hand===side&&g.time-g.last.time<.18)ty-=.11*Math.sin(Math.PI*(g.time-g.last.time)/.18);
    a.current.lerp(V(tx,ty,tz),.23);a.elbow.set(a.s*1.42,-.85,.38);
    segment(a.upper,a.shoulder,a.elbow);segment(a.forearm,a.elbow,a.current);
    const d=a.current.clone().sub(a.elbow);for(let i=0;i<a.rings.length;i++){const ring=a.rings[i];ring.position.copy(a.elbow).lerp(a.current,.16+i*.15);ring.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());}
    a.wrist.position.copy(a.current);a.hand.position.copy(a.current);a.hand.rotation.y=a.s*.12;for(const f of a.fingers)f.rotation.x=held.length?-.25:Math.PI*.35;
   }
   const active=g.balls.find(b=>b.state==='flight');head.rotation.y=active?Math.max(-.17,Math.min(.17,getPos(g,active)[0]*.07)):Math.sin(t*.7)*.025;
 }};
}
