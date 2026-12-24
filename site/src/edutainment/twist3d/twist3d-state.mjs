const pumpStep={type:'pump',ms:'Isi angin',en:'Inflate'},tieStep={type:'tie',ms:'Ikat muncung',en:'Tie nozzle'};
const b=(length,kind,ms,en,axis)=>({type:'twist',length,kind,ms,en,axis});
const pair=(group,ms,en,axis)=>({type:'lock',group,ms,en,axis});
const loop=(group,ms,en,axis)=>({type:'loop',group,ms,en,axis});
const tail=(length,kind,ms,en,axis)=>({type:'finish',length,kind,ms,en,axis});
const X=[1,0,0],up=[0,1,0],down=[0,-1,0];
const ears=(n)=>[b(n,'ear','Telinga pertama','First ear'),b(n,'ear','Telinga kedua','Second ear'),pair('ear','Kunci telinga','Lock ears',up)];
const legs=(g,ms,en,n=1.2)=>[b(n,g,'Kaki '+ms+' pertama','First '+en+' leg'),b(n,g,'Kaki '+ms+' kedua','Second '+en+' leg'),pair(g,'Kunci kaki '+ms,'Lock '+en+' legs',down)];
const canine=(m,e,n,front,body,back,tailLen)=>[b(m,'muzzle','Muncung','Muzzle',X),...ears(e),b(n,'neck','Leher','Neck',[.73,-.68,0]),...legs('front','depan','front',front),b(body,'body','Badan','Body',X),...legs('back','belakang','hind',back),tail(tailLen,'tail','Bentuk ekor','Shape tail',[.68,.73,.08])];
const petal=(i,n=1.8)=>{let a=Math.PI/2-i*2*Math.PI/5;return [b(n,'petal'+i,'Kelopak '+(i+1),'Petal '+(i+1)),loop('petal'+i,'Kunci kelopak '+(i+1),'Lock petal '+(i+1),[Math.cos(a),Math.sin(a),0])]};
const recipe=(icon,ms,en,steps,level='easy',extra=null)=>({icon,ms,en,steps:[pumpStep,tieStep,...steps],level,extra});
export const RECIPES={
dog:recipe('🐶','Anjing','Dog',canine(1.2,.85,.7,1.2,1.8,1.2,1.1)),
rabbit:recipe('🐰','Arnab','Rabbit',canine(.75,1.65,.6,.9,1.2,.9,.4),'medium'),
giraffe:recipe('🦒','Zirafah','Giraffe',[
 b(.95,'muzzle','Muncung','Muzzle',X),...ears(.55),b(3.1,'neck','Leher panjang','Long neck',[.18,-.98,0]),...legs('front','depan','front',1.1),b(1.45,'body','Badan','Body',X),...legs('back','belakang','hind',1.1),tail(.75,'tail','Ekor','Tail',[.8,.6,0])],'medium'),
dachshund:recipe('🐕','Taksa','Dachshund',canine(1.1,.75,.6,.8,3.4,.8,1),'medium'),
sword:recipe('⚔️','Pedang','Sword',[
 b(1.45,'grip','Pemegang','Handle',up),b(2.1,'guard-left','Pengadang kiri','Left guard'),loop('guard-left','Lipat pengadang kiri','Lock left guard',[-1,0,0]),b(2.1,'guard-right','Pengadang kanan','Right guard'),loop('guard-right','Lipat pengadang kanan','Lock right guard',[1,0,0]),tail(4.7,'blade','Bilah belon','Balloon blade',up)]),
flower:recipe('🌸','Bunga','Flower',[b(.55,'centre','Tengah','Centre',down),...Array.from({length:5},(_,i)=>petal(i,2.45)).flat(),tail(2.4,'stem','Batang','Stem',down)],'medium'),
heart:recipe('💗','Hati','Heart',[b(9.4,'heart','Lengkung hati','Heart curve'),loop('heart','Temukan hujung dan bentuk hati','Join ends and shape a heart',up),tail(.55,'base','Pangkal','Base',down)]),
swan:recipe('🦢','Angsa','Swan',[b(3,'body','Badan pertama','First body bubble'),b(3,'body','Badan kedua','Second body bubble'),pair('body','Kunci badan','Lock body',[1,0,0]),b(2.5,'neck','Leher','Neck',[.2,.98,0]),tail(.75,'beak','Paruh','Beak',[.93,-.35,0])],'medium'),
snail:recipe('🐌','Siput','Snail',[b(2.5,'foot','Tapak','Foot',X),b(4.7,'shell','Cangkerang','Shell'),loop('shell','Lingkar cangkerang','Loop the shell',up),b(1,'neck','Leher','Neck',[.3,.95,0]),tail(.55,'head','Kepala','Head',X)]),
butterfly:recipe('🦋','Rama-rama','Butterfly',[
 b(2.2,'wing-left','Sayap kiri besar','Upper left wing'),loop('wing-left','Kunci sayap','Lock wing',[-.85,.65,0]),b(1.55,'wing-small-left','Sayap kiri kecil','Lower left wing'),loop('wing-small-left','Kunci sayap','Lock wing',[-.8,-.5,0]),b(2.2,'wing-right','Sayap kanan besar','Upper right wing'),loop('wing-right','Kunci sayap','Lock wing',[.85,.65,0]),b(1.55,'wing-small-right','Sayap kanan kecil','Lower right wing'),loop('wing-small-right','Kunci sayap','Lock wing',[.8,-.5,0]),tail(1.3,'body','Badan','Body',up)],'medium'),
monkey:recipe('🐒','Monyet','Monkey',[
 b(.75,'muzzle','Muncung','Muzzle',X),b(.7,'ear-left','Telinga kiri','Left ear'),loop('ear-left','Kunci telinga kiri','Lock left ear',[-.65,.8,.15]),b(.7,'ear-right','Telinga kanan','Right ear'),loop('ear-right','Kunci telinga kanan','Lock right ear',[.7,.8,-.15]),b(.65,'neck','Leher','Neck',down),...legs('front','tangan','arms',1.2),b(1.45,'body','Badan','Body',down),...legs('back','belakang','hind',1.1),tail(1.9,'tail','Ekor panjang','Long tail',[.8,.6,0])],'hard')
};
export const DOG_STEPS=RECIPES.dog.steps;
export const totalFor=mode=>(RECIPES[mode]?.steps??DOG_STEPS).reduce((s,x)=>s+(x.length||0),0);
export const TOTAL=totalFor('dog');
export const guided=s=>s.mode!=='free';
export const newState=(mode='dog')=>({mode,air:.025,tied:false,segments:[],step:0,tool:'twist',finished:false,total:totalFor(mode),history:[]});
export const remaining=s=>Math.max(0,s.total-s.segments.reduce((a,x)=>a+x.length,0));
export const getStep=s=>s.finished?{type:'done',ms:'Siap!',en:'Complete!'}:guided(s)?RECIPES[s.mode].steps[s.step]:(!s.tied?{type:s.step===0?'pump':'tie'}:{type:s.tool});
const snapshot=s=>JSON.parse(JSON.stringify({...s,history:[]}));
function remember(s){s.history.push(snapshot(s));}
export function pump(s,amount){if(s.tied||s.finished)return false;s.air=Math.max(.025,Math.min(1.04,s.air+amount));return true;}
export const canTie=s=>s.air>=.79&&s.air<=.95;
export function readyTie(s){if(!canTie(s)||s.tied)return false;if(s.step===1)return true;remember(s);s.step=1;return true;}
export function tie(s){if(!canTie(s)||s.tied||s.step!==1)return false;remember(s);s.tied=true;s.total=guided(s)?totalFor(s.mode):Math.round(TOTAL*s.air/.88*10)/10;s.step=2;return true;}
export function pinch(s,length){if(!s.tied||s.finished||getStep(s).type!=='twist'||length<.35||length>remaining(s)-.18)return false;
 const step=getStep(s);if(guided(s)&&Math.abs(length-step.length)>Math.max(.29,step.length*.28))return false;
 remember(s);s.segments.push({id:'bubble-'+s.segments.length,length:guided(s)?step.length:Math.round(length*20)/20,kind:guided(s)?step.kind:'free',axis:step.axis});if(guided(s))s.step++;return true;}
