import {completedCount,lastStage,rememberStage} from './progress.mjs';
import {mountSound} from './sound.mjs';
const root=document.querySelector('.mission-catalog');
if(root){
 const locale=document.querySelector('.edu-hub')?.dataset.locale==='ms'?'ms':'en';
 const sound=document.querySelector('.game-sound');if(sound)mountSound(sound,locale);
 let store;try{store=window.localStorage;}catch{}
 const buttons=[...root.querySelectorAll('[data-stage]')], panels=[...root.querySelectorAll('[data-panel]')];
 const paint=()=>root.querySelectorAll('[data-progress-id]').forEach(card=>{
  const total=Number(card.dataset.progressTotal),done=total>0&&store&&completedCount(store,card.dataset.progressId)>=total;
  card.classList.toggle('is-complete',!!done);const chip=card.querySelector('.completion-chip');if(chip)chip.hidden=!done;
 });
 const activate=id=>{
   if(!panels.some(p=>p.dataset.panel===id))id='year-1';
   buttons.forEach(button=>{const active=button.dataset.stage===id;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
   panels.forEach(panel=>{panel.hidden=panel.dataset.panel!==id;});if(store)rememberStage(store,id);
 };
 buttons.forEach(button=>button.addEventListener('click',()=>activate(button.dataset.stage)));
 root.querySelectorAll('[data-filter]').forEach(select=>select.addEventListener('change',()=>{
   const panel=panels.find(p=>p.dataset.panel===select.dataset.filter);
   panel?.querySelectorAll('[data-subject]').forEach(card=>{card.hidden=select.value!=='all'&&card.dataset.subject!==select.value;});
 }));
 paint();activate(store?lastStage(store):'year-1');
 const onShow=()=>{if(root.isConnected)paint();else window.removeEventListener('pageshow',onShow);};window.addEventListener('pageshow',onShow);
}
