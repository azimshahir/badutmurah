// Original simplified, virtual-only choreography of three classic stage illusions.
const S=(id,object,target,ms,en,hintMs,hintEn,secret=false)=>({id,object,target,ms,en,hintMs,hintEn,secret});
const wave=S('wave','wand','star','Alih perhatian','Misdirect','Seret tongkat ke bintang supaya penonton memandang ke sana.','Drag the wand to the star to draw the audience attention.');
export const TRICKS={
 cups:{icon:'🥤',ms:'Cawan',en:'Cups',detail:['Bola seolah-olah menembusi cawan; bola tambahan disorok ketika perhatian dialihkan.','A ball appears to penetrate a cup; an extra ball is hidden during misdirection.'],steps:[
  wave,
  S('load','spare','under','Sorok bola tambahan','Secretly load a ball','Seret bola tambahan dari belakang meja ke bawah cawan tengah.','Drag the extra ball from backstage underneath the centre cup.',true),
  S('place','ball','cupTop','Letakkan bola','Place the visible ball','Seret bola merah yang dipamerkan ke atas cawan tengah.','Drag the displayed red ball onto the top of the centre cup.'),
  S('stack','cupL','stack','Tutup bola','Cover the ball','Letakkan cawan kiri di atas cawan tengah sehingga bola diselindung di antara kedua-duanya.','Nest the left cup over the centre cup to conceal the displayed ball between them.'),
  S('stack2','cupR','stackHigh','Lengkapkan susunan','Complete the stack','Susun cawan kanan di atas dua cawan.','Stack the right cup on top of the other two.'),
  wave,
  S('reveal','cupR','lift','Angkat cawan','Lift the stack','Angkat susunan cawan. Bola tambahan kelihatan seolah-olah bola tadi menembusi cawan.','Lift the stacked cups to reveal the extra ball beneath.')
 ]},
 silk:{icon:'🧣',ms:'Sapu',en:'Silk',detail:['Sapu tangan dilipat ke dalam thumb tip tersembunyi, bukan menghilang secara fizikal.','A silk is folded into a concealed thumb tip rather than physically disappearing.'],steps:[
  wave,
  S('cap','tip','fist','Sediakan thumb tip','Prepare the thumb tip','Alihkan thumb tip ke dalam genggaman tangan kiri ketika penonton melihat tongkat.','Move the thumb tip into the closed left fist during misdirection.',true),
  S('stuff','silk','fist','Masukkan sapu tangan','Tuck in the silk','Seret kain ke dalam bukaan kecil genggaman.','Drag the silk into the small opening of the fist.'),
  wave,
  S('steal','tip','backhand','Sorok semula thumb tip','Steal back the thumb tip','Pindahkan thumb tip dengan kain ke belakang tangan kanan.','Move the thumb tip containing the silk behind the right hand.',true),
  S('open','fist','openPalm','Buka tangan','Show empty hands','Seret genggaman ke atas untuk membuka tangan dan tunjukkan kain telah hilang.','Raise the fist to open the hand and show the apparent vanish.')
 ]},
 hat:{icon:'🎩',ms:'Topi',en:'Hat',detail:['Arnab mainan disimpan dalam ruang rahsia topi bergimik, kemudian diangkat keluar.','A toy rabbit is concealed in a gimmicked hat compartment, then produced.'],steps:[
  wave,
  S('loadRabbit','rabbit','hatBack','Sorok arnab mainan','Conceal the toy rabbit','Seret arnab mainan ke ruang rahsia di belakang topi.','Drag the toy rabbit into the hidden compartment behind the hat.',true),
  S('closeFlap','flap','hatRim','Tutup ruang rahsia','Close the compartment','Seret penutup ke bibir topi supaya ruang kelihatan kosong.','Move the false cover to the hat rim so the visible space looks empty.'),
  wave,
  S('openFlap','flap','flapOpen','Buka laluan','Open the compartment','Ketika pandangan penonton teralih, gerakkan penutup ke belakang.','While attention is directed elsewhere, move the false cover back.',true),
  S('produce','rabbit','rabbitUp','Keluarkan arnab','Produce the rabbit','Tarik arnab mainan dari dalam topi dan angkat tinggi.','Pull the toy rabbit out of the hat and raise it above the rim.')
 ]}
};
export function createMagic(trick='cups',practice=true){return {trick,practice,step:0,attention:0,mistakes:0,score:100,done:false,time:0,last:null,flags:{loaded:false,placed:false,stacked:0,revealed:false,cap:false,stuffed:false,stolen:false,open:false,rabbitLoaded:false,flapClosed:false,produced:false}};}
export const current=g=>TRICKS[g.trick].steps[g.step]??null;
export function advance(g,dt){if(!g.done){g.time+=Math.min(.1,Math.max(0,dt));g.attention=Math.max(0,g.attention-dt);}}
export function perform(g,object,target,valid=true){
 if(g.done)return false;const step=current(g);
 const diversion=object==='wand'&&target==='star'&&valid;
 // A fresh distraction is always available during a secret move; does not skip the actual move.
 if(diversion&&step.id!=='wave'){g.attention=6;g.last='attention';return true;}
 const wrong=!valid||object!==step.object||target!==step.target;
 if(wrong){if(!g.practice){g.mistakes++;g.score=Math.max(0,g.score-8);}g.last='wrong';return false;}
 if(step.secret&&!g.practice&&g.attention<=0){g.mistakes++;g.score=Math.max(0,g.score-12);g.last='seen';return false;}
 const f=g.flags;
 switch(step.id){
 case 'wave':g.attention=6;break;
 case 'load':f.loaded=true;break;
 case 'place':f.placed=true;break;
 case 'stack':f.stacked=1;break;
 case 'stack2':f.stacked=2;break;
 case 'reveal':f.revealed=true;break;
 case 'cap':f.cap=true;break;
 case 'stuff':f.stuffed=true;break;
 case 'steal':f.stolen=true;break;
 case 'open':f.open=true;break;
 case 'loadRabbit':f.rabbitLoaded=true;break;
 case 'closeFlap':f.flapClosed=true;break;
 case 'openFlap':f.flapClosed=false;break;
 case 'produce':f.produced=true;break;
 }
 g.step++;g.done=g.step===TRICKS[g.trick].steps.length;g.last=g.done?'done':'good';return true;
}
