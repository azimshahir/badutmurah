import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {makeClown} from '../juggle3d/clown.mjs';
import {makeProps,glove} from './props.mjs';
import {TRICKS,createMagic,current,advance,perform} from './state.mjs';
import markup from './workbench.html?raw';import css from './style.css?raw';
export function mountMagik3D(host,locale='ms'){
 const shadow=host.attachShadow({mode:'open'});shadow.innerHTML='<style>'+css+'</style>'+markup;
 const $=sel=>shadow.querySelector(sel),t=(ms,en)=>locale==='ms'?ms:en,stage=$('#m-stage'),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const abort=new AbortController();const listen=(el,e,f,opt={})=>el.addEventListener(e,f,{...opt,signal:abort.signal});
 let g=createMagic(),renderer,camera,scene,props,dragHand,clown,resize,env,frame=0,lastTime=0,drag=null,geometryReady=false,particles=[],lastDone=false;
 const Y=-.50;
 const targetPoints={star:V(2.13,1.55,-.25),under:V(0,Y+.15,.53),cupTop:V(0,Y+.86,.12),stack:V(0,Y+.48,.12),stackHigh:V(0,Y+.73,.12),lift:V(0,1.65,.12),fist:V(-.98,Y+.49,.38),backhand:V(1.18,Y+.47,-.05),openPalm:V(-.98,1.22,.38),hatBack:V(0,Y+.40,.04),hatRim:V(0,Y+.84,.04),flapOpen:V(.95,Y+.55,-.48),rabbitUp:V(0,1.18,.10)};
 const names={wand:['Tongkat','Wand'],spare:['Bola tambahan','Extra ball'],ball:['Bola merah','Red ball'],cupL:['Cawan kiri','Left cup'],cupR:['Cawan kanan','Right cup'],silk:['Sapu tangan','Silk'],tip:['Thumb tip','Thumb tip'],fist:['Tangan kiri','Left hand'],flap:['Penutup','Cover'],rabbit:['Arnab mainan','Toy rabbit']};
 const targets={star:['Bintang','Star'],under:['Bawah cawan','Under cup'],cupTop:['Atas cawan','Cup top'],stack:['Susun cawan','Stack cups'],stackHigh:['Susun atas','Nest top'],lift:['Angkat','Lift'],fist:['Genggaman','Fist'],backhand:['Belakang tangan','Behind hand'],openPalm:['Buka tangan','Open hand'],hatBack:['Ruang rahsia','Hidden compartment'],hatRim:['Bibir topi','Hat rim'],flapOpen:['Belakang topi','Back of hat'],rabbitUp:['Angkat arnab','Lift rabbit']};
 const pick=(d,k)=>t(...(d[k]??[k,k]));
 function setup(){
  renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;$('#m-canvas').append(renderer.domElement);
  scene=new T.Scene();camera=new T.OrthographicCamera(-3,3,3,-3,.05,60);camera.position.set(0,4.1,8.5);camera.lookAt(0,.24,0);
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();env=pm.fromScene(room,.04);scene.environment=env.texture;scene.environmentIntensity=.7;pm.dispose();room.dispose();
  scene.add(new T.HemisphereLight(0xfff0d8,0xb5a8d1,1.25));const key=new T.DirectionalLight(0xfff3d7,2.6);key.position.set(-3,6,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;key.shadow.normalBias=.025;scene.add(key);const fill=new T.DirectionalLight(0xceebff,1.1);fill.position.set(4,1,-4);scene.add(fill);
  // Original theatre: velvet drape, low table, brass edging and warm theatre lights.
  const velvet=new T.MeshPhysicalMaterial({color:0x66234f,roughness:.82,clearcoat:.0}),tableMat=new T.MeshPhysicalMaterial({color:0x235b69,roughness:.71}),gold=new T.MeshStandardMaterial({color:0xe4ad54,metalness:.45,roughness:.38});
  const table=new T.Mesh(new T.BoxGeometry(5.35,.15,2.7),tableMat);table.position.set(0,Y-.075,.10);table.receiveShadow=true;table.castShadow=true;scene.add(table);
  const apron=new T.Mesh(new T.BoxGeometry(5.35,.85,.13),velvet);apron.position.set(0,Y-.48,1.39);apron.castShadow=true;scene.add(apron);
  const edge=new T.Mesh(new T.BoxGeometry(5.38,.065,.085),gold);edge.position.set(0,Y-.02,1.48);scene.add(edge);
  for(let i=0;i<13;i++){let pleat=new T.Mesh(new T.CapsuleGeometry(.025,.70,3,8),velvet);pleat.position.set(-2.52+i*.42,Y-.48,1.47);scene.add(pleat);}
  const floor=new T.Mesh(new T.PlaneGeometry(30,30),new T.ShadowMaterial({opacity:.20}));floor.rotation.x=-Math.PI/2;floor.position.y=Y-1;floor.receiveShadow=true;scene.add(floor);
  clown=makeClown();clown.root.position.set(0,.9,-1.64);clown.root.scale.setScalar(.88);scene.add(clown.root);clown.update({balls:[],last:null,time:0},0,()=>[0,0,0],()=>false);
  props=makeProps();Object.values(props).forEach(o=>scene.add(o));dragHand=glove('dragHand',-1);dragHand.scale.setScalar(.67);dragHand.rotation.z=-.22;dragHand.visible=false;scene.add(dragHand);props.star.rotation.y=.05;props.star.rotation.x=-.1;
  const sparkleMat=new T.MeshBasicMaterial({color:0xffedbe});for(let i=0;i<18;i++){const m=new T.Mesh(new T.OctahedronGeometry(.045+(i%3)*.012),sparkleMat);m.visible=false;scene.add(m);particles.push(m);}
  resize=new ResizeObserver(resizeStage);resize.observe(stage);resizeStage();geometryReady=true;
  listen(renderer.domElement,'pointerdown',down);listen(renderer.domElement,'pointermove',move);listen(renderer.domElement,'pointerup',e=>up(e,false));listen(renderer.domElement,'pointercancel',e=>up(e,true));
  listen(renderer.domElement,'webglcontextlost',e=>{e.preventDefault();$('#m-webgl').hidden=false;$('#m-webgl').textContent=t('3D tidak tersedia. Cuba Chrome atau Edge.','3D unavailable. Try Chrome or Edge.');dispose();});
 }
 function resizeStage(){if(!renderer)return;const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);const aspect=w/h,sz=Math.max(4.8,5.7/aspect);camera.left=-sz*aspect*.5;camera.right=sz*aspect*.5;camera.top=sz*.5;camera.bottom=-sz*.5;camera.updateProjectionMatrix();}
 function positions(){
  const f=g.flags,positions={wand:V(2.02,Y+.11,1.02),star:targetPoints.star.clone()};
  if(g.trick==='cups'){positions.cupL=f.revealed?V(0,Y+1.21,.12):f.stacked?V(0,Y+.32,.12):V(-1.48,Y,.12);positions.cupC=f.revealed?V(0,Y+.89,.12):V(0,Y,.12);positions.cupR=f.revealed?V(0,Y+1.53,.12):f.stacked===2?V(0,Y+.64,.12):V(1.48,Y,.12);positions.ball=f.placed?V(0,Y+.85,.12):V(-2.13,Y+.17,.83);positions.spare=f.loaded?V(0,Y+.17,.12):V(-2.15,Y+.17,-.77);if(f.revealed)positions.ball.y+=.89;}
  else if(g.trick==='silk'){positions.fist=f.open?V(-.95,Y+1.05,.37):V(-.98,Y+.45,.34);positions.backhand=V(1.15,Y+.45,.15);positions.tip=f.stolen?V(1.15,Y+.46,-.18):f.cap?V(-.98,Y+.53,.34):V(-2.0,Y+.10,-.72);positions.silk=f.stolen?V(1.15,Y+.51,-.18):f.stuffed?V(-.98,Y+.53,.38):V(.1,Y+.51,.86);}
  else{positions.hat=V(0,Y,.12);positions.flap=f.flapClosed?V(0,Y+.79,.12):V(1.10,Y+.08,-.69);positions.rabbit=f.produced?V(0,Y+1.40,.12):f.rabbitLoaded?V(0,Y+.12,.08):V(-1.85,Y+.05,-.62);}
  return positions;
 }
 function syncScene(snap=false){
  if(!props)return;const f=g.flags,pos=positions(),step=current(g);
  for(const [id,o] of Object.entries(props)){let visible=!!pos[id];if(id==='ball'&&f.stacked>0)visible=g.practice&&!f.revealed;if(id==='silk'&&f.stuffed)visible=g.practice&&!f.stolen;if(id==='tip'&&f.cap&&!f.stolen)visible=g.practice||step?.object==='tip';if(id==='tip'&&f.stolen)visible=g.practice;if(id==='rabbit'&&f.rabbitLoaded&&!f.produced)visible=g.practice&&(!f.flapClosed||step?.object==='rabbit');
   if(id==='cupC'){const m=o.children[0].material;m.transparent=g.practice&&f.loaded&&!f.revealed;m.opacity=m.transparent?.43:1;m.depthWrite=!m.transparent;}
   if(id==='cupL'||id==='cupR'){const m=o.children[0].material;m.transparent=g.practice&&f.stacked>0&&!f.revealed;m.opacity=m.transparent?.48:1;m.depthWrite=!m.transparent;}
   o.visible=visible||drag?.id===id;
   if(pos[id]&&drag?.id!==id){o.position[snap?'copy':'lerp'](pos[id],.19);}
  }
  props.wand.rotation.y=-.28;props.silk.scale.setScalar(f.stuffed?.26:1);props.tip.scale.setScalar(f.cap?.7:1);
  for(const finger of props.fist.userData.fingers)finger.rotation.x=f.open?-.2:1.10;
  props.star.scale.setScalar(g.attention>0?1.09:1);dragHand.visible=!!drag&&drag.id!=='fist';if(dragHand.visible)dragHand.position.copy(sourceAnchor(drag.id)).add(V(.16,.02,-.14));
  if(drag&&step?.id==='reveal'&&drag.id==='cupR'){const delta=props.cupR.position.clone().sub(pos.cupR);props.cupL.position.copy(pos.cupL).add(delta);props.cupC.position.copy(pos.cupC).add(delta);if(g.practice)props.ball.position.copy(pos.ball).add(delta);}
 }
 function worldToScreen(p){const q=p.clone().project(camera);return{x:(q.x*.5+.5)*stage.clientWidth,y:(.5-q.y*.5)*stage.clientHeight};}
 function sourceAnchor(id){const p=props[id]?.position.clone()??V(); if(id.startsWith('cup'))p.y+=.35;else if(id==='rabbit')p.y+=.55;else if(id==='hat')p.y+=.4;else if(id==='tip')p.y+=.15;return p;}
 function mark(el,p,label,name){const pt=worldToScreen(p);el.hidden=false;el.style.left=Math.max(24,Math.min(stage.clientWidth-24,pt.x))+'px';el.style.top=Math.max(99,Math.min(stage.clientHeight-70,pt.y))+'px';if(name)name.textContent=label;}
 function markers(){const step=current(g);if(!step||g.done){$('#m-source').hidden=$('#m-target').hidden=true;return;}
  const id=drag?.id??step.object;if(drag&&drag.id==='wand'&&step.id!=='wave'){mark($('#m-target'),targetPoints.star,pick(targets,'star'),$('#m-target-name'));}
  else mark($('#m-target'),targetPoints[step.target],pick(targets,step.target),$('#m-target-name'));
  if(drag)$('#m-source').hidden=true;else mark($('#m-source'),sourceAnchor(id),pick(names,id),$('#m-source-name'));}
 function toRay(e){const r=renderer.domElement.getBoundingClientRect();const mouse=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const ray=new T.Raycaster();ray.setFromCamera(mouse,camera);return {ray,x:e.clientX-r.left,y:e.clientY-r.top};}
 function down(e){if(g.done||drag||!geometryReady||e.button!==0&&e.pointerType==='mouse')return;const step=current(g);const {ray,x,y}=toRay(e);
  const choices=[step.object,'wand'];const at=ray.intersectObjects(Object.values(props).filter(o=>o.visible&&o.name!=='star'),true).find(h=>h.object.userData.id);let id=at?.object.userData.id;
  // Touch forgiveness for small or intentionally concealed performer-side props.
  const near=choices.map(id=>{const p=worldToScreen(sourceAnchor(id));return{id,d:Math.hypot(p.x-x,p.y-y)};}).sort((a,b)=>a.d-b.d)[0];
  if(near&&near.d<36)id=near.id;if(!id||!props[id]||id==='star')return;
  e.preventDefault();renderer.domElement.setPointerCapture(e.pointerId);const o=props[id];const normal=new T.Vector3();camera.getWorldDirection(normal);const plane=new T.Plane().setFromNormalAndCoplanarPoint(normal,o.position);const hit=ray.ray.intersectPlane(plane,V());if(!hit)return;drag={id,pointer:e.pointerId,plane,offset:o.position.clone().sub(hit),x,y,lastX:x,lastY:y,travel:0};o.visible=true;
 }
 function move(e){if(!drag||drag.pointer!==e.pointerId)return;const {ray,x,y}=toRay(e);const hit=ray.ray.intersectPlane(drag.plane,V());if(hit)props[drag.id].position.copy(hit.add(drag.offset));drag.travel+=Math.hypot(x-drag.lastX,y-drag.lastY);drag.lastX=x;drag.lastY=y;}
 function up(e,cancel){if(!drag||drag.pointer!==e.pointerId)return;const d=drag;drag=null;const step=current(g),target=d.id==='wand'?'star':step?.target;const {x,y}=toRay(e);
  const pt=worldToScreen(targetPoints[target]??targetPoints.star);const distance=Math.hypot(x-pt.x,y-pt.y);const valid=!cancel&&d.travel>16&&distance<Math.max(43,stage.clientWidth*.085);
  if(!cancel)perform(g,d.id,target,valid);update();syncScene();
 }
 function rebuild(){drag=null;lastDone=false;syncScene(true);update();}
 function reset(trick=g.trick,mode=$('#m-mode').value==='practice'){g=createMagic(trick,mode);rebuild();}
 function update(){
  const recipe=TRICKS[g.trick],step=current(g);$('#m-stage-label').textContent=g.practice?t('LATIHAN RAHSIA','SECRET PRACTICE'):t('PERSEMBAHAN','LIVE PERFORMANCE');$('#m-title').textContent=t(recipe.ms,recipe.en);$('#m-trick-detail').textContent=t(...recipe.detail);$('#m-progress-fill').style.width=100*g.step/recipe.steps.length+'%';$('#m-progress-label').textContent=Math.min(g.step+1,recipe.steps.length)+' / '+recipe.steps.length+' '+t('langkah','steps');$('#m-step-num').textContent=String(Math.min(g.step+1,recipe.steps.length)).padStart(2,'0');
  $('#m-step-title').textContent=step?t(step.ms,step.en):t('Trick selesai!','Trick complete!');$('#m-step-description').textContent=step?t(step.hintMs,step.hintEn):t('Kesan silap mata berjaya ditunjukkan.','Your illusion has been performed.');$('#m-banner-title').textContent=step?t(step.ms,step.en):t('Hebat!','Wonderful!');$('#m-banner-sub').textContent=step?t('Seret prop ke bulatan hijau.','Drag the prop to the green ring.'):t('Penonton melihat hasil akhir.','The audience sees the final reveal.');
  $('#m-score').textContent=g.score;$('#m-mistakes').textContent=g.mistakes;$('#m-feedback').textContent=g.last==='wrong'?t('Cuba semula. Gerakkan prop yang ditunjukkan ke sasaran.','Try again. Move the indicated prop to the target.'):g.last==='seen'?t('Penonton memandang! Alih perhatian dengan tongkat, kemudian cuba semula.','Audience is watching! Misdirect with the wand before retrying.'):g.last==='good'?t('Cantik! Teruskan.','Nice! Continue.'):g.last==='attention'?t('Perhatian berjaya dialihkan.','Attention redirected.'):'';
  $('#m-att-fill').style.width=(g.attention/6*100)+'%';$('#m-att-text').textContent=g.attention>0?t('Dialihkan · ','Distracted · ')+g.attention.toFixed(1)+'s':t('Memandang meja','Watching the table');$('#m-audience').textContent=g.done?'👏 '+t('Penonton','Audience'):g.attention>0?'✨ '+t('Pandangan dialih','Distracted'):'👀 '+t('Penonton','Audience');
  $('#m-finale').hidden=!g.done;$('#m-banner').hidden=g.done;$('#m-finale-title').textContent=g.score>=90?t('Silap mata berjaya!','Illusion mastered!'):t('Persembahan selesai','Show complete');$('#m-reaction').textContent=g.score>=90?'👏':'😮';$('#m-finale-score').textContent=t('Keyakinan: ','Audience confidence: ')+g.score+'%';
  stage.dataset.trick=g.trick;stage.dataset.step=g.step;stage.dataset.done=String(g.done);stage.dataset.attention=String(g.attention>0);stage.dataset.score=g.score;stage.dataset.mistakes=g.mistakes;stage.dataset.object=step?.object??'';stage.dataset.target=step?.target??'';stage.dataset.loaded=String(g.flags.loaded);stage.dataset.revealed=String(g.flags.revealed);
  shadow.querySelectorAll('[data-trick]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.trick===g.trick)));
 }
 function tick(now){if(!host.isConnected){dispose();return;}frame=requestAnimationFrame(tick);const dt=lastTime?Math.min(.10,(now-lastTime)/1000):0;lastTime=now;advance(g,dt);syncScene();markers();if(g.done){if(!lastDone){lastDone=true;g.endTime=now;}const age=(now-g.endTime)/1000;for(let i=0;i<particles.length;i++){const p=particles[i],a=i*2.399;p.visible=age<2.8;p.position.set(Math.cos(a)*Math.min(age,1.4)*1.8,1.1+Math.sin(a)*Math.min(age,1.4)*1.13-age*.12,Math.sin(a)*age*.4);p.rotation.set(age*2+i,age*2,age);}}else particles.forEach(p=>p.visible=false);update();renderer.render(scene,camera);}
 function dispose(){abort.abort();resize?.disconnect();cancelAnimationFrame(frame);scene?.traverse(o=>{if(o.isMesh){o.geometry?.dispose();o.material?.dispose();}});renderer?.dispose();env?.dispose();}
 for(const [id,r] of Object.entries(TRICKS)){const b=document.createElement('button');b.dataset.trick=id;b.innerHTML='<span>'+r.icon+'</span>'+t(r.ms,r.en);listen(b,'click',()=>reset(id));$('#m-tricks').append(b);}
 $('#m-mode-label').textContent=t('Mod','Mode');$('#m-mode').options[0].text=t('Latihan','Practice');$('#m-mode').options[1].text=t('Persembahan','Show');$('#m-attention-label').textContent=t('Perhatian penonton','Audience attention');$('#m-score-label').textContent=t('Keyakinan penonton','Audience confidence');$('#m-mistakes-label').textContent=t('Kesilapan','Mistakes');$('#m-again').textContent=t('Mula semula','Play again');$('#m-help-title').textContent=t('Bantuan kawalan','Accessible controls');$('#m-assist').textContent=t('Lakukan langkah','Perform step');$('#m-divert').textContent=t('Alih perhatian','Misdirect');$('#m-safety').textContent=t('Simulasi digital. Arnab ialah mainan; teknik dipermudah untuk permainan.','Virtual simulation. Rabbit is a toy; methods are simplified for play.');
 listen($('#m-mode'),'change',()=>reset());listen($('#m-reset'),'click',()=>reset());listen($('#m-again'),'click',()=>reset());listen($('#m-assist'),'click',()=>{const step=current(g);if(step)perform(g,step.object,step.target,true);update();});listen($('#m-divert'),'click',()=>{perform(g,'wand','star',true);update();});
 try{setup();rebuild();frame=requestAnimationFrame(tick);}catch(err){console.error('Magik unavailable',err);$('#m-webgl').hidden=false;$('#m-webgl').textContent=t('3D tidak tersedia pada peranti ini.','3D unavailable on this device.');}return dispose;
}
