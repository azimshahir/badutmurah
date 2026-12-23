// Pointer-based dragging works for mouse, pen and touch. Existing native buttons
// remain the equivalent tap/keyboard controls; no required gesture.
export function installTactile(board,onDrop,onClock){
 let drag=null, suppress=false, pending=null, tapTarget=null;
 const unpick=()=>{pending?.source?.classList.remove('tap-armed');pending=null;};
 const clear=()=>{if(!drag)return;drag.ghost?.remove();drag.target?.classList.remove('drag-over');drag.source?.classList.remove('drag-origin');document.body.classList.remove('drag-active');drag=null;};
 const hit=(x,y)=>document.elementFromPoint(x,y)?.closest('[data-drop]');
 function start(e){const src=e.target.closest('[data-drag],[data-clock-hand]');
   if(pending&&!board.contains(pending.source))unpick();
   if(!src&&pending&&!e.target.closest('button')){const target=e.target.closest('[data-drop]');if(target&&board.contains(target)){tapTarget={id:e.pointerId,x:e.clientX,y:e.clientY,target};return;}}
   if(!src||!board.contains(src)||src.disabled||src.closest('[disabled]')||!e.isPrimary||e.button>0)return;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,source:src,kind:src.dataset.drag||'',value:src.dataset.dragValue||'',hand:src.dataset.clockHand,ghost:null,target:null,started:false};
   if(drag.hand)src.setPointerCapture?.(e.pointerId);
 }
 function move(e){if(!drag||e.pointerId!==drag.id)return;
  if(drag.hand){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<3&&!drag.started)return;drag.started=true;e.preventDefault();onClock?.(drag.hand,e.clientX,e.clientY,false);return;}
  if(!drag.started&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
  if(!drag.started){unpick();drag.started=true;document.body.classList.add('drag-active');drag.source.classList.add('drag-origin');
   const ghost=document.createElement('div');ghost.className='drag-ghost';ghost.setAttribute('aria-hidden','true');ghost.innerHTML=drag.source instanceof SVGElement?drag.source.outerHTML:drag.source.innerHTML;const rect=drag.source.getBoundingClientRect();ghost.style.width=Math.min(130,Math.max(45,rect.width))+'px';ghost.style.maxHeight='120px';document.body.append(ghost);drag.ghost=ghost;
  }
  e.preventDefault();drag.ghost.style.transform='translate3d('+e.clientX+'px,'+e.clientY+'px,0) translate(-50%,-55%) rotate(-3deg)';
  if(e.clientY<60)window.scrollBy(0,-16);else if(e.clientY>window.innerHeight-60)window.scrollBy(0,16);
  const target=hit(e.clientX,e.clientY);
  if(target!==drag.target){drag.target?.classList.remove('drag-over');target?.classList.add('drag-over');drag.target=target;}
 }
 function end(e){
  if(tapTarget&&tapTarget.id===e.pointerId){const p=tapTarget;tapTarget=null;if(pending&&Math.hypot(e.clientX-p.x,e.clientY-p.y)<8){const pick=pending;unpick();e.preventDefault();suppress=true;onDrop?.(pick.kind,pick.value,p.target.dataset.drop,p.target.dataset.dropValue||'',e.clientX,e.clientY);setTimeout(()=>{suppress=false;},150);}return;}
  if(!drag||drag.id!==e.pointerId)return;const d=drag;
  if(!d.started&&!d.hand&&!d.source.closest('button')){
    if(pending?.source===d.source)unpick();else {unpick();pending={source:d.source,kind:d.kind,value:d.value};d.source.classList.add('tap-armed');}
    suppress=true;e.preventDefault();setTimeout(()=>{suppress=false;},150);clear();return;
  }
  if(d.started){suppress=true;e.preventDefault();if(d.hand)onClock?.(d.hand,e.clientX,e.clientY,true);else{const target=hit(e.clientX,e.clientY);if(target&&board.contains(target))onDrop?.(d.kind,d.value,target.dataset.drop,target.dataset.dropValue||'',e.clientX,e.clientY);}
    setTimeout(()=>{suppress=false;},350);}
  clear();
 }
 board.addEventListener('pointerdown',start);
 document.addEventListener('pointermove',move,{passive:false});document.addEventListener('pointerup',end,{passive:false});const cancel=()=>{tapTarget=null;clear();};document.addEventListener('pointercancel',cancel);
 board.addEventListener('click',e=>{
  if(suppress){e.preventDefault();e.stopImmediatePropagation();return;}
  if(pending&&!board.contains(pending.source))unpick();
 },{capture:true});
 // listeners are scoped to board lifetime (including offline route changes).
 const observer=new MutationObserver(()=>{if(!board.isConnected){unpick();clear();document.removeEventListener('pointermove',move);document.removeEventListener('pointerup',end);document.removeEventListener('pointercancel',cancel);observer.disconnect();}});
 observer.observe(document.body,{childList:true,subtree:true});
}
export function dragSource(el,kind,value){if(!el)return;el.dataset.drag=kind;el.dataset.dragValue=String(value);}
export function dropTarget(el,kind,value=''){if(!el)return;el.dataset.drop=kind;el.dataset.dropValue=String(value);}
export function makeTray(parent,kind,caption,contents='',value=''){
 const div=document.createElement('div');div.className='tactile-tray';div.dataset.drop=kind;div.dataset.dropValue=value;
 const title=document.createElement('strong');title.textContent=caption;div.append(title);
 if(contents){const items=document.createElement('div');items.className='tactile-tray-items';items.textContent=contents;div.append(items);}
 parent.append(div);return div;
}
export function insertSupply(parent,kind,values,labels,caption){
 const div=document.createElement('div');div.className='tactile-supply';
 const title=document.createElement('small');title.textContent=caption;div.append(title);
 for(let i=0;i<values.length;i++){const span=document.createElement('span');span.className='drag-piece';span.setAttribute('aria-hidden','true');span.textContent=labels[i];dragSource(span,kind,values[i]);div.append(span);}
 parent.prepend(div);return div;
}
export function markButtons(board,action,kind=action){board.querySelectorAll('button[data-action="'+action+'"]:not([disabled])').forEach(el=>dragSource(el,kind,el.dataset.value));}
