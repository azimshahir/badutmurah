import * as T from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {createGame,advance,action,getBallPosition,isCatchable,timing,pattern,labelKey,KEYS,PALETTE} from './state.mjs';
import {makeClown} from './clown.mjs';
import markup from './workbench.html?raw';
import css from './style.css?raw';
export function mountJuggle3D(host,locale='ms'){
 const shadow=host.attachShadow({mode:'open'});shadow.innerHTML='<style>'+css+'</style>'+markup;
 const $=s=>shadow.querySelector(s),t=(ms,en)=>locale==='ms'?ms:en,stage=$('#j-stage'),V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
 const abort=new AbortController();let g=createGame(2,true),renderer,scene,camera,clown,resize,frame=0,env,lastTime=0,balls=[],tags=[],pads=[],keys=[],prevToast='',pausedByFocus=false;
 const listen=(el,event,fn,opt={})=>el.addEventListener(event,fn,{...opt,signal:abort.signal});
 const text=(sel,ms,en)=>$(sel).textContent=t(ms,en);
 text('#j-level-label','Bilangan bola','Ball count');text('#j-mode-label','Mod','Mode');$('#j-mode').options[0].text=t('Latihan','Practice');$('#j-mode').options[1].text=t('Cabaran','Challenge');
 text('#j-score-label','MATA','SCORE');text('#j-combo-label','STREAK','STREAK');text('#j-drop-label','JATUH','DROPS');text('#j-guide-title','Cara bermain','How to play');text('#j-target-title','Cabaran','Challenge');text('#j-safety','Permainan maya · Tiada akaun atau iklan.','Virtual game · No accounts or ads.');
 $('#j-reset').title=t('Mula semula','Restart');$('#j-pause').title=t('Jeda (P)','Pause (P)');
 function setup(){
  renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance',preserveDrawingBuffer:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.97;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;$('#j-canvas').append(renderer.domElement);
  scene=new T.Scene();camera=new T.OrthographicCamera(-3,3,3,-3,.01,70);camera.position.set(0,2.05,11);camera.lookAt(0,.60,0);
  const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment();env=pm.fromScene(room,.04);scene.environment=env.texture;scene.environmentIntensity=.60;pm.dispose();room.dispose();
  scene.add(new T.HemisphereLight(0xfff3dc,0x93b0d2,1.5));const key=new T.DirectionalLight(0xfff6e7,2.0);key.position.set(-4,6,8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;key.shadow.normalBias=.025;scene.add(key);const back=new T.DirectionalLight(0xccecff,1.05);back.position.set(3,3,-5);scene.add(back);
  const floor=new T.Mesh(new T.CircleGeometry(3.4,72),new T.MeshStandardMaterial({color:0xe8bd87,roughness:.70,metalness:0}));floor.rotation.x=-Math.PI/2;floor.position.y=-2.4;floor.receiveShadow=true;scene.add(floor);
  const rim=new T.Mesh(new T.TorusGeometry(3.35,.065,10,90),new T.MeshStandardMaterial({color:0xcb9c65,roughness:.45}));rim.rotation.x=-Math.PI/2;rim.position.y=-2.38;scene.add(rim);
  const shadowPlane=new T.Mesh(new T.PlaneGeometry(20,20),new T.ShadowMaterial({opacity:.20}));shadowPlane.rotation.x=-Math.PI/2;shadowPlane.position.y=-2.41;shadowPlane.receiveShadow=true;scene.add(shadowPlane);
  // Original stylised clown performer, real articulated forearms and gloves.
  clown=makeClown();scene.add(clown.root);
  // Rows of soft circus stage lights in the background.
  const decoMat=new T.MeshStandardMaterial({color:0xffd883,emissive:0x6d4a19,roughness:.5});
  for(let i=0;i<7;i++){let a=Math.PI*(i+1)/8;const lamp=new T.Mesh(new T.SphereGeometry(.055,12,8),decoMat);lamp.position.set(Math.cos(a)*3.15,1.4+Math.sin(a)*2.0,-1.8);scene.add(lamp);}
  resize=new ResizeObserver(size);resize.observe(stage);size();
  const ray=new T.Raycaster(),pointer=new T.Vector2();
  listen(renderer.domElement,'pointerdown',e=>{const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(balls.map(x=>x.mesh),false)[0];if(hit){e.preventDefault();perform(g.balls[hit.object.userData.ballId].key);}});
  listen(renderer.domElement,'webglcontextlost',e=>{e.preventDefault();$('#j-webgl').hidden=false;$('#j-webgl').textContent=t('3D tidak disokong. Cuba Chrome atau Edge.','3D is unavailable. Try Chrome or Edge.');dispose();});
 }
 function size(){if(!renderer)return;const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);let aspect=w/h;const height=Math.max(6.45,5.15/aspect);camera.top=height*.5;camera.bottom=-height*.5;camera.left=-height*aspect*.5;camera.right=height*aspect*.5;camera.updateProjectionMatrix();}
 function rebuild(){
  for(const o of balls){scene.remove(o.mesh);scene.remove(o.ring);o.mesh.geometry.dispose();o.mesh.material.dispose();o.ring.geometry.dispose();o.ring.material.dispose();}
  balls=[];tags=[];pads=[];keys=[];$('#j-ball-tags').replaceChildren();$('#j-pads').replaceChildren();$('#j-keylegend').replaceChildren();
  for(const b of g.balls){
   const mesh=new T.Mesh(new T.SphereGeometry(.19,32,24),new T.MeshPhysicalMaterial({color:b.color,roughness:.23,clearcoat:1,clearcoatRoughness:.16}));mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.ballId=b.id;scene.add(mesh);
   const ring=new T.Mesh(new T.TorusGeometry(.25,.018,10,30),new T.MeshBasicMaterial({color:0x27bd73,transparent:true,opacity:.9}));ring.visible=false;scene.add(ring);balls.push({mesh,ring});
   const tag=document.createElement('span');tag.className='j-ball-tag';tag.style.setProperty('--color',b.color);tag.textContent=labelKey(b.key);$('#j-ball-tags').append(tag);tags.push(tag);
   for(const [type,box,list] of [['pad',$('#j-pads'),pads],['key',$('#j-keylegend'),keys]]){const el=document.createElement(type==='pad'?'button':'div');el.className='j-'+type;el.style.setProperty('--color',b.color);el.innerHTML='<span class="j-dot">'+labelKey(b.key)+'</span><small></small>';el.dataset.ball=b.id;el.setAttribute('aria-label',t('Bola ','Ball ')+(b.id+1)+' '+labelKey(b.key));if(type==='pad')listen(el,'pointerdown',e=>{e.preventDefault();perform(b.key);});box.append(el);list.push(el);}
  }
  const names={toss:t('Lambungan tunggal','Single toss'),exchange:t('Pertukaran dua bola','Two-ball exchange'),cascade:t('Cascade bersilang','Crossing cascade'),fountain:t('Fountain empat bola','Four-ball fountain')};$('#j-pattern').textContent=names[pattern(g.count)];
  $('#j-guide-text').textContent=t('Setiap bola ada warna dan key sendiri. Tekan untuk lambung; bila bola turun dan gelang hijau muncul, tekan key yang sama untuk tangkap. Tekan lagi untuk lambung semula. Telefon: sentuh bola atau pad warnanya.','Each ball has its own colour and key. Press to throw; press the same key when its green catch ring appears. Press again to throw. On mobile, tap the ball or its colour pad.');
  const flow=$('#j-guide-flow');flow.replaceChildren();const order=document.createElement('span');order.textContent=t('Mulakan: ','Start: ')+g.balls.map(b=>labelKey(b.key)).join(' → ');flow.append(order);for(const msg of [t('1. Lambung','1. Throw'),t('2. Tunggu hijau','2. Wait for green'),t('3. Tangkap','3. Catch'),t('4. Lambung semula','4. Throw again')]){const el=document.createElement('span');el.textContent=msg;flow.append(el);}
  const goal=10+(g.count-1)*5;$('#j-goal-label').textContent=t(goal+' tangkapan berturut-turut',goal+' consecutive catches');prevToast='';update();
 }
 function perform(key){if(!g||g.paused||g.over)return;const result=action(g,key);if(result&&result.type!=='paused'){if(!matchMedia('(pointer:coarse)').matches)stage.focus({preventScroll:true});update();}}
 function reset(){g=createGame(Number($('#j-level').value),$('#j-mode').value==='practice');rebuild();stage.focus({preventScroll:true});}
 function pause(){if(g.over)return;g.paused=!g.paused;update();}
 function update(){
   $('#j-score').textContent=g.score;$('#j-combo').textContent=g.streak;$('#j-drops').textContent=g.drops;
   const goal=10+(g.count-1)*5;$('#j-goal-count').textContent=Math.min(g.streak,goal)+' / '+goal;$('#j-goal-bar').style.width=Math.min(100,g.streak/goal*100)+'%';$('#j-best').textContent=t('Rekod terbaik: ','Personal best: ')+g.best+(g.streak>=goal?' · ★':'');
   $('#j-pause').textContent=g.paused?'▶':'||';$('#j-pause').disabled=g.over;$('#j-end').hidden=!g.over||g.balls.some(b=>b.state==='dropped'&&getBallPosition(g,b)[1]>-2.20);$('#j-end-title').textContent=t('Bola jatuh!','Ball dropped!');$('#j-restart').textContent=t('Mula semula','Play again');$('#j-end-score').textContent=t('Mata: ','Score: ')+g.score+' · '+t('Rekod: ','Best streak: ')+g.best;
   for(const b of g.balls){const status=isCatchable(g,b)?'ready':b.state==='dropped'?'drop':b.state;const label=status==='ready'?t('Tangkap!','Catch!'):status==='held'?t('Lambung','Throw'):status==='drop'?t('Ambil balik','Recover'):t('Di udara','In flight');for(const el of [pads[b.id],keys[b.id]]){el.dataset.state=status;el.querySelector('small').textContent=g.over?t('Tamat','Ended'):label;if(el.tagName==='BUTTON')el.disabled=g.over;}tags[b.id].dataset.state=b.state;tags[b.id].classList.toggle('ready',status==='ready');}
   const ready=g.balls.filter(b=>isCatchable(g,b)).sort((a,b)=>a.land-b.land)[0];const last=g.last;let title,subtitle,type='info';
   if(g.over){title=t('Bola jatuh!','Ball dropped!');subtitle=t('Tekan Mula semula untuk cuba lagi.','Select Play again to retry.');type='drop';}else if(g.paused){title=t('Dijeda','Paused');subtitle=t('Tekan P atau ikon untuk sambung.','Press P or the icon to resume.');}
   else if(!g.running){title=t('Jom mula!','Ready?');subtitle=t('Tekan ','Press ')+g.balls.map(b=>labelKey(b.key)).join(' · ')+t(' untuk lambung.',' to throw.');}
   else if(ready){title=t('Tangkap ','Catch ')+labelKey(ready.key)+'!';subtitle=t('Tekan apabila gelang hijau bersinar.','Press while the green ring glows.');type='catch';}
   
   else if(last&&last.type==='catch'&&g.time-last.time<.45){title=last.perfect?t('Perfect!','Perfect!'):t('Cantik!','Nice catch!');subtitle=t('Tekan lagi untuk lambung semula.','Press again to throw.');type='catch';}
   else if(last&&last.type==='early'&&g.time-last.time<.35){title=t('Tunggu sebentar','Wait a moment');subtitle=t('Gelang hijau menunjukkan masa tangkap.','Green ring shows when to catch.');}
   else {title=t('Kekalkan rentak','Keep the rhythm');subtitle=t('Lambung bola seterusnya, kemudian tangkap.','Throw the next ball, then catch.');}
   const str=title+'|'+subtitle+'|'+type;if(str!==prevToast){prevToast=str;$('#j-toast').querySelector('strong').textContent=title;$('#j-toast').querySelector('small').textContent=subtitle;$('#j-toast').dataset.type=type;}
   stage.dataset.count=g.count;stage.dataset.catches=g.catches;stage.dataset.drops=g.drops;stage.dataset.throws=g.throws;stage.dataset.states=g.balls.map(b=>b.state).join(',');stage.dataset.hands=g.balls.map(b=>b.hand).join(',');stage.dataset.paused=String(g.paused);stage.dataset.over=String(g.over);
 }
 function tick(now){if(!host.isConnected){dispose();return;}frame=requestAnimationFrame(tick);const dt=lastTime?Math.min(.12,(now-lastTime)/1000):0;lastTime=now;advance(g,dt);clown.update(g,now/1000,getBallPosition,isCatchable);
  for(const b of g.balls){const p=getBallPosition(g,b),o=balls[b.id];o.mesh.position.set(...p);o.ring.position.copy(o.mesh.position);o.ring.visible=isCatchable(g,b);o.ring.rotation.y=0;o.ring.scale.setScalar(1+.07*Math.sin(now*.012));const projected=o.mesh.position.clone().project(camera);const x=(projected.x*.5+.5)*stage.clientWidth,y=(.5-projected.y*.5)*stage.clientHeight;tags[b.id].style.left=x+'px';tags[b.id].style.top=(y-20)+'px';}
  update();renderer.render(scene,camera);
 }
 function dispose(){abort.abort();resize?.disconnect();cancelAnimationFrame(frame);if(scene)scene.traverse(o=>{if(o.isMesh){o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();}});renderer?.dispose();env?.dispose();}
 listen($('#j-level'),'change',reset);listen($('#j-mode'),'change',reset);listen($('#j-reset'),'click',reset);listen($('#j-restart'),'click',reset);listen($('#j-pause'),'click',()=>{pause();stage.focus({preventScroll:true});});
 listen(window,'keydown',e=>{const target=e.composedPath()[0];if(e.repeat||target?.matches?.('select,input,textarea'))return;const k=e.key.toLowerCase();if(k==='p'){e.preventDefault();pause();return;}if(KEYS[g.count].includes(k)){e.preventDefault();perform(k);}});
 listen(document,'visibilitychange',()=>{if(document.hidden&&!g.paused){g.paused=true;pausedByFocus=true;update();}else if(!document.hidden&&pausedByFocus){pausedByFocus=false;g.paused=false;lastTime=0;update();}});
 try{setup();rebuild();frame=requestAnimationFrame(tick);}catch(err){console.error('Juggle 3D unavailable',err);$('#j-webgl').hidden=false;$('#j-webgl').textContent=t('3D tidak tersedia pada peranti ini. Cuba Chrome atau Edge.','3D is unavailable on this device. Try Chrome or Edge.');}
 return dispose;
}
