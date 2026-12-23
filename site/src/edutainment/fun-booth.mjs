export const BOOTH_POSES=['original','peace','wave','thumbs','celebrate','lean'];
/** Local, offline photo composition. No camera, remote images, network, uploads or persistence. */
export function mountBooth(root,locale='ms',boothAssets={}){
 if(!root)return ()=>{};
 const ms=locale==='ms',t=(a,b)=>ms?a:b,W=960,H=720;
 const strings={
 title:t('Studio foto','Photo studio'),subtitle:t('Cipta gambar kenangan dengan latar, watak dan prop.','Create a keepsake with backgrounds, characters and props.'),
 privacy:t('Gambar yang anda pilih kekal pada peranti ini sahaja. Gambar tersebut tidak dihantar, tidak disimpan secara kekal dalam pelayar dan tidak diproses oleh AI. Muat turun hanya apabila anda memilihnya.','Your chosen photo stays on this device. It is not sent, persistently stored in the browser or processed by AI. Download only when you choose.'),
 poseNote:t('Pose tambahan ialah variasi yang disunting daripada foto rujukan. Tiada kamera langsung atau penjanaan AI di studio ini.','Additional poses are edited variations of reference photos. There is no live camera or AI generation in this studio.'),
 parent:t('Minta izin penjaga sebelum memilih gambar. Pilih gambar yang anda dibenarkan guna.','Ask a caregiver before choosing a photo. Choose an image you have permission to use.'),
 background:t('Latar','Background'),characters:t('Watak','Characters'),props:t('Prop','Props'),photo:t('Gambar sendiri','Your photo'),
 frame:t('Bingkai foto','Photo frame'),original:t('Imej asal','Original image'),removePhoto:t('Buang gambar sendiri','Remove my photo'),
 layers:t('Lapisan & kedudukan','Layers & position'),choose:t('Pilih lapisan','Select a layer'),
 move:t('Gerakkan','Move'),resize:t('Saiz','Size'),rotate:t('Putar','Rotate'),front:t('Ke hadapan','Bring forward'),back:t('Ke belakang','Send backward'),remove:t('Buang lapisan','Remove layer'),clear:t('Kosongkan studio','Clear studio'),
 undo:t('Susun semula','Reset position'),download:t('Simpan PNG','Download PNG'),upload:t('Pilih gambar dari peranti','Choose photo from device'),
 noLayer:t('Tiada lapisan dipilih.','No layer selected.'),help:t('Seret objek untuk mengubah kedudukan. Gunakan butang arah atau kekunci anak panah.','Drag objects to reposition them. Use the arrow buttons or keyboard arrows.'),
 none:t('Tiada','None'),both:t('Jim & Is','Jim & Is'),real:t('Foto olahan','Edited photo'),cartoon:t('Kartun','Cartoon'),pose:t('Gaya pose','Pose'),originalPose:t('Asal','Original'),peace:t('Peace','Peace sign'),wave:t('Lambai','Wave'),thumbs:t('Ibu jari','Thumbs-up'),celebrate:t('Ceria','Celebrate'),lean:t('Gaya santai','Side lean'),styleBoth:t('Gaya kedua-duanya','Both styles'),style:t('Gaya','Style'),mixed:t('Campuran','Mixed'),
 unavailable:t('Aset watak ini belum tersedia dalam pratonton. Tiada gambar pengganti digunakan.','This character asset is not available in this preview. No substitute photo is used.'),
 badFile:t('Pilih gambar PNG, JPEG, WebP, GIF atau AVIF di bawah 15 MB.','Choose a PNG, JPEG, WebP, GIF or AVIF image under 15 MB.'),
 photoError:t('Gambar tidak dapat dibuka. Cuba fail lain.','This photo could not be opened. Try another file.'),
 done:t('PNG disediakan.','PNG prepared.'),failure:t('PNG gagal disediakan. Cuba semula.','Could not prepare PNG. Try again.')
 };
 const styles=[['real',strings.real],['cartoon',strings.cartoon]];
 const poses=BOOTH_POSES.map(key=>[key,strings[key==='original'?'originalPose':key]]);
 const backgrounds=[['birthday',t('Hari jadi','Birthday')],['playground',t('Taman permainan','Playground')],['carnival',t('Karnival','Carnival')],['garden',t('Taman bunga','Garden')]];
 const propDefs=[['crown',t('Mahkota','Crown'),'👑'],['glasses',t('Cermin mata','Glasses'),'🕶️'],['balloons',t('Belon','Balloons'),'🎈'],['cake',t('Kek','Cake'),'🎂'],['star',t('Bintang','Star'),'⭐'],['confetti',t('Konfeti','Confetti'),'🎊']];
 const htmlEscape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const opts=(values,selected='')=>values.map(([v,label])=>'<option value="'+v+'"'+(v===selected?' selected':'')+'>'+htmlEscape(label)+'</option>').join('');
 const b=(id,label,cl='')=>'<button type="button" data-booth="'+id+'" class="'+cl+'">'+htmlEscape(label)+'</button>';
 root.innerHTML='<section class="booth-shell" aria-label="'+strings.title+'"><header class="booth-hero"><span class="booth-kicker">📸 '+strings.title+'</span><h2>'+strings.subtitle+'</h2><p>'+strings.privacy+'</p></header><div class="booth-grid"><div class="booth-preview"><canvas class="booth-canvas" width="'+W+'" height="'+H+'" tabindex="0" aria-label="'+t('Kanvas foto. Pilih lapisan untuk gerakkan dengan kekunci anak panah.','Photo canvas. Select a layer to move it with arrow keys.')+'"></canvas><p class="booth-help">'+strings.help+'</p><div class="booth-download">'+b('download','↓ '+strings.download,'booth-primary')+b('clear',strings.clear)+'</div><p class="booth-status" role="status" aria-live="polite"></p></div><div class="booth-controls"><div class="booth-box"><h3>1. '+strings.background+'</h3><div class="booth-backgrounds">'+backgrounds.map(([id,n])=>'<button type="button" class="booth-bg-choice booth-bg-'+id+'" data-bg="'+id+'" aria-pressed="'+(id==='birthday')+'"><span></span><b>'+htmlEscape(n)+'</b></button>').join('')+'</div></div><div class="booth-box"><h3>2. '+strings.characters+'</h3><div class="booth-selects"><label>'+strings.characters+'<select data-booth="character">'+opts([['none',strings.none],['jim','Jim'],['is','Is'],['both',strings.both]],'none')+'</select></label><label>'+strings.styleBoth+'<select data-booth="style">'+opts(styles,'real')+'<option value="mixed" disabled>'+strings.mixed+'</option></select></label></div><div class="booth-selects booth-pose-selects"><div class="booth-character-options"><b>Jim</b><label>'+strings.style+'<select data-booth="jim-style" disabled>'+opts(styles,'real')+'</select></label><label>'+strings.pose+'<select data-booth="jim-pose" disabled>'+opts(poses,'original')+'</select></label></div><div class="booth-character-options"><b>Is</b><label>'+strings.style+'<select data-booth="is-style" disabled>'+opts(styles,'real')+'</select></label><label>'+strings.pose+'<select data-booth="is-pose" disabled>'+opts(poses,'original')+'</select></label></div></div><p class="booth-pose-note">'+strings.poseNote+'</p><p class="booth-asset-note" role="status"></p></div><div class="booth-box"><h3>3. '+strings.photo+'</h3><p>'+strings.parent+'</p><label class="booth-file">'+strings.upload+'<input type="file" data-booth="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif" aria-label="'+strings.upload+'"></label><div class="booth-selects"><label>'+t('Paparan','Display')+'<select data-booth="photo-display">'+opts([['frame',strings.frame],['original',strings.original]],'frame')+'</select></label>'+b('remove-photo',strings.removePhoto)+'</div></div><div class="booth-box"><h3>4. '+strings.props+'</h3><div class="booth-props">'+propDefs.map(([id,n,emoji])=>'<button type="button" data-prop="'+id+'" aria-label="'+htmlEscape(t('Tambah ','Add ')+n)+'"><span aria-hidden="true">'+emoji+'</span><small>'+htmlEscape(n)+'</small></button>').join('')+'</div></div><div class="booth-box booth-edit"><h3>5. '+strings.layers+'</h3><label>'+strings.choose+'<select data-booth="layer"><option value="">'+strings.none+'</option></select></label><div class="booth-edit-buttons"><div class="booth-dpad" aria-label="'+strings.move+'">'+b('up','↑')+b('left','←')+b('down','↓')+b('right','→')+'</div><div>'+b('smaller','− '+strings.resize)+b('larger','+ '+strings.resize)+'</div><div>'+b('rotate-left','↶ '+strings.rotate)+b('rotate-right','↷ '+strings.rotate)+'</div><div>'+b('forward','↑ '+strings.front)+b('backward','↓ '+strings.back)+'</div><div>'+b('reset',strings.undo)+b('remove',strings.remove)+'</div></div><p class="booth-layer-note">'+strings.noLayer+'</p></div></div></div></section>';
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),q=id=>root.querySelector('[data-booth="'+id+'"]');
 if(!ctx){root.textContent=t('Kanvas tidak tersedia dalam pelayar ini.','Canvas is unavailable in this browser.');return ()=>{};}
 let disposed=false,seq=0,characterSeq=0,photoSeq=0,background='birthday',layers=[],selected='',pointer=null,photoDisplay='frame';
 const imgCache=new Map(),characterMemory=new Map(),status=root.querySelector('.booth-status'),assetNote=root.querySelector('.booth-asset-note');
 const say=x=>status.textContent=x;
 const colors=['#f7c846','#ff779e','#63c7dc','#a889e9','#5ec49b'];
 const round=(x,y,w,h,r=20)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)))};
 function fillRound(x,y,w,h,c,r=20){ctx.fillStyle=c;round(x,y,w,h,r);ctx.fill()}
 function ellipse(x,y,rx,ry,c){ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill()}
 function line(x1,y1,x2,y2,c,width=4){ctx.strokeStyle=c;ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
 function poly(points,c){ctx.fillStyle=c;ctx.beginPath();points.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
 function star(x,y,r,c){const p=[];for(let k=0;k<10;k++){const a=Math.PI*k/5-Math.PI/2,v=k%2?r*.44:r;p.push([x+Math.cos(a)*v,y+Math.sin(a)*v]);}poly(p,c)}
 function cloud(x,y,s=1){ellipse(x,y,47*s,22*s,'#f8feff');ellipse(x-22*s,y-13*s,23*s,23*s,'#f8feff');ellipse(x+13*s,y-22*s,31*s,29*s,'#f8feff')}
 function tree(x,y,s=1){fillRound(x-12*s,y-6*s,24*s,110*s,'#87604c',8*s);ellipse(x,y-25*s,63*s,75*s,'#65b785');ellipse(x-32*s,y-22*s,37*s,44*s,'#86cc8d');ellipse(x+22*s,y-50*s,34*s,39*s,'#97d698')}
 function balloon(x,y,c,s=1){line(x,y+43*s,x+9*s,y+100*s,'#788599',2*s);ellipse(x,y,29*s,40*s,c);ellipse(x-11*s,y-11*s,7*s,17*s,'#ffffff65');poly([[x,y+36*s],[x-7*s,y+46*s],[x+7*s,y+46*s]],c)}
 function confetti(){for(let k=0;k<33;k++){const x=25+(k*137)%910,y=28+(k*83)%390;ctx.save();ctx.translate(x,y);ctx.rotate((k%5-2)*.3);ctx.fillStyle=colors[k%5];ctx.globalAlpha=.58;ctx.fillRect(-4,-8,8,16);ctx.restore()}}
 function bunting(y=86){line(0,y,960,y,'#667b96',3);for(let k=0;k<13;k++){const x=k*78;poly([[x,y],[x+62,y],[x+31,y+58]],colors[k%5])}}
 function backdrop(){const gr=ctx.createLinearGradient(0,0,0,H);const sky=background==='birthday'?['#ffdee8','#fff1d5']:background==='garden'?['#c9ebff','#fef8cd']:['#b2e8fa','#edfaff'];gr.addColorStop(0,sky[0]);gr.addColorStop(1,sky[1]);ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
  if(background==='birthday'){
   confetti();bunting(72);
   fillRound(320,130,320,106,'#fff9eb',26);ctx.strokeStyle='#f7b9ce';ctx.lineWidth=5;round(320,130,320,106,26);ctx.stroke();
   ctx.fillStyle='#263557';ctx.textAlign='center';ctx.font='bold 34px sans-serif';ctx.fillText(t('HARI JADI!','HAPPY BIRTHDAY!'),480,183);ctx.font='22px sans-serif';ctx.fillStyle='#d76b93';ctx.fillText('✦  ✦  ✦',480,214);
   for(let k=0;k<4;k++){balloon(80+k*42,220-k*25,colors[k],1);balloon(880-k*42,220-k*25,colors[(k+2)%5],1)}
   ctx.fillStyle='#e8c6b1';ctx.fillRect(0,472,W,248);for(let k=0;k<7;k++)line(0,487+k*40,960,487+k*40,'#ffffff50',2);
   fillRound(17,538,148,108,'#b7e2f2',7);fillRound(75,538,24,108,'#ff79a0',2);fillRound(17,586,148,24,'#ff79a0',2);
   fillRound(797,563,122,88,'#ffd97c',7);fillRound(848,563,19,88,'#e987b5',2);fillRound(797,598,122,17,'#e987b5',2);
  }else{
   cloud(142,111,1.2);cloud(720,86,1.4);cloud(384,168,.75);ellipse(837,82,44,44,'#ffe38a');
   ctx.fillStyle='#a4d5a4';ctx.beginPath();ctx.moveTo(0,385);ctx.quadraticCurveTo(215,237,439,386);ctx.quadraticCurveTo(648,236,960,385);ctx.lineTo(960,720);ctx.lineTo(0,720);ctx.fill();
   ctx.fillStyle=background==='carnival'?'#e6d0a5':'#98cf90';ctx.fillRect(0,455,W,265);
   if(background==='playground'){
    tree(66,338,.9);tree(905,335,.95);
    line(90,465,166,246,'#4f8191',13);line(240,465,166,246,'#4f8191',13);line(166,246,292,246,'#4f8191',12);line(292,246,370,465,'#4f8191',13);
    line(208,248,208,382,'#8c7a70',4);line(250,248,250,382,'#8c7a70',4);fillRound(194,377,70,15,'#f7b854',6);
    fillRound(708,282,127,29,'#7ea2d3',6);line(724,300,724,445,'#657d9b',10);line(813,300,813,445,'#657d9b',10);poly([[680,284],[771,216],[856,284]],'#e56c91');line(765,311,626,454,'#e2a641',29);line(766,309,628,449,'#ffd772',13);
    for(let k=0;k<12;k++)ellipse((k*101)%960,542+(k*37)%148,14,5,'#82bc80');
   }else if(background==='carnival'){
    const tent=(x,y,s)=>{poly([[x-110*s,y],[x,y-125*s],[x+110*s,y]],'#e86590');poly([[x-48*s,y],[x,y-125*s],[x+48*s,y]],'#fff3ce');fillRound(x-100*s,y,200*s,112*s,'#fff1bb',8);for(let k=0;k<4;k++)fillRound(x-100*s+k*53*s,y,25*s,112*s,'#f2a7bd',2);fillRound(x-33*s,y+47*s,66*s,65*s,'#ca7696',8)};
    tent(178,315,1.1);tent(782,339,.9);bunting(90);confetti();
    const x=480,y=244,r=117;ctx.strokeStyle='#7f92b9';ctx.lineWidth=7;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.stroke();for(let k=0;k<8;k++){const a=k*Math.PI/4;const bx=x+r*Math.cos(a),by=y+r*Math.sin(a);line(x,y,bx,by,'#7f92b9',3);fillRound(bx-17,by-8,34,24,colors[k%5],6)}line(x,y,x-65,437,'#7f92b9',10);line(x,y,x+65,437,'#7f92b9',10);
   }else{
    tree(97,334,1.2);tree(850,324,1.1);tree(750,324,.7);
    ctx.fillStyle='#f3d5aa';ctx.beginPath();ctx.moveTo(414,454);ctx.quadraticCurveTo(506,513,318,720);ctx.lineTo(688,720);ctx.quadraticCurveTo(490,548,536,454);ctx.fill();
    for(let k=0;k<24;k++){let x=24+(k*149)%910,y=471+(k*71)%230;if(x>335&&x<670)continue;line(x,y,x,y+23,'#579a6f',3);for(let z=0;z<5;z++){let a=z*Math.PI*2/5;ellipse(x+Math.cos(a)*8,y+Math.sin(a)*8,6,6,colors[k%5])}ellipse(x,y,4,4,'#ffe384')}
   }
  }
  const vignette=ctx.createRadialGradient(480,345,230,480,345,630);vignette.addColorStop(0,'#ffffff00');vignette.addColorStop(1,'#26355714');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
 }
 function drawProp(o){const w=o.w,h=o.h;ctx.save();ctx.scale(w/140,h/140);ctx.translate(-70,-70);
  switch(o.prop){
   case 'crown':poly([[10,40],[34,66],[70,22],[106,66],[130,40],[119,108],[21,108]],'#f7c744');poly([[20,84],[120,84],[119,108],[21,108]],'#df9b29');for(const [x,y] of [[10,40],[70,22],[130,40]])ellipse(x,y,8,8,'#ffe9a1');ellipse(70,78,9,13,'#e976aa');break;
   case 'glasses':fillRound(5,54,58,36,'#20364f',14);fillRound(77,54,58,36,'#20364f',14);line(63,65,77,65,'#20364f',6);line(14,59,45,59,'#8bbcd1',4);line(86,59,118,59,'#8bbcd1',4);break;
   case 'balloons':balloon(40,38,'#f684ab',.7);balloon(88,33,'#8bd7e2',.7);balloon(65,63,'#ffd77a',.65);break;
   case 'cake':fillRound(16,83,108,41,'#e89bb3',8);fillRound(18,78,104,16,'#fff4db',7);for(let k=0;k<3;k++){fillRound(43+k*24,41,8,35,'#6cc9d1',3);ellipse(47+k*24,34,5,8,'#ffbe53')}ellipse(70,125,63,8,'#8fb8d3');break;
   case 'star': star(70,70,58,'#f5bd39');star(70,70,43,'#ffe88c');break;
   default:for(let k=0;k<12;k++){const a=k*2.4,r=8+(k*19)%55,x=70+Math.cos(a)*r,y=70+Math.sin(a)*r;star(x,y,7+(k%3)*3,colors[k%5])}
  }ctx.restore();
 }
 function drawLayer(o){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle);if(o.kind==='prop')drawProp(o);
  else if(o.image){
   const x=-o.w/2,y=-o.h/2;
   if(o.kind==='photo'&&photoDisplay==='frame'){
    ctx.shadowColor='#24355135';ctx.shadowBlur=13;fillRound(x-8,y-8,o.w+16,o.h+16,'#fff',15);ctx.shadowBlur=0;round(x,y,o.w,o.h,10);ctx.save();ctx.clip();ctx.drawImage(o.image,x,y,o.w,o.h);ctx.restore();
   }else ctx.drawImage(o.image,x,y,o.w,o.h)
  }ctx.restore();
 }
 function render(mark=true){if(disposed)return;ctx.clearRect(0,0,W,H);backdrop();layers.forEach(drawLayer);
  if(mark&&selected){const o=layers.find(l=>l.id===selected);if(o){ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle);ctx.strokeStyle='#25466d';ctx.lineWidth=3;ctx.setLineDash([8,6]);ctx.strokeRect(-o.w/2-7,-o.h/2-7,o.w+14,o.h+14);ctx.setLineDash([]);for(const x of [-o.w/2-7,o.w/2+7])for(const y of [-o.h/2-7,o.h/2+7]){ellipse(x,y,5,5,'#fff');ellipse(x,y,3,3,'#25466d')}ctx.restore();}}
 }
 const id=()=>String(++seq),get=()=>layers.find(x=>x.id===selected);
 function poseControls(){const choice=q('character').value;for(const name of ['jim','is']){const disabled=choice!==name&&choice!=='both';q(name+'-pose').disabled=disabled;q(name+'-style').disabled=disabled;}q('style').value=q('jim-style').value===q('is-style').value?q('jim-style').value:'mixed';}
 function update(){poseControls();if(!get())selected='';const sel=q('layer');sel.innerHTML=opts([['',strings.none],...layers.map((o,k)=>[o.id,o.label+' · '+(k+1)])],selected);const o=get();root.querySelector('.booth-layer-note').textContent=o?o.label+' · '+Math.round(o.w/960*100)+'% · '+Math.round(o.angle*180/Math.PI)+'°':strings.noLayer;root.querySelectorAll('.booth-edit-buttons button').forEach(e=>e.disabled=!o);q('remove-photo').disabled=!layers.some(x=>x.kind==='photo');render();}
 function select(v){selected=v;update()}
 function add(o){layers.push(o);selected=o.id;update()}
 function clamp(o){o.x=Math.max(10,Math.min(W-10,o.x));o.y=Math.max(10,Math.min(H-10,o.y));}
 function fit(image,maxW,maxH){const scale=Math.min(maxW/image.naturalWidth,maxH/image.naturalHeight);return [Math.round(image.naturalWidth*scale),Math.round(image.naturalHeight*scale)]}
 function loadImage(source){return new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=source})}
 function validAsset(source){return typeof source==='string'&&/^data:image\/(?:png|jpe?g|webp|gif|avif);base64,/i.test(source)}
 function charName(o){return o.name||o.label?.toLowerCase()}
 function rememberCharacter(o,index){characterMemory.set(charName(o),{id:o.id,x:o.x,y:o.y,h:o.h,w:o.w,angle:o.angle,home:{...o.home},index});}
 function adjustedTransform(existing,image){const [baseW,baseH]=fit(image,310,430);if(!existing)return {baseW,baseH,w:baseW,h:baseH};
  // Match visible height when a new pose's aspect ratio differs. Preserve the layer's centre, rotation and stack position.
  const ratio=baseW/baseH,h=existing.h,w=(h/baseH)*baseW,homeH=existing.home?.h||baseH;
  return {baseW:homeH*ratio,baseH:homeH,w,h};
 }
 async function charUpdate(){
  const stamp=++characterSeq,choice=q('character').value;
  const names=choice==='both'?['jim','is']:choice==='none'?[]:[choice],missing=[];
  poseControls();assetNote.textContent='';
  // Remove only characters explicitly deselected and remember their placement for re-selection.
  layers.forEach((o,index)=>{if(o.kind==='character'&&!names.includes(charName(o)))rememberCharacter(o,index)});
  layers=layers.filter(o=>o.kind!=='character'||names.includes(charName(o)));
  if(!names.length){update();return}
  const loaded=await Promise.all(names.map(async name=>{const pose=q(name+'-pose').value,style=q(name+'-style').value;
   const source=pose==='original'?boothAssets?.[name]?.[style]:boothAssets?.[name]?.poses?.[pose]?.[style];
   if(!validAsset(source)){missing.push({name,pose});return {name,pose,style,image:null}}
   try{let image=imgCache.get(source);if(!image){image=await loadImage(source);imgCache.set(source,image)}return {name,pose,style,image}}
   catch{missing.push({name,pose});return {name,pose,style,image:null}}
  }));
  if(disposed||stamp!==characterSeq)return;
  const selectedBefore=selected;let added='';
  const missingNames=new Set(loaded.filter(x=>!x.image).map(x=>x.name));
  layers.forEach((o,index)=>{if(o.kind==='character'&&missingNames.has(charName(o)))rememberCharacter(o,index)});
  layers=layers.filter(o=>o.kind!=='character'||!missingNames.has(charName(o)));
  const available=loaded.map((o,k)=>({...o,k})).filter(o=>o.image).sort((a,b)=>(characterMemory.get(a.name)?.index??Infinity)-(characterMemory.get(b.name)?.index??Infinity));
  for(const {name,pose,style,image,k} of available){
   const old=layers.find(o=>o.kind==='character'&&charName(o)===name),oldIndex=old?layers.indexOf(old):-1;
   if(old&&old.pose===pose&&old.style===style&&old.image===image)continue;
   const saved=old||characterMemory.get(name),{baseW,baseH,w,h}=adjustedTransform(saved,image);let homeX=names.length===2?(k===0?244:716):730;const other=layers.find(o=>o.kind==='character'&&charName(o)!==name);if(!saved&&other&&Math.abs(other.x-homeX)<280)homeX=homeX<480?716:244;const homeY=480-baseH/2;
   const home={x:saved?.home?.x??homeX,y:saved?.home?.y??homeY,w:baseW,h:baseH};
   const replacement={id:saved?.id||id(),kind:'character',name,label:name==='jim'?'Jim':'Is',image,pose,style,w,h,x:saved?.x??homeX,y:saved?.y??homeY,angle:saved?.angle??0,home};
   // Same ID and index when replacing a current layer. Restore remembered order when a temporarily unavailable asset returns.
   if(oldIndex>=0)layers[oldIndex]=replacement;
   else{const index=saved?.index??layers.length;layers.splice(Math.min(index,layers.length),0,replacement);added=replacement.id;}
   characterMemory.delete(name);
  }
  if(missing.length)assetNote.textContent=missing.map(({name,pose})=>(name==='jim'?'Jim':'Is')+' · '+poses.find(x=>x[0]===pose)?.[1]).join(' / ')+' — '+strings.unavailable;
  selected=layers.some(o=>o.id===selectedBefore)?selectedBefore:added||'';
  update();
 }
 async function photoChange(file){const stamp=++photoSeq;if(!file)return;const mime=/^image\/(png|jpe?g|webp|gif|avif)$/i;if(!mime.test(file.type)||file.size>15*1024*1024){say(strings.badFile);q('file').value='';return}let url;try{url=URL.createObjectURL(file);const image=await loadImage(url);if(disposed||stamp!==photoSeq)return;if(image.naturalWidth*image.naturalHeight>30000000)throw Error('size');const [w,h]=fit(image,400,450);layers=layers.filter(o=>o.kind!=='photo');const home={w,h,x:480,y:406};add({id:id(),kind:'photo',label:strings.photo,image,...home,angle:0,home});say('')}catch{if(!disposed&&stamp===photoSeq)say(strings.photoError)}finally{if(url)URL.revokeObjectURL(url);if(!disposed&&stamp===photoSeq)q('file').value=''}}
 function removePhoto(){photoSeq++;layers=layers.filter(o=>o.kind!=='photo');q('file').value='';update();say('')}
 function clear(){characterSeq++;photoSeq++;characterMemory.clear();layers=[];selected='';q('character').value='none';q('jim-pose').value='original';q('is-pose').value='original';q('style').value='real';q('jim-style').value='real';q('is-style').value='real';q('file').value='';assetNote.textContent='';photoDisplay='frame';q('photo-display').value='frame';background='birthday';root.querySelectorAll('[data-bg]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.bg===background)));say('');update()}
 function modify(cmd){const o=get();if(!o)return;const delta=14;switch(cmd){case 'up':o.y-=delta;break;case 'down':o.y+=delta;break;case 'left':o.x-=delta;break;case 'right':o.x+=delta;break;case 'smaller':if(o.w>45&&o.h>45){o.w*=.9;o.h*=.9}break;case 'larger':if(o.w<1050&&o.h<900){o.w*=1.1;o.h*=1.1}break;case 'rotate-left':o.angle-=Math.PI/12;break;case 'rotate-right':o.angle+=Math.PI/12;break;case 'forward':{const z=layers.indexOf(o);if(z<layers.length-1)[layers[z],layers[z+1]]=[layers[z+1],layers[z]];break}case 'backward':{const z=layers.indexOf(o);if(z>0)[layers[z],layers[z-1]]=[layers[z-1],layers[z]];break}case 'reset':Object.assign(o,o.home,{angle:0});break;case 'remove':layers=layers.filter(x=>x!==o);if(o.kind==='character'){characterSeq++;characterMemory.delete(charName(o));q(charName(o)+'-pose').value='original';q('character').value=layers.filter(x=>x.kind==='character').length===2?'both':layers.find(x=>x.kind==='character')?.label.toLowerCase()||'none';assetNote.textContent='';}if(o.kind==='photo'){photoSeq++;q('file').value=''}selected='';break}clamp(o);update()}
 function point(e){const rect=canvas.getBoundingClientRect();return {x:(e.clientX-rect.left)*W/rect.width,y:(e.clientY-rect.top)*H/rect.height}}
 function hit(p,o){const dx=p.x-o.x,dy=p.y-o.y,c=Math.cos(o.angle),s=Math.sin(o.angle),x=dx*c+dy*s,y=-dx*s+dy*c;return Math.abs(x)<o.w/2+6&&Math.abs(y)<o.h/2+6}
 canvas.addEventListener('pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;const p=point(e),o=[...layers].reverse().find(x=>hit(p,x));if(!o){select('');return}selected=o.id;pointer={id:e.pointerId,dx:p.x-o.x,dy:p.y-o.y};canvas.setPointerCapture(e.pointerId);update();e.preventDefault()});
 canvas.addEventListener('pointermove',e=>{if(!pointer||pointer.id!==e.pointerId)return;const o=get();if(!o)return;const p=point(e);o.x=p.x-pointer.dx;o.y=p.y-pointer.dy;clamp(o);render();e.preventDefault()});
 const end=e=>{if(pointer?.id===e.pointerId){pointer=null;update()}};canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',end);
 canvas.addEventListener('keydown',e=>{const cmd={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right','+':'larger','-':'smaller',Delete:'remove',Backspace:'remove'}[e.key];if(cmd&&get()){e.preventDefault();modify(cmd)}});
 root.addEventListener('change',e=>{const cmd=e.target.dataset.booth;if(cmd==='style'){const style=e.target.value;if(style!=='mixed'){q('jim-style').value=style;q('is-style').value=style;charUpdate()}}if(cmd==='character'||cmd==='jim-style'||cmd==='is-style'||cmd==='jim-pose'||cmd==='is-pose')charUpdate();if(cmd==='layer')select(e.target.value);if(cmd==='file')photoChange(e.target.files?.[0]);if(cmd==='photo-display'){photoDisplay=e.target.value;update()}});
 root.addEventListener('click',e=>{const button=e.target.closest('button');if(!button||!root.contains(button))return;const cmd=button.dataset.booth;
  if(button.dataset.bg){background=button.dataset.bg;root.querySelectorAll('[data-bg]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.bg===background)));render();return}
  if(button.dataset.prop){if(layers.filter(o=>o.kind==='prop').length>=18){say(t('Had 18 prop. Buang satu dahulu.','18-prop limit. Remove one first.'));return}const def=propDefs.find(x=>x[0]===button.dataset.prop),offset=(layers.length%4)*32;const home={w:150,h:150,x:430+offset,y:310+offset};add({id:id(),kind:'prop',label:def[1],prop:def[0],...home,angle:0,home});return}
  if(cmd==='clear'){clear();return}if(cmd==='remove-photo'){removePhoto();return}if(cmd==='download'){
   render(false);try{canvas.toBlob(blob=>{if(disposed)return;if(!blob){say(strings.failure);return}const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='badutmurah-booth.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);say(strings.done)},'image/png')}catch{say(strings.failure)}finally{render()}return
  }if(cmd)modify(cmd)
 });
 update();
 return ()=>{disposed=true;photoSeq++;characterSeq++;layers=[];imgCache.clear();characterMemory.clear();root.replaceChildren()};
}
