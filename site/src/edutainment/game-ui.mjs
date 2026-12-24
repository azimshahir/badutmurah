import {mountPreschool} from './preschool-ui.mjs';
import {mountYear6} from './year6-ui.mjs';
import {mountYear5} from './year5-ui.mjs';
import {mountYear4} from './year4-ui.mjs';
import {mountYear3} from './year3-ui.mjs';
import {installTactile,dragSource,dropTarget,makeTray,insertSupply,markButtons} from './tactile.mjs';
import {mountSound} from './sound.mjs';
import {trackGameCompletion} from './progress.mjs';
import {mountYear2} from './year2-ui.mjs';
import {getActivity,pathTo} from './catalog.mjs';
import {getContent,queueNames,queueAnswers,bondCorrect,orderCorrect} from './game-content.mjs';
const root=document.querySelector('[data-game]');
if(root){
 const soundRoot=document.querySelector('.game-sound');if(soundRoot)mountSound(soundRoot,root.dataset.locale);
 const locale=root.dataset.locale==='ms'?'ms':'en', isMs=locale==='ms', game=root.dataset.game;
 const activity=getActivity(game), content=getContent(game);
 if(activity&&content){trackGameCompletion(root,activity,content);if(activity.stageId==='preschool')mountPreschool(root,activity,content,locale);else if(activity.stageId==='year-6')mountYear6(root,activity,content,locale);else if(activity.stageId==='year-5')mountYear5(root,activity,content,locale);else if(activity.stageId==='year-4')mountYear4(root,activity,content,locale);else if(activity.stageId==='year-3')mountYear3(root,activity,content,locale);else if(activity.stageId==='year-2')mountYear2(root,activity,content,locale);else mount(root,activity,content,locale,isMs);}
}
function mount(root,activity,content,locale,ms){
 const board=root.querySelector('#game-board'), prompt=root.querySelector('#prompt'), feedback=root.querySelector('#game-feedback'),
 checkButton=root.querySelector('#check-button'),hintButton=root.querySelector('#hint-button'),nextButton=root.querySelector('#next-button'),
 progress=root.querySelector('#game-progress'),roundLabel=root.querySelector('#round-label'),milestones=root.querySelector('#milestones');
 const tr=(a,b)=>ms?a:b, t=v=>v?.[locale]??'', esc=v=>String(v).replace(/[&<>"']/g,s=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[s]));
 const ord=n=>ms?(['','pertama','kedua','ketiga','keempat','kelima','keenam','ketujuh','kelapan','kesembilan','kesepuluh'][n]||n):(['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth'][n]||n);
 const game=activity.id,total=content.rounds.length,type=content.type;
 let i=0,completed=0,solved=false,finished=false,clicks=[],selected='',left=0,right=0,previous=null,tokenOrder=[],chosen=[],attempts=0;
 let resetQueueScroll=true;
 let card={bg:'mint',stickers:[],greeting:'',paletteChosen:false};
 let stickerChoice='star';
 const phaseNames=[tr('Teroka','Explore'),tr('Cuba','Practise'),tr('Cabaran','Challenge')];
 const themes=[['mint','#d3eee5'],['peach','#ffd3bb'],['sky','#d4e9fc'],['lavender','#e8defc']];
 const stamps=[['star','⭐',tr('Bintang','Star')],['flower','🌸',tr('Bunga','Flower')],['balloon','🎈',tr('Belon','Balloon')],['heart','💛',tr('Hati','Heart')],['sun','☀️',tr('Matahari','Sun')],['spark','✨',tr('Kilauan','Sparkle')]];
 const greetings=[['thanks',tr('Terima kasih kerana menjaga saya!','Thank you for taking care of me!')],['love',tr('Saya sayang keluarga saya!','I love my family!')],['help',tr('Terima kasih kerana selalu membantu saya.','Thank you for always helping me.')]];
 const button=(act,val,html,attrs='')=>'<button type="button" data-action="'+act+'" data-value="'+esc(val)+'" '+attrs+'>'+html+'</button>';
 const current=()=>content.rounds[i];
 const avatarColors=['#E995C3','#68B9B4','#F0AD63','#8E8AE6','#EFD46A','#75A6E4','#E7A4A0','#6CC89A','#9FC3F4','#F1B77D'];
 const fruit=which=>'<svg viewBox="0 0 42 42" aria-hidden="true" class="fruit '+(which==='left'?'fruit-left':'fruit-right')+'"><path d="M21 12Q9 3 5 17Q1 31 12 36Q18 38 21 34Q30 39 36 30Q42 18 33 12Q27 8 21 12Z" fill="'+(which==='left'?'#F68A9B':'#70CFA0')+'" stroke="#263557" stroke-width="1.8"/><path d="M21 12Q20 5 24 2" stroke="#263557" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M23 9Q29 0 36 5Q30 12 23 9Z" fill="#3F9674" stroke="#263557" stroke-width="1"/><path d="M10 18Q7 23 11 27" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".75"/></svg>';
 const shopper=(n)=>'<svg viewBox="0 0 86 106" aria-hidden="true"><ellipse cx="43" cy="96" rx="31" ry="6" fill="#263557" opacity=".15"/><path d="M18 70Q43 55 68 70L73 90H13Z" fill="'+avatarColors[n]+'" stroke="#263557" stroke-width="3"/><circle cx="43" cy="41" r="24" fill="'+['#f6c592','#c7865d','#ffdfae','#d5a16c'][n%4]+'" stroke="#263557" stroke-width="2.5"/><path d="M19 39Q13 12 42 11Q73 13 67 39L59 30Q41 37 30 26L24 38Z" fill="'+['#46352e','#332e35','#55402f'][n%3]+'" stroke="#263557" stroke-width="2"/><circle cx="35" cy="44" r="2.6" fill="#263557"/><circle cx="51" cy="44" r="2.6" fill="#263557"/><path d="M35 53Q43 60 51 53" stroke="#263557" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 68L12 80M65 68L75 80" stroke="#263557" stroke-width="4" stroke-linecap="round"/>'+(n%2===0?'<path d="M20 17Q43 4 64 17l-4 6H23z" fill="'+avatarColors[n]+'" stroke="#263557" stroke-width="2"/>':'<path d="M19 20L12 15l-4 8 12 5z" fill="'+avatarColors[n]+'" stroke="#263557" stroke-width="2"/>')+'</svg>';
 function renderPrompt(){
   let q='';
   if(type==='queue'){
    const r=current();
    q=r.mode==='after'?tr('Siapakah seorang selepas pelanggan '+ord(r.clue)+'?', 'Who is one place after the '+ord(r.clue)+' customer?'):
      r.mode==='before'?tr('Siapakah seorang sebelum pelanggan '+ord(r.clue)+'?', 'Who is one place before the '+ord(r.clue)+' customer?'):
      r.mode==='pair'?tr('Pilih pelanggan '+ord(r.rank)+', kemudian pelanggan '+ord(r.second)+'.','Choose the '+ord(r.rank)+' customer, then the '+ord(r.second)+'.'):
      tr('Siapakah pelanggan '+ord(r.rank)+'?', 'Who is the '+ord(r.rank)+' customer?');
   } else if(type==='bond'){
    const r=current();
    q=r.different?tr('Cari pasangan nombor lain untuk '+r.target+'.','Find a different pair for '+r.target+'.'):
     r.fixed===null?tr('Bina '+r.target+' epal dengan dua bakul.','Make '+r.target+' apples using two baskets.'):
     tr('Pesanan '+r.target+' epal. Jim sudah ada '+r.fixed+'. Berapa lagi?', 'Order: '+r.target+' apples. Jim has '+r.fixed+'. How many more?');
   } else if(type==='creative'){
    q=[tr('Pilih warna kad untuk keluarga.','Choose a card colour for your family.'),tr('Hias kad dengan sekurang-kurangnya dua pelekat.','Decorate your card with at least two stickers.'),tr('Pilih ucapan terima kasih.','Choose a thank-you message.')][i];
   } else q=t(current().question??current().prompt);
   prompt.innerHTML='<div class="question-glow"><span aria-hidden="true">✶</span><div><p class="eyebrow">'+esc(tr('MISI','MISSION')+' '+(i+1)+' / '+total)+'</p><h2 id="question-title" tabindex="-1">'+esc(q)+'</h2></div></div>';
 }
 function renderProgress(){
   progress.value=completed;roundLabel.textContent=tr('Misi ','Mission ')+Math.min(i+1,total)+' / '+total;
   const phase=Math.min(2,Math.floor(i*3/total));
   milestones.innerHTML=phaseNames.map((p,index)=>'<li class="'+(index<phase||finished?'done':index===phase?'current':'')+'"><span class="milestone-dot" aria-hidden="true">'+(index<phase||finished?'✓':index+1)+'</span><span>'+esc(p)+'</span></li>').join('');
 }
 function ready(){
   if(type==='queue')return clicks.length===(current().mode==='pair'?2:1);
   if(type==='bond')return true;
   if(type==='order')return chosen.length===current().answer.length;
   if(type==='choice')return !!selected;
   if(type==='creative')return i===0?card.paletteChosen:i===1?card.stickers.filter(Boolean).length>=2:!!card.greeting;
   return false;
 }
 function restoreFocus(key){
   if(!key)return;
   let candidate=[...board.querySelectorAll('[data-action]')].find(el=>el.dataset.action===key.action&&el.dataset.value===key.value&&!el.disabled);
   if(!candidate)candidate=board.querySelector('button:not([disabled])');
   candidate?.focus({preventScroll:true});
 }
 function paintBoard(key=null){
   if(type==='queue')queueBoard();
   if(type==='bond')bondBoard();
   if(type==='choice')choiceBoard();
   if(type==='order')orderBoard();
   if(type==='creative')creativeBoard();
   if(!solved)decorateTactile();
   checkButton.disabled=solved||!ready();
   if(solved)board.querySelectorAll('button').forEach(b=>b.disabled=true);
   restoreFocus(key);
 }

 function decorateTactile(){
   const r=current();const scene=board.firstElementChild;if(!scene)return;
   if(type==='queue'){
     markButtons(board,'queue');const tray=makeTray(scene,'queue-answer',tr('Seret pelanggan pilihan ke sini','Drag the chosen customer here'));
     const figures=document.createElement('div');figures.className='drag-result-figures';figures.innerHTML=clicks.map(n=>'<div class="drag-result-figure">'+shopper(n)+'<strong>'+esc(queueNames[n])+'</strong></div>').join('');tray.append(figures);
   }
   if(type==='bond'){
     const supply=insertSupply(scene,'fruit',['apple'],['🍎'],tr('Ambil epal dan seret ke bakul','Pick an apple and drag it into a basket'));dropTarget(supply,'fruit-return');
     for(const side of ['left','right']){const basket=board.querySelector('.basket.'+side);if(side==='left'&&r.fixed!==null)continue;dropTarget(basket,'basket',side);basket?.querySelectorAll('.basket-content .fruit').forEach(el=>dragSource(el,'basket-fruit',side));}
   }
   if(type==='choice'){
     markButtons(board,'choice');
     const picked=r.choices.find(o=>o.id===selected);const tray=makeTray(scene,'choice-answer',tr('Seret kad jawapan ke sini','Drag your answer card here'));
     if(picked){const figure=document.createElement('div');figure.className='drag-result-choice';figure.innerHTML=artFor(picked.art)+'<strong>'+esc(picked[locale])+'</strong>';tray.append(figure);}
   }
   if(type==='order'){
     markButtons(board,'token');board.querySelectorAll('.word-slot.empty').forEach((el,n)=>{if(n===0)dropTarget(el,'word-next');});
     markButtons(board,'undo-token','word-return');dropTarget(board.querySelector('.token-tray'),'word-bank');
   }
   if(type==='creative'){
     if(i===0){markButtons(board,'palette');dropTarget(board.querySelector('.greeting-card'),'card-colour');}
     if(i===1){markButtons(board,'sticker');board.querySelectorAll('[data-action="place"]').forEach(el=>{dropTarget(el,'card-spot',el.dataset.value);if(card.stickers[+el.dataset.value])dragSource(el,'placed-sticker',el.dataset.value);});}
     if(i===2){markButtons(board,'greeting');dropTarget(board.querySelector('.greeting-card'),'card-greeting');}
   }
 }
 function tactileDrop(kind,v,target,w){
   if(solved||finished)return;const r=current();let ok=true;
   if(kind==='queue'&&target==='queue-answer'){const n=+v,pos=clicks.indexOf(n),needed=r.mode==='pair'?2:1;if(pos!==-1)clicks.splice(pos,1);else if(needed===1)clicks=[n];else if(clicks.length<needed)clicks.push(n);else clicks=[clicks[0],n];}
   else if(kind==='fruit'&&target==='basket'){if(w==='left'&&r.fixed===null)left=Math.min(9,left+1);if(w==='right')right=Math.min(9,right+1);}
   else if(kind==='basket-fruit'&&target==='fruit-return'){if(v==='left'&&r.fixed===null)left=Math.max(0,left-1);if(v==='right')right=Math.max(0,right-1);}
   else if(kind==='basket-fruit'&&target==='basket'&&v!==w){if(v==='left'&&r.fixed===null&&left>0&&right<9){left--;right++;}if(v==='right'&&r.fixed===null&&right>0&&left<9){right--;left++;}}
   else if(kind==='choice'&&target==='choice-answer')selected=v;
   else if(kind==='token'&&target==='word-next'&&!chosen.includes(v)&&chosen.length<r.answer.length)chosen.push(v);
   else if(kind==='word-return'&&target==='word-bank')chosen=chosen.filter(id=>id!==v);
   else if(kind==='palette'&&target==='card-colour'){card.bg=v;card.paletteChosen=true;}
   else if(kind==='sticker'&&target==='card-spot'){stickerChoice=v;card.stickers[+w]=v;}
   else if(kind==='placed-sticker'&&target==='card-spot'&&v!==w){const old=card.stickers[+w];card.stickers[+w]=card.stickers[+v];card.stickers[+v]=old||null;}
   else if(kind==='greeting'&&target==='card-greeting')card.greeting=v;
   else ok=false;
   if(ok){paintBoard();if(feedback.classList.contains('retry'))showMessage('','');}
 }
 
 function queueBoard(){
   const oldScroll=board.querySelector('.queue-line')?.scrollLeft??0;
   const r=current(),fromRight=r.from==='right',needed=r.mode==='pair'?2:1;
   const front=tr('HADAPAN','FRONT');
   board.innerHTML='<div class="queue-scene"><div class="queue-banner"><span>🎪</span><strong>'+esc(tr('Kedai belon Jim','Jim’s balloon shop'))+'</strong><span>✧</span></div><div class="direction-marker '+(fromRight?'right':'left')+'"><span class="front-sign">'+esc(front)+'</span><span aria-hidden="true">'+(fromRight?'←':'→')+'</span><span>'+esc((fromRight?tr('Hadapan di kanan','Front is on the right'):tr('Hadapan di kiri','Front is on the left')))+'</span></div><div class="queue-line" role="group" aria-label="'+esc(tr('Barisan pelanggan','Customer queue'))+'" style="--queue-size:'+r.size+'">'+Array.from({length:r.size},(_,n)=>{
     const pos=clicks.indexOf(n), chosenHere=pos!==-1;
     return button('queue',n,shopper(n)+'<span>'+queueNames[n]+'</span>'+(chosenHere?'<i class="picked-badge" aria-hidden="true">'+(pos+1)+'</i>':''),'class="shopper '+(chosenHere?'chosen':'')+'" aria-pressed="'+chosenHere+'" aria-label="'+esc(tr('Pilih ','Select ')+queueNames[n])+'"');
   }).join('')+'</div><div class="queue-floor" aria-hidden="true"></div><p class="board-note">'+esc(tr('Pilih '+needed+' pelanggan. Perhatikan tanda hadapan. Leret barisan jika perlu.', 'Choose '+needed+' customer'+(needed===1?'':'s')+'. Look for the front marker. Scroll the line if needed.'))+'</p></div>';
   const queue=board.querySelector('.queue-line');if(queue){queue.scrollLeft=resetQueueScroll?(fromRight?queue.scrollWidth:0):oldScroll;resetQueueScroll=false;}
 }
 function basketControls(which,value,editable){
   const caption=which==='left'?tr('Bakul A','Basket A'):tr('Bakul B','Basket B');
   const count=Array.from({length:value},()=>fruit(which)).join('');
   return '<div class="basket '+which+'"><div class="basket-label"><span>'+esc(caption)+'</span><strong>'+value+'</strong></div><div class="basket-content" aria-label="'+esc(value+' '+tr('epal','apples'))+'">'+(count||'<span class="empty-basket">'+esc(tr('Kosong','Empty'))+'</span>')+'</div><div class="basket-trim"></div>'+(editable?'<div class="counter">'+button('count',which+'-', '−','class="count-button" aria-label="'+esc(tr('Kurangkan epal dari ','Remove apple from ')+caption)+'" '+(value===0?'disabled':''))+'<span class="count-value" aria-hidden="true">'+value+'</span>'+button('count',which+'+', '+','class="count-button" aria-label="'+esc(tr('Tambah epal ke ','Add apple to ')+caption)+'" '+(value===9?'disabled':''))+'</div>':'<p class="fixed-note">'+esc(tr('Jim sudah isi','Jim filled this'))+'</p>')+'</div>';
 }
 function bondBoard(){
   const r=current(),sum=left+right,count=Math.max(10,left+right);
   const picture=Array.from({length:count},(_,n)=>'<div class="frame-cell '+(n<r.target?'target':'')+'">'+(n<left?fruit('left'):n<sum?fruit('right'):'')+'</div>').join('');
   const previousNote=r.different&&previous?'<p class="previous-pair">'+esc(tr('Pasangan tadi: ','Previous pair: '))+previous[0]+' + '+previous[1]+' = '+r.target+'. '+esc(tr('Cari nombor berbeza.','Choose different parts.'))+'</p>':'';
   board.innerHTML='<div class="bond-scene"><div class="order-ticket"><div><span aria-hidden="true">✦</span><span>'+esc(tr('PESANAN PELANGGAN','CUSTOMER ORDER'))+'</span></div><strong>'+r.target+' '+esc(tr('epal','apples'))+'</strong><span class="ticket-tag">'+esc(tr('Bina pasangan','Build a pair'))+'</span></div>'+previousNote+
    '<div class="basket-grid">'+basketControls('left',left,r.fixed===null)+'<div class="math-sign" aria-hidden="true">+</div>'+basketControls('right',right,true)+'</div><div class="sum-display"><span>'+left+'</span><span>+</span><span>'+right+'</span><span>=</span><strong>'+sum+'</strong><small>'+esc(tr('Jumlah sekarang','Current total'))+'</small></div><div class="ten-frame" role="img" aria-label="'+esc(tr('Bingkai objek, '+left+' epal merah jambu, '+right+' epal hijau, pesanan '+r.target,'Object frame, '+left+' pink apples, '+right+' green apples, order '+r.target))+'">'+picture+'</div><p class="board-note">'+esc(tr('Seret epal ke dalam atau keluar bakul. Boleh juga guna + atau −. Bingkai bergaris ialah jumlah pesanan.','Drag apples into or out of baskets, or use + and −. Outlined cells show the requested total.'))+'</p></div>';
 }
 function artFor(art){
   if(!art)return '';
   if(art.startsWith('coin:')){const v=art.split(':')[1];return '<span class="money-card coin '+(['20','50'].includes(v)?'gold':'silver')+'" aria-hidden="true"><svg viewBox="0 0 96 96"><circle cx="48" cy="48" r="42" fill="currentColor"/><circle cx="48" cy="48" r="35" fill="none" stroke="#4d4650" stroke-width="2" stroke-dasharray="2 4"/><circle cx="48" cy="48" r="26" fill="#fff" opacity=".4"/><text x="48" y="49" text-anchor="middle" font-size="27" font-weight="900" fill="#263557">'+esc(v)+'</text><text x="48" y="65" text-anchor="middle" font-size="11" font-weight="800">SEN</text></svg></span>';}
   if(art.startsWith('note:')){const v=art.split(':')[1];return '<span class="money-card note" aria-hidden="true"><svg viewBox="0 0 150 88"><rect x="8" y="9" width="134" height="69" rx="12" fill="'+({'1':'#b9dbf6','5':'#a9e7bb','10':'#ffc7c1'}[v]||'#ddd')+'" stroke="#263557" stroke-width="3"/><circle cx="34" cy="44" r="14" fill="none" stroke="#263557" stroke-width="2"/><path d="M105 18v52M115 18v52" stroke="#263557" opacity=".35"/><text x="78" y="52" text-anchor="middle" font-size="24" font-weight="900" fill="#263557">RM'+esc(v)+'</text></svg></span>';}
   if(art.startsWith('balloon:')){let color=art.split(':')[1];return '<span class="choice-balloon" aria-hidden="true"><svg viewBox="0 0 90 112"><ellipse cx="45" cy="39" rx="30" ry="38" fill="'+({red:'#df444d',green:'#5BC18B',blue:'#5C96DB'}[color])+'" stroke="#263557" stroke-width="3"/><path d="M45 77l-7 9h14Z" fill="#263557"/><path d="M45 85q18 10 0 18" fill="none" stroke="#263557" stroke-width="2"/><path d="M25 21q-8 16-4 23" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/></svg></span>';}
   return '<span class="choice-art" aria-hidden="true">'+esc(art)+'</span>';
 }
 function choiceBoard(){
   const r=current(); const kind=r.art==='till'?tr('Kaunter wang mainan','Play-money counter'):r.art==='nature'?tr('Makmal alam','Nature lab'):r.art==='english'?tr('Pusat mencari objek','Object finder'):tr('Stesen huruf Jawi','Jawi letter station');
   board.innerHTML='<div class="choice-scene"><div class="scene-tag"><span aria-hidden="true">✧</span> '+esc(kind)+'</div><div class="choice-grid">'+r.choices.map(o=>button('choice',o.id,artFor(o.art)+'<strong dir="'+(r.direction==='rtl'?'rtl':'ltr')+'" '+(r.direction==='rtl'?'lang="ms-Arab"':'')+'>'+esc(o[locale])+'</strong>','class="choice-tile '+(r.direction==='rtl'?'jawi-tile':'')+' '+(selected===o.id?'chosen':'')+'" aria-pressed="'+(selected===o.id)+'"')).join('')+'</div><p class="board-note">'+esc(tr('Seret satu kad ke ruang jawapan, atau sentuh kad.','Drag one card into the answer tray, or tap a card.'))+'</p></div>';
 }
 function makeTokens(round){
   const arr=round.answer.concat(round.distractors).map((text,id)=>({text,id:String(id)}));
   // deterministic shuffle; no repeated attempts alter token order.
   let n=(i+4)*937+arr.length, list=[...arr];
   for(let j=list.length-1;j>0;j--){n=(n*48271)%2147483647;const k=n%(j+1);[list[j],list[k]]=[list[k],list[j]];}
   if(list.length>1&&list.slice(0,round.answer.length).every((obj,k)=>obj.text===round.answer[k]))list.push(list.shift());
   return list;
 }
 function orderBoard(){
  const r=current();
  board.innerHTML='<div class="order-scene"><div class="word-picture" aria-hidden="true">'+(r.art==='table'?'<svg viewBox="0 0 90 70"><path d="M10 22h70v12H10z" fill="#bc8058" stroke="#263557" stroke-width="3"/><path d="M16 34v29m58-29v29" stroke="#263557" stroke-width="6" stroke-linecap="round"/><rect x="25" y="8" width="16" height="13" rx="2" fill="#e4ace0" stroke="#263557" stroke-width="2"/></svg>':esc(r.art))+'</div><div class="workbench-label">'+esc(tr('Bina di sini','Build here'))+'</div><div class="word-slots" role="group" aria-label="'+esc(tr('Jawapan disusun','Your arranged answer'))+'">'+Array.from({length:r.answer.length},(_,n)=>{
    const item=tokenOrder.find(o=>o.id===chosen[n]);
    return item?button('undo-token',item.id,esc(item.text),'class="word-slot filled" aria-label="'+esc(tr('Keluarkan ','Remove ')+item.text)+'"'):'<span class="word-slot empty" aria-hidden="true">'+(n+1)+'</span>';
  }).join('')+'</div><div class="token-tray" role="group" aria-label="'+esc(tr('Pilihan blok','Available blocks'))+'">'+tokenOrder.map(o=>button('token',o.id,esc(o.text),'class="word-token" '+(chosen.includes(o.id)||chosen.length===r.answer.length?'disabled':'')+' aria-label="'+esc(tr('Tambah ','Add ')+o.text)+'"')).join('')+'</div><p class="board-note">'+esc(tr('Seret blok ke petak kosong; seret semula untuk keluarkan. Sentuhan juga boleh.','Drag blocks into the empty slot; drag them back to remove. Tapping also works.'))+'</p></div>';
 }
 function greetingCard(){
   const color=themes.find(x=>x[0]===card.bg)?.[1]??themes[0][1];
   const greeting=greetings.find(x=>x[0]===card.greeting)?.[1]||tr('Ucapan kamu di sini','Your greeting goes here');
   return '<div class="greeting-card" style="--card-color:'+color+'"><span class="greeting-top">✦ '+esc(tr('Untuk keluarga saya','For my family'))+' ✦</span><div class="sticker-grid">'+Array.from({length:6},(_,n)=>{
    const label=stamps.find(x=>x[0]===card.stickers[n]);
    return i===1&&!finished?button('place',n,label?label[1]:'＋','class="sticker-cell" aria-label="'+esc(tr('Ruang hiasan ','Decoration space ')+(n+1)+(label?' · '+label[2]:''))+'"'):'<span class="sticker-cell static" aria-hidden="true">'+(label?label[1]:'·')+'</span>';
   }).join('')+'</div><p>'+esc(greeting)+'</p><span class="greeting-bottom">✷ DUNIA JIM ✷</span></div>';
 }
 function creativeBoard(){
   let control='';
   if(i===0)control='<div class="palette"><p>'+esc(tr('Warna kad','Card colour'))+'</p><div>'+themes.map(([id,color],idx)=>button('palette',id,'<span style="--swatch:'+color+'"></span><span>'+esc([tr('Pudina','Mint'),tr('Pic','Peach'),tr('Biru','Blue'),tr('Ungu','Lavender')][idx])+'</span>','class="palette-button '+(card.paletteChosen&&card.bg===id?'chosen':'')+'" aria-pressed="'+(card.paletteChosen&&card.bg===id)+'"')).join('')+'</div></div>';
   if(i===1)control='<div class="palette"><p>'+esc(tr('Pilih pelekat, kemudian sentuh ruang pada kad. Sentuh pelekat sama untuk buang.','Choose a sticker, then tap a space on the card. Tap the same sticker to remove it.'))+'</p><div>'+stamps.map(([id,emoji,label])=>button('sticker',id,'<span class="sticker-swatch">'+emoji+'</span><span>'+esc(label)+'</span>','class="palette-button '+(stickerChoice===id?'chosen':'')+'" aria-pressed="'+(stickerChoice===id)+'"')).join('')+'</div></div>';
   if(i===2)control='<div class="greeting-options">'+greetings.map(([id,label])=>button('greeting',id,esc(label),'class="greeting-choice '+(card.greeting===id?'chosen':'')+'" aria-pressed="'+(card.greeting===id)+'"')).join('')+'</div>';
   board.innerHTML='<div class="art-studio">'+greetingCard()+'<div class="studio-tools">'+control+'</div></div>';
 }
 function showMessage(kind,text){
   feedback.className='feedback '+kind;
   feedback.textContent=text;
 }
 function hint(){
   if(solved)return;
   let text='';
   if(type==='queue'){const r=current();const side=r.from==='right'?tr('kanan','right'):tr('kiri','left');text=tr('Mulakan dari '+side+'. Kira pelanggan satu demi satu.', 'Start on the '+side+'. Count customers one at a time.');if(r.mode==='after')text+=' '+tr('Selepas bermaksud satu tempat lebih jauh.','After means one place farther away.');if(r.mode==='before')text+=' '+tr('Sebelum bermaksud satu tempat lebih dekat dengan hadapan.','Before means one place closer to the front.');if(r.mode==='pair')text+=' '+tr('Pilih seorang dahulu, kemudian seorang lagi.','Choose one customer, then the other.');}
   if(type==='bond'){const r=current();text=r.fixed===null?tr('Letakkan sekurang-kurangnya satu epal di setiap bakul. Kira jumlah kedua-duanya.','Put at least one apple in each basket. Count both baskets.'):tr('Kira epal yang sudah ada, kemudian tambah sehingga jumlah sama dengan pesanan.','Count the apples already there, then add until the total matches the order.');if(r.different)text+=' '+tr('Jangan ulang pasangan tadi walaupun ditukar susunannya.','Do not reuse the previous pair even in reverse.');}
   if(type==='choice'||type==='order')text=t(current().hint);
   if(type==='creative')text=[tr('Pilih mana-mana warna yang kamu suka.','Choose any colour you like.'),tr('Pilih pelekat dan letak pada dua ruang atau lebih.','Pick a sticker and place it in two or more spaces.'),tr('Pilih ucapan yang kamu mahu sampaikan kepada keluarga.','Choose the message you want to share with family.')][i];
   showMessage('hint',tr('Petunjuk: ','Hint: ')+text);
 }
 function evaluate(){
  if(solved||finished||!ready())return;
  let ok=false, explanation='';
  attempts++;
  if(type==='queue'){
   const r=current(), answer=queueAnswers(r);
   ok=clicks.length===answer.length&&clicks.every((n,j)=>n===answer[j]);
   const ranks=r.mode==='pair'?[r.rank,r.second]:[r.rank];
   explanation=answer.map((n,k)=>queueNames[n]+' '+tr('ialah pelanggan ','is the ')+ord(ranks[k])+tr('.',' customer.')).join(' ');
  }else if(type==='bond'){
   const r=current();
   ok=bondCorrect(r,left,right,previous);
   explanation=left+' + '+right+' = '+r.target+'. '+tr('Bagus! Dua bahagian membentuk satu jumlah.','Great! Two parts make one whole.');
  }else if(type==='choice'){ok=selected===current().answer;explanation=t(current().explain);}
  else if(type==='order'){ok=orderCorrect(current(),chosen.map(id=>tokenOrder.find(o=>o.id===id)?.text));explanation=t(current().done);}
  else if(type==='creative'){ok=ready();explanation=tr('Cantik! Pilihan kamu membuatkan kad ini unik.','Lovely! Your choice makes this card unique.');}
  if(!ok){
   const extra=type==='bond'&&current().different&&left+right===current().target?tr('Jumlah betul. Cari pasangan yang bukan pasangan sebelumnya.','The total is right. Find a pair different from the previous one.'):type==='bond'?tr('Jumlah sekarang '+(left+right)+'. Bandingkan dengan pesanan.','The current total is '+(left+right)+'. Compare it with the order.'):tr('Belum tepat. Cuba semak petunjuk dan ubah pilihan.','Not quite. Check the hint and try another choice.');
   showMessage('retry',extra);
   if(attempts>=2)hint();
   return;
  }
  if(type==='bond'&&current().fixed===null)previous=[left,right];
  solved=true;completed=i+1;
  renderProgress();paintBoard();showMessage('correct',tr('★ Misi selesai! ','★ Mission complete! ')+explanation);
  hintButton.hidden=true;checkButton.hidden=true;nextButton.hidden=false;nextButton.textContent=i===total-1?tr('Lihat pencapaian →','See achievement →'):tr('Misi seterusnya →','Next mission →');
  nextButton.focus({preventScroll:true});
 }
 function startRound(){
   solved=false;finished=false;clicks=[];selected='';chosen=[];attempts=0;resetQueueScroll=true;
   const r=current();
   if(type==='bond'){left=r.fixed??0;right=0;}
   if(type==='order')tokenOrder=makeTokens(r);
   hintButton.hidden=false;checkButton.hidden=false;nextButton.hidden=true;
   checkButton.textContent=type==='creative'?tr('Siap langkah ini →','Finish this step →'):tr('Semak →','Check →');
   renderProgress();renderPrompt();paintBoard();showMessage('','');
 }
 function endGame(){
   finished=true;renderProgress();roundLabel.textContent=tr('Semua misi selesai!','All missions complete!');
   prompt.innerHTML='<div class="question-glow"><span aria-hidden="true">★</span><div><p class="eyebrow">'+esc(tr('PENCAPAIAN','ACHIEVEMENT'))+'</p><h2 id="question-title" tabindex="-1">'+esc(type==='creative'?tr('Kad kamu sudah siap!','Your card is ready!'):tr('Hebat, semua misi selesai!','Amazing, all missions complete!'))+'</h2></div></div>';
   board.innerHTML='<div class="result-panel">'+(type==='creative'?greetingCard():'<div class="result-stars" aria-hidden="true">★ ★ ★</div><p class="result-score">'+total+'/'+total+' '+esc(tr('misi','missions'))+'</p>')+'<p>'+esc(type==='creative'?tr('Tunjukkan kad kepada keluarga. Kamu boleh cetak secara tempatan jika mahu.','Show your card to your family. Print locally if you wish.'):tr('Kamu berjaya melalui semua cabaran. Main semula untuk berlatih lagi.','You made it through every challenge. Replay for more practice.'))+'</p><div class="result-buttons">'+button('restart','',esc(tr('Main semula','Play again')),'class="dj-btn primary"')+(type==='creative'?button('print','',esc(tr('Cetak kad','Print card')),'class="dj-btn hint-button"'):'')+'<a class="dj-btn hint-button" href="'+pathTo(locale)+'">'+esc(tr('Misi lain','Other missions'))+'</a></div></div>';
   hintButton.hidden=true;checkButton.hidden=true;nextButton.hidden=true;showMessage('','');prompt.querySelector('h2')?.focus({preventScroll:true});
 }
 function restart(){i=0;completed=0;previous=null;card={bg:'mint',stickers:[],greeting:'',paletteChosen:false};stickerChoice='star';startRound();prompt.querySelector('h2')?.focus({preventScroll:true});}
 installTactile(board,tactileDrop);
 board.addEventListener('click',e=>{
   const el=e.target.closest('button[data-action]');if(!el||el.disabled)return;
   const action=el.dataset.action,val=el.dataset.value;
   if(action==='restart'){restart();return;}if(action==='print'){window.print();return;}
   if(solved||finished)return;
   if(action==='queue'){const n=Number(val),p=clicks.indexOf(n),needed=current().mode==='pair'?2:1;if(p!==-1)clicks.splice(p,1);else if(needed===1)clicks=[n];else if(clicks.length<needed)clicks.push(n);else clicks=[clicks[0],n];}
   if(action==='count'){const which=val.startsWith('left')?'left':'right',delta=val.endsWith('+')?1:-1;if(which==='left'&&current().fixed===null)left=Math.max(0,Math.min(9,left+delta));if(which==='right')right=Math.max(0,Math.min(9,right+delta));}
   if(action==='choice')selected=val;
   if(action==='token'&&!chosen.includes(val)&&chosen.length<current().answer.length)chosen.push(val);
   if(action==='undo-token')chosen=chosen.filter(id=>id!==val);
   if(action==='palette'){card.bg=val;card.paletteChosen=true;}
   if(action==='sticker')stickerChoice=val;
   if(action==='place'){const n=Number(val);card.stickers[n]=card.stickers[n]===stickerChoice?null:stickerChoice;}
   if(action==='greeting')card.greeting=val;
   paintBoard({action,value:val});
   if(feedback.classList.contains('retry'))showMessage('','');
 });
 hintButton.addEventListener('click',hint);checkButton.addEventListener('click',evaluate);
 nextButton.addEventListener('click',()=>{if(i===total-1){endGame();return;}i++;startRound();prompt.querySelector('h2')?.focus({preventScroll:true});});
 startRound();
}
