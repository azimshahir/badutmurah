// Local-device progress only. No accounts, identifying information or network writes.
export const PROGRESS_KEY='badutmurah.edutainment.completed.v1';
export const STAGE_KEY='badutmurah.edutainment.stage.v1';
function read(store){try{const d=JSON.parse(store.getItem(PROGRESS_KEY)||'{}');return d&&typeof d==='object'&&!Array.isArray(d)?d:{};}catch{return {};}}
export function completedCount(store,id){const n=read(store)[id];return typeof n==='number'&&Number.isFinite(n)&&n>0?n:0;}
export function recordCompletion(store,id,count,total){if(typeof id!=='string'||!Number.isInteger(count)||!Number.isInteger(total)||total<1||count!==total)return false;try{const all=read(store);if((all[id]||0)>=total)return true;all[id]=total;store.setItem(PROGRESS_KEY,JSON.stringify(all));return true;}catch{return false;}}
export function rememberStage(store,id){try{store.setItem(STAGE_KEY,id);}catch{}}
export function lastStage(store){try{return store.getItem(STAGE_KEY)||'year-1';}catch{return 'year-1';}}
export function trackGameCompletion(root,activity,content){
 let store;try{store=window.localStorage;}catch{return;}
 const progress=root.querySelector('#game-progress'),total=content.rounds.length;if(!progress||!total)return;
 rememberStage(store,activity.stageId);
 const check=()=>{if(progress.value===total&&progress.max===total){recordCompletion(store,activity.id,total,total);watcher.disconnect();}};
 const watcher=new MutationObserver(check);watcher.observe(progress,{attributes:true,attributeFilter:['value','max']});check();
 const clean=new MutationObserver(()=>{if(!root.isConnected){watcher.disconnect();clean.disconnect();}});clean.observe(document.body,{childList:true,subtree:true});
}