export function canLock(s){const a=s.segments.at(-2),b=s.segments.at(-1);return !!(a&&b&&!a.group&&!b.group&&!a.loop&&!b.loop&&Math.abs(a.length-b.length)<Math.max(a.length,b.length)*.55);}
export function lock(s,makeLoop=false){if(!s.tied||s.finished)return false;const a=s.segments.at(-2),b=s.segments.at(-1),step=getStep(s);if(makeLoop){if(!b||b.group||b.loop||b.length<.65)return false;remember(s);b.loop=true;b.axis=step.axis;b.group=step.group??'loop-'+s.segments.length;if(guided(s))s.step++;return true;}if(!canLock(s))return false;
 const group=guided(s)?step.group:'free-'+s.segments.length;if(!group)return false;remember(s);a.group=group;b.group=group;a.axis=b.axis=step.axis;if(guided(s))s.step++;return true;}
export function finish(s){if(!s.tied||s.finished||guided(s)&&getStep(s).type!=='finish')return false;const step=getStep(s);remember(s);if(remaining(s)>.05)s.segments.push({id:'bubble-'+s.segments.length,length:remaining(s),kind:step.kind??'tail',axis:step.axis});s.finished=true;if(guided(s))s.step++;return true;}
export function undo(s){const last=s.history.pop();if(!last)return false;const history=s.history;Object.assign(s,last,{history});return true;}
export function exampleShape(mode='dog'){const s=newState(mode);s.air=.88;s.tied=true;s.step=2;let n=0;while(getStep(s).type!=='finish'&&n++<80){const step=getStep(s);if(step.type==='twist'){if(!pinch(s,step.length))throw new Error(mode+': pinch '+s.step);}else if(!lock(s,step.type==='loop'))throw new Error(mode+': lock '+s.step);}if(!finish(s))throw new Error(mode+': finish');return s;}
export const exampleDog=()=>exampleShape('dog');
