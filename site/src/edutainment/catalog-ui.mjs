const root=document.querySelector('.mission-catalog');
if(root){
 const buttons=[...root.querySelectorAll('[data-stage]')], panels=[...root.querySelectorAll('[data-panel]')];
 const activate=id=>{
   buttons.forEach(button=>{const active=button.dataset.stage===id;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
   panels.forEach(panel=>{panel.hidden=panel.dataset.panel!==id;});
 };
 buttons.forEach(button=>button.addEventListener('click',()=>activate(button.dataset.stage)));
 root.querySelectorAll('[data-filter]').forEach(select=>select.addEventListener('change',()=>{
   const panel=panels.find(p=>p.dataset.panel===select.dataset.filter);
   panel?.querySelectorAll('[data-subject]').forEach(card=>{card.hidden=select.value!=='all'&&card.dataset.subject!==select.value;});
 }));
 activate('year-1');
}
