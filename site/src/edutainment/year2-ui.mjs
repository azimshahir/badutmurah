import {installTactile,dragSource,dropTarget,makeTray,insertSupply,markButtons} from './tactile.mjs';
import {digits,placeValue,storyResult,cashTotal,arraysEqual} from './year2-content.mjs';
import {pathTo} from './catalog.mjs';
export function mountYear2(root,activity,content,locale){
 const ms=locale==='ms', tr=(a,b)=>ms?a:b, t=o=>o[locale], esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const Q=s=>root.querySelector(s),board=Q('#game-board'),progress=Q('#game-progress'),prompt=Q('#prompt'),feedback=Q('#game-feedback'),check=Q('#check-button'),hint=Q('#hint-button'),next=Q('#next-button');
 const type=content.type,total=content.rounds.length;
 const btn=(a,v,s,cl='',attrs='')=>'<button type="button" data-action="'+a+'" data-value="'+esc(v)+'" class="'+cl+'" '+attrs+'>'+s+'</button>';
 const chosen=(yes)=>yes?'chosen':'';
 const aria=(yes)=>'aria-pressed="'+yes+'"';
 const money=n=>'RM'+(n/100).toFixed(2);
 const colors=[['rose','#ef6b9b'],['gold','#facc15'],['green','#5cd698'],['blue','#75bce3'],['purple','#ab8ae6'],['cream','#fff5cf']];
 const shapes=['◆','●','✿','★','▲','♥'];
 let i=0,completed=0,solved=false,finished=false,state={},kite={c1:'',c2:'',marks:Array(8).fill(''),brush:'◆',tail:''};
 const round=()=>content.rounds[i];
 const announce=(kind,msg)=>{feedback.className='feedback '+kind;feedback.textContent=msg;};
 function status(){
  progress.value=completed;Q('#round-label').textContent=finished?tr('Semua misi selesai!','All missions complete!'):tr('Misi ','Mission ')+(i+1)+' / '+total;
  const phase=Math.min(2,Math.floor(i*3/total));Q('#milestones').innerHTML=[tr('Teroka','Explore'),tr('Cuba','Practise'),tr('Cabaran','Challenge')].map((s,k)=>'<li class="'+(finished||k<phase?'done':k===phase?'current':'')+'"><span class="milestone-dot">'+(finished||k<phase?'✓':k+1)+'</span><span>'+s+'</span></li>').join('');
 }
 function keypad(){
  return '<div class="y2-keypad" aria-label="'+tr('Pad nombor','Number keypad')+'">'+Array.from({length:10},(_,k)=>btn('num',k,k,'count-button')).join('')+btn('erase','','⌫','count-button','aria-label="'+tr('Padam digit terakhir','Delete last digit')+'"')+btn('clear','','✕','count-button','aria-label="'+tr('Kosongkan jawapan','Clear answer')+'"')+'</div>';
 }
 function answerBox(){return '<div class="y2-answer" aria-live="polite"><small>'+tr('Jawapan kamu','Your answer')+'</small><strong>'+esc(state.number||'—')+'</strong></div>'+keypad();}
 function scene(tag,body){return '<div class="y2-scene"><div class="scene-tag">✧ '+esc(tag)+'</div>'+body+'</div>';}
 function placeBoard(r){
 const names=ms?['Ribu','Ratus','Puluh','Sa']:['Thousands','Hundreds','Tens','Ones'];
 const indices=r.n===1000?[0,1,2,3]:[1,2,3];
 const ix={hundreds:1,tens:2,ones:3}[r.digit];
 const blocks=(d,n)=>Array.from({length:n},()=>'<i class="pv-block block-'+d+'"></i>').join('');
 if(r.mode==='value')return scene(tr('Makmal nombor','Number lab'),'<div class="pv-grid">'+indices.map(d=>'<div class="pv-column '+(d===ix?'active':'')+'"><small>'+names[d]+'</small><strong>'+digits(r.n)[d]+'</strong><div class="pv-pieces">'+blocks(d,digits(r.n)[d])+'</div></div>').join('')+'</div>'+answerBox());
 return scene(tr('Makmal nombor','Number lab'),'<div class="order-ticket"><span>'+tr('Bina nombor','Build number')+'</span><strong>'+r.n+'</strong></div><div class="pv-grid">'+indices.map(d=>'<div class="pv-column"><small>'+names[d]+'</small><strong>'+state.parts[d]+'</strong><div class="pv-pieces" aria-label="'+state.parts[d]+'">'+blocks(d,state.parts[d])+'</div><div class="counter">'+btn('part',d+'-','−','count-button','aria-label="'+tr('Kurangkan ','Remove ')+names[d]+'"')+btn('part',d+'+','+','count-button','aria-label="'+tr('Tambah ','Add ')+names[d]+'"')+'</div></div>').join('')+'</div><div class="sum-display">'+state.parts.map((x,k)=>x*[1000,100,10,1][k]).filter((x,k)=>indices.includes(k)).join(' + ')+' = <strong>'+state.parts.reduce((a,x,k)=>a+x*[1000,100,10,1][k],0)+'</strong></div>');
 }
 function storyBoard(r){
 return scene(tr('Kedai Jim','Jim’s shop'),'<blockquote>'+esc(t(r.story))+'</blockquote><div class="y2-equation"><strong>'+r.parts[0]+'</strong>'+r.parts.slice(1).map((n,k)=>'<span class="operator-box"><span>'+esc(state.ops[k]||'?')+'</span><span>'+['+','−'].map(o=>btn('operator',k+':'+o,o,'operator '+chosen(state.ops[k]===o),aria(state.ops[k]===o))).join('')+'</span></span><strong>'+n+'</strong>').join('')+'<span>=</span></div>'+answerBox());
 }
 function cashBoard(r){
 const denoms=[5000,2000,1000,500,100,50,20,10,5];
 return scene(tr('Kaunter wang mainan','Play-money till'),'<div class="y2-receipt"><div><span>'+tr('Harga','Price')+'</span><strong>'+money(r.price)+'</strong></div><div><span>'+tr('Diterima','Paid')+'</span><strong>'+money(r.paid)+'</strong></div></div><div class="cash-grid">'+denoms.map(d=>'<div class="cash-denom"><div class="'+(d>=100?'play-note':'play-coin')+'">'+(d>=100?'RM'+d/100:d+' sen')+'</div><div class="counter">'+btn('cash',d+'-','−','count-button','aria-label="'+tr('Kurangkan ','Remove ')+money(d)+'"')+'<strong>'+(state.cash[d]||0)+'</strong>'+btn('cash',d+'+','+','count-button','aria-label="'+tr('Tambah ','Add ')+money(d)+'"')+'</div></div>').join('')+'</div><div class="sum-display">'+tr('Baki kamu','Your change')+' <strong>'+money(cashTotal(state.cash))+'</strong></div>'+btn('cash-reset','',tr('Mula semula','Clear change'),'dj-btn hint-button')+'<p class="board-note">'+tr('Kad wang mainan bukan rupa wang sebenar.','These are play-money cards, not real banknotes.')+'</p>');
 }
 function clockFace(h,m){let ticks='';for(let k=0;k<60;k++){const a=k*Math.PI/30;const r=k%5===0?82:90;const x=100+Math.sin(a)*r,y=100-Math.cos(a)*r;const x2=100+Math.sin(a)*95,y2=100-Math.cos(a)*95;ticks+='<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="#1e293b" stroke-width="'+(k%5===0?2:0.8)+'"/>';if(k%5===0){const j=k/5||12;ticks+='<text x="'+(100+Math.sin(a)*69)+'" y="'+(105-Math.cos(a)*69)+'" text-anchor="middle" font-size="15" font-weight="700">'+j+'</text>';}}
 return '<svg class="analog-clock" viewBox="0 0 200 200" role="img" aria-label="'+tr('Muka jam analog','Analogue clock face')+'"><circle cx="100" cy="100" r="98" fill="#fff" stroke="#1e293b" stroke-width="3"/>'+ticks+'<path data-clock-hand="h" d="M100 100V52" stroke="#1e293b" stroke-width="12" stroke-linecap="round" transform="rotate('+((h%12)*30+m/2)+' 100 100)"/><path data-clock-hand="m" d="M100 100V27" stroke="#f04e7f" stroke-width="8" stroke-linecap="round" transform="rotate('+m*6+' 100 100)"/><circle data-clock-hand="m" cx="100" cy="27" r="9" fill="#f04e7f" transform="rotate('+m*6+' 100 100)"/><circle data-clock-hand="h" cx="100" cy="52" r="10" fill="#1e293b" transform="rotate('+((h%12)*30+m/2)+' 100 100)"/><circle cx="100" cy="100" r="5" fill="#1e293b"/></svg>';}
 function clockBoard(r){
 let controls='<div class="time-controls">'+[['h',tr('Jam','Hour'),state.h],['m',tr('Minit','Minute'),String(state.m).padStart(2,'0')]].map(([key,label,n])=>'<div><span>'+label+'</span><div class="counter">'+btn('time',key+'-','−','count-button','aria-label="'+tr('Kurangkan ','Decrease ')+label+'"')+'<strong>'+n+'</strong>'+btn('time',key+'+','+','count-button','aria-label="'+tr('Tambah ','Increase ')+label+'"')+'</div></div>').join('')+'</div>';
 return scene(tr('Jam harian','Daily clock'),clockFace(r.mode==='read'?r.h:state.h,r.mode==='read'?r.m:state.m)+controls+'<p class="board-note">'+tr('Ubah jam dan minit. Minit berubah lima demi lima.','Change the hour and minute. Minutes move in five-minute steps.')+'</p>');
 }
 function blankBoard(r){
 return scene(tr('Bengkel Bahasa Melayu','Malay language workshop'),'<div class="sentence-strip" lang="ms">'+r.sentence.map((s,k)=>esc(s)+(k<r.options.length?'<mark>'+esc(state.words[k]||'_____')+'</mark>':'')).join('')+'</div>'+r.options.map((opts,k)=>'<div class="word-set"><small>'+tr('Ruang ','Blank ')+(k+1)+'</small><div>'+opts.map(s=>btn('blank',k+':'+s,esc(s),'word-token '+chosen(state.words[k]===s),aria(state.words[k]===s))).join('')+'</div></div>').join(''));
 }
 function readingBoard(r){
 return scene('Reading quest','<article class="story-card" lang="en"><span>📖 '+tr('Kad cerita','Story card')+'</span><p>'+esc(r.story)+'</p></article><div class="word-set"><small>'+tr('Pilih petunjuk yang betul','Choose the correct clue')+'</small><div>'+r.choices.map(s=>btn('reading',s,esc(s),'word-token '+chosen(state.choice===s),aria(state.choice===s))).join('')+'</div></div>');
 }
 function animalBoard(r){
 return scene(tr('Makmal haiwan','Animal lab'),'<div class="animal-grid">'+r.items.map(([emoji,bm,en],k)=>'<article class="animal-card"><span aria-hidden="true">'+emoji+'</span><strong>'+esc(ms?bm:en)+'</strong><div>'+[['egg',tr('🥚 Bertelur','🥚 Lays eggs')],['live',tr('🐾 Melahirkan','🐾 Gives birth')]].map(([v,s])=>btn('animal',k+':'+v,s,'animal-option '+chosen(state.animals[k]===v),aria(state.animals[k]===v))).join('')+'</div></article>').join('')+'</div>');
 }
 const color=id=>colors.find(x=>x[0]===id)?.[1]||'#fff4cc';
 function kiteArt(interactive=false){return '<div class="kite-wrap"><div class="kite-wing" style="--c1:'+color(kite.c1)+';--c2:'+color(kite.c2)+'"><div class="kite-motifs">'+kite.marks.map((s,k)=>interactive?btn('kite-mark',k,s||'＋','kite-cell','aria-label="'+tr('Ruang motif ','Motif space ')+(k+1)+'"'):'<span class="kite-cell">'+(s||'')+'</span>').join('')+'</div></div><div class="kite-tail">'+(kite.tail?Array(5).fill(kite.tail).join(' '):'· · ·')+'</div></div>';}
 function kiteBoard(){
 let tools='';if(i===0)tools=['c1','c2'].map((k,n)=>'<div class="word-set"><small>'+tr('Warna ','Colour ')+(n+1)+'</small><div>'+colors.map(([id,c])=>btn('kite-color',k+':'+id,'<span style="background:'+c+'" class="paint-swatch"></span>','palette-button '+chosen(kite[k]===id),'aria-label="'+id+'" '+aria(kite[k]===id))).join('')+'</div></div>').join('');
 if(i===1)tools='<div class="word-set"><small>'+tr('Pilih bentuk, kemudian tekan ruang pada wau.','Pick a shape, then tap a space on the wau.')+'</small><div>'+shapes.map(s=>btn('kite-brush',s,s,'word-token '+chosen(kite.brush===s),aria(kite.brush===s))).join('')+'</div></div>';
 if(i===2)tools='<div class="word-set"><small>'+tr('Hias ekor','Decorate the tail')+'</small><div>'+['◆','🎀','★','●'].map(s=>btn('kite-tail',s,s,'word-token '+chosen(kite.tail===s),aria(kite.tail===s))).join('')+'</div></div>';
 return scene(tr('Studio wau','Wau studio'),kiteArt(i===1)+tools);
 }
 function spellBoard(r){
 return scene(tr('Bengkel Jawi','Jawi workshop'),'<div class="spell-preview" dir="rtl" lang="ms-Arab">'+(state.letters.map(k=>state.tokens[k]).join('')||'…')+'</div><div class="word-slots" dir="rtl">'+Array.from({length:r.letters.length},(_,k)=>state.letters[k]!==undefined?btn('spell-undo',k,esc(state.tokens[state.letters[k]]),'word-slot filled'):'<span class="word-slot empty">'+(k+1)+'</span>').join('')+'</div><div class="token-tray" dir="rtl">'+state.tokens.map((s,k)=>btn('spell',k,esc(s),'word-token','lang="ms-Arab" '+(state.letters.includes(k)||state.letters.length===r.letters.length?'disabled':''))).join('')+'</div>');
 }
 function ready(){
 const r=round();if(type==='place')return r.mode==='build'||!!state.number;if(type==='story')return state.ops.filter(Boolean).length===r.ops.length&&!!state.number;if(type==='cash'||type==='clock')return true;if(type==='blank')return state.words.filter(Boolean).length===r.options.length;if(type==='reading')return !!state.choice;if(type==='classify')return state.animals.filter(Boolean).length===r.items.length;if(type==='kite')return i===0?kite.c1&&kite.c2&&kite.c1!==kite.c2:i===1?kite.marks.some(s=>s&&kite.marks.filter(x=>x===s).length>=2):!!kite.tail;if(type==='spell')return state.letters.length===r.letters.length;return false;
 }
 function render(focus=null){
 const r=round();board.innerHTML=({place:placeBoard,story:storyBoard,cash:cashBoard,clock:clockBoard,blank:blankBoard,reading:readingBoard,classify:animalBoard,kite:kiteBoard,spell:spellBoard}[type])(r);
 if(!solved)decorateTactile();
 check.disabled=solved||!ready();if(solved)board.querySelectorAll('button').forEach(b=>b.disabled=true);
 if(focus)[...board.querySelectorAll('button')].find(b=>b.dataset.action===focus[0]&&b.dataset.value===focus[1]&&!b.disabled)?.focus({preventScroll:true});
 }

 function decorateTactile(){
 const r=round(),scene=board.firstElementChild;if(!scene)return;
 if(type==='place'&&r.mode==='build'){
 const ids=r.n===1000?[0,1,2,3]:[1,2,3],names=ms?['Ribu','Ratus','Puluh','Sa']:['Thousands','Hundreds','Tens','Ones'];
 const supply=insertSupply(scene,'pv-block',ids,ids.map(k=>['🟨','▦','▥','▪'][k]+' '+names[k]),tr('Seret blok ke lajur yang betul','Drag blocks into their place-value column'));dropTarget(supply,'pv-return');
 board.querySelectorAll('.pv-column').forEach((el,n)=>{dropTarget(el,'pv-column',ids[n]);el.querySelectorAll('.pv-block').forEach(piece=>dragSource(piece,'pv-existing',ids[n]));});
 }
 if(type==='place'&&r.mode==='value'||type==='story'){markButtons(board,'num');dropTarget(board.querySelector('.y2-answer'),'number-answer');}
 if(type==='story'){markButtons(board,'operator');board.querySelectorAll('.operator-box').forEach((el,k)=>dropTarget(el,'operator-box',k));}
 if(type==='cash'){
 board.querySelectorAll('.cash-denom').forEach(el=>{const v=el.querySelector('[data-action="cash"][data-value$="+"]')?.dataset.value.slice(0,-1);if(v)dragSource(el.querySelector('.play-note,.play-coin'),'cash-note',v);});
 const tray=makeTray(scene,'cash-tray',tr('Seret wang baki ke sini','Drag change into the tray'),money(cashTotal(state.cash)));
 const pieces=document.createElement('div');pieces.className='cash-tray-pieces';Object.entries(state.cash).filter(([v,n])=>n).forEach(([v,n])=>{const el=document.createElement('span');el.className='drag-piece';el.textContent=(Number(v)>=100?'RM'+Number(v)/100:v+' sen')+' × '+n;el.setAttribute('aria-hidden','true');dragSource(el,'cash-return',v);pieces.append(el);});tray.append(pieces);dropTarget(board.querySelector('.cash-grid'),'cash-bank');}
 if(type==='clock'){if(r.mode==='read')board.querySelectorAll('[data-clock-hand]').forEach(el=>delete el.dataset.clockHand);else{const svg=board.querySelector('.analog-clock');svg?.classList.add('clock-movable');const instruction=document.createElement('p');instruction.className='tactile-caption';instruction.textContent=tr('Seret jarum jam secara langsung.','Drag the clock hands directly.');svg?.before(instruction);}}
 if(type==='blank'){markButtons(board,'blank');board.querySelectorAll('.sentence-strip mark').forEach((el,k)=>dropTarget(el,'blank-slot',k));}
 if(type==='reading'){markButtons(board,'reading');makeTray(scene,'evidence',tr('Seret petunjuk daripada pilihan ke sini','Drag the evidence here'),state.choice);}
 if(type==='classify'){board.querySelectorAll('.animal-card').forEach((el,k)=>dragSource(el.querySelector('span'),'animal-card',k));const bins=document.createElement('div');bins.className='animal-bins';makeTray(bins,'animal-bin',tr('🥚 Bertelur','🥚 Lays eggs'),r.items.filter((_,k)=>state.animals[k]==='egg').map(a=>a[0]).join(' '),'egg');makeTray(bins,'animal-bin',tr('🐾 Melahirkan','🐾 Gives birth'),r.items.filter((_,k)=>state.animals[k]==='live').map(a=>a[0]).join(' '),'live');scene.prepend(bins);}
 if(type==='kite'){if(i===0){markButtons(board,'kite-color');dropTarget(board.querySelector('.kite-wing'),'kite-color-target');}if(i===1){markButtons(board,'kite-brush');board.querySelectorAll('[data-action="kite-mark"]').forEach(el=>{dropTarget(el,'kite-spot',el.dataset.value);if(kite.marks[+el.dataset.value])dragSource(el,'kite-existing',el.dataset.value);});}if(i===2){markButtons(board,'kite-tail');dropTarget(board.querySelector('.kite-tail'),'kite-tail-target');}}
 if(type==='spell'){markButtons(board,'spell');board.querySelectorAll('.word-slot.empty').forEach((el,k)=>{if(k===0)dropTarget(el,'spell-next');});markButtons(board,'spell-undo','spell-return');dropTarget(board.querySelector('.token-tray'),'spell-bank');}
 }
 function tactileDrop(kind,v,target,w){if(solved||finished)return;const r=round();let ok=true;
 if(kind==='pv-block'&&target==='pv-column'&&v===w){const k=+v;state.parts[k]=Math.min(k===0?1:9,state.parts[k]+1);}
 else if(kind==='pv-existing'&&target==='pv-return')state.parts[+v]=Math.max(0,state.parts[+v]-1);
 else if(kind==='num'&&target==='number-answer'&&state.number.length<4)state.number+=v;
 else if(kind==='operator'&&target==='operator-box'){const [k,o]=v.split(':');if(k===w)state.ops[+k]=o;else ok=false;}
 else if(kind==='cash-note'&&target==='cash-tray')state.cash[+v]=Math.min(20,(state.cash[+v]||0)+1);
 else if(kind==='cash-return'&&target==='cash-bank')state.cash[+v]=Math.max(0,(state.cash[+v]||0)-1);
 else if(kind==='blank'&&target==='blank-slot'){const [k,s]=v.split(':');if(k===w)state.words[+k]=s;else ok=false;}
 else if(kind==='reading'&&target==='evidence')state.choice=v;
 else if(kind==='animal-card'&&target==='animal-bin')state.animals[+v]=w;
 else if(kind==='kite-color'&&target==='kite-color-target'){const [k,s]=v.split(':');kite[k]=s;}
 else if(kind==='kite-brush'&&target==='kite-spot'){kite.brush=v;kite.marks[+w]=v;}
 else if(kind==='kite-existing'&&target==='kite-spot'&&v!==w){const old=kite.marks[+w];kite.marks[+w]=kite.marks[+v];kite.marks[+v]=old||'';}
 else if(kind==='kite-tail'&&target==='kite-tail-target')kite.tail=v;
 else if(kind==='spell'&&target==='spell-next'&&!state.letters.includes(+v)&&state.letters.length<r.letters.length)state.letters.push(+v);
 else if(kind==='spell-return'&&target==='spell-bank')state.letters.splice(+v,1);
 else ok=false;
 if(ok){announce('','');render();}
 }
 function moveClock(hand,x,y,done){if(type!=='clock'||round().mode!=='set'||solved||finished)return;
 const svg=board.querySelector('.analog-clock'),rect=svg?.getBoundingClientRect();if(!rect)return;const dx=x-(rect.left+rect.width/2),dy=y-(rect.top+rect.height/2);if(Math.hypot(dx,dy)<8)return;
 const angle=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;
 if(hand==='m')state.m=(Math.round(angle/30)%12)*5;
 else {const hour=Math.round((angle-state.m/2)/30+12)%12;state.h=hour||12;}
 svg.querySelectorAll('[data-clock-hand="h"]').forEach(el=>el.setAttribute('transform','rotate('+((state.h%12)*30+state.m/2)+' 100 100)'));
 svg.querySelectorAll('[data-clock-hand="m"]').forEach(el=>el.setAttribute('transform','rotate('+state.m*6+' 100 100)'));
 const readouts=board.querySelectorAll('.time-controls strong');if(readouts.length===2){readouts[0].textContent=state.h;readouts[1].textContent=String(state.m).padStart(2,'0');}
 if(done){announce('','');render();}
 }
 
 function start(){const r=round();solved=false;finished=false;state={parts:[0,0,0,0],number:'',ops:[],cash:{},h:12,m:0,words:[],choice:'',animals:[],letters:[],tokens:type==='spell'?[...r.letters,...r.extra].reverse():[]};status();
 prompt.innerHTML='<div class="question-glow"><span aria-hidden="true">✶</span><div><p class="eyebrow">'+tr('MISI','MISSION')+' '+(i+1)+' / '+total+'</p><h2 id="question-title" tabindex="-1">'+esc(t(r.question))+'</h2></div></div>';
 check.hidden=false;hint.hidden=false;next.hidden=true;announce('','');render();}
 function correct(){const r=round();if(type==='place')return r.mode==='build'?arraysEqual(state.parts,digits(r.n)):Number(state.number)===placeValue(r);if(type==='story')return arraysEqual(state.ops,r.ops)&&Number(state.number)===storyResult(r);if(type==='cash')return cashTotal(state.cash)===r.paid-r.price;if(type==='clock')return state.h===r.h&&state.m===r.m;if(type==='blank')return arraysEqual(state.words,r.answer);if(type==='reading')return state.choice===r.answer;if(type==='classify')return arraysEqual(state.animals,r.answer);if(type==='kite')return ready();if(type==='spell')return arraysEqual(state.letters.map(k=>state.tokens[k]),r.letters);return false;}
 function explanation(){const r=round();
 if(type==='place')return r.mode==='build'?r.n+' = '+digits(r.n).map((d,k)=>d*[1000,100,10,1][k]).filter(Boolean).join(' + '):tr('Nilai digit ialah ','The digit value is ')+placeValue(r)+'.';
 if(type==='story')return r.parts[0]+' '+r.parts.slice(1).map((n,k)=>r.ops[k]+' '+n).join(' ')+' = '+storyResult(r)+'.';
 if(type==='cash')return money(r.paid)+' − '+money(r.price)+' = '+money(r.paid-r.price)+'.';
 if(type==='clock')return tr('Masa ialah ','The time is ')+r.h+':'+String(r.m).padStart(2,'0')+'.';
 if(type==='blank')return r.sentence.map((s,k)=>s+(r.answer[k]||'')).join('');
 if(type==='reading')return r.answer+'. '+t(r.hint);
 if(type==='classify')return r.items.map((a,k)=>(ms?a[1]:a[2])+': '+(r.answer[k]==='egg'?tr('bertelur','lays eggs'):tr('melahirkan anak','gives birth'))).join(' · ');
 if(type==='spell')return r.name+' = '+r.letters.join('');
 return tr('Pilihan kreatif kamu diterima!','Your creative choices are welcome!');}
 function finish(){finished=true;status();prompt.innerHTML='<div class="question-glow"><div><h2 id="question-title" tabindex="-1">'+tr('Hebat! Semua misi selesai.','Great! All missions complete.')+'</h2></div></div>';board.innerHTML='<div class="result-panel">'+(type==='kite'?kiteArt():'<div class="result-stars">★ ★ ★</div>')+'<p class="result-score">'+total+'/'+total+' '+tr('misi','missions')+'</p><div class="result-buttons">'+btn('restart','',tr('Main semula','Play again'),'dj-btn primary')+'<a class="dj-btn hint-button" href="'+pathTo(locale)+'">'+tr('Misi lain','Other missions')+'</a></div></div>';next.hidden=true;announce('','');Q('#question-title').focus();}
 installTactile(board,tactileDrop,moveClock);
 board.addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(!b||b.disabled)return;const a=b.dataset.action,v=b.dataset.value;if(a==='restart'){i=0;completed=0;kite={c1:'',c2:'',marks:Array(8).fill(''),brush:'◆',tail:''};start();return;}if(solved||finished)return;
 if(a==='part'){const k=Number(v[0]);state.parts[k]=Math.max(0,Math.min(k===0?1:9,state.parts[k]+(v.endsWith('+')?1:-1)));}
 if(a==='num'&&state.number.length<4)state.number+=v;if(a==='erase')state.number=state.number.slice(0,-1);if(a==='clear')state.number='';
 if(a==='operator'){const [k,o]=v.split(':');state.ops[+k]=o;}if(a==='cash'){const n=Number(v.slice(0,-1));state.cash[n]=Math.max(0,Math.min(20,(state.cash[n]||0)+(v.endsWith('+')?1:-1)));}if(a==='cash-reset')state.cash={};
 if(a==='time'){let d=v.endsWith('+')?1:-1;if(v.startsWith('h'))state.h=(state.h-1+d+12)%12+1;else state.m=(state.m+d*5+60)%60;}
 if(a==='blank'){const [k,s]=v.split(':');state.words[+k]=s;}if(a==='reading')state.choice=v;if(a==='animal'){const [k,s]=v.split(':');state.animals[+k]=s;}
 if(a==='kite-color'){const [k,s]=v.split(':');kite[k]=s;}if(a==='kite-brush')kite.brush=v;if(a==='kite-mark')kite.marks[+v]=kite.marks[+v]===kite.brush?'':kite.brush;if(a==='kite-tail')kite.tail=v;
 if(a==='spell'&&!state.letters.includes(+v))state.letters.push(+v);if(a==='spell-undo')state.letters.splice(+v,1);
 announce('','');render([a,v]);});
 hint.addEventListener('click',()=>announce('hint',tr('Petunjuk: ','Hint: ')+t(round().hint)));
 check.addEventListener('click',()=>{if(solved||!ready())return;if(!correct()){announce('retry',tr('Belum tepat. Cuba lagi atau gunakan petunjuk.','Not quite. Try again or use the hint.'));return;}solved=true;completed=i+1;status();render();announce('correct',tr('★ Misi selesai! ','★ Mission complete! ')+explanation());check.hidden=true;hint.hidden=true;next.hidden=false;next.textContent=i===total-1?tr('Lihat pencapaian →','See achievement →'):tr('Misi seterusnya →','Next mission →');next.focus({preventScroll:true});});
 next.addEventListener('click',()=>{if(i===total-1){finish();return;}i++;start();Q('#question-title').focus({preventScroll:true});});
 start();
}
