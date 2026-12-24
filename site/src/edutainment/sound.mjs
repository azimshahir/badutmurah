// Original short, light pentatonic marimba-like loop. No autoplay, audio assets,
// tracking or external requests. AudioContext starts only on a user gesture.
const melody=[72,76,79,76,74,77,81,77,72,76,79,84,81,79,76,74, 67,72,76,72,69,74,77,74,67,72,76,79,77,76,74,72];
// Five tempo variants of the existing loop, not new compositions.
export const TEMPO_RATES=[.82,.92,1,1.10,1.20];
const MUSIC_KEY='badutmurah.edutainment.music.v1';
export function mountSound(root,locale){
 const toggle=root.querySelector('#game-sound-toggle'),volume=root.querySelector('#game-volume'),label=root.querySelector('#game-sound-state'),track=root.querySelector('#game-track'),prev=root.querySelector('#game-track-prev'),next=root.querySelector('#game-track-next'),volLabel=root.querySelector('#music-volume-value');if(!toggle||!volume)return;
 const tr=(a,b)=>locale==='ms'?a:b;let saved={};try{saved=JSON.parse(localStorage.getItem(MUSIC_KEY)||'{}')||{};}catch{}
 let trackIndex=Number.isInteger(saved.track)?Math.min(4,Math.max(0,saved.track)):2,desired=saved.desired!==false;
 let ctx=null,gain=null,timer=null,playing=false,starting=false,generation=0,disposed=false,step=Number.isInteger(saved.step)?Math.max(0,saved.step):0,nextTime=0,trackStart=0,voices=new Set();
 const persist=()=>{try{localStorage.setItem(MUSIC_KEY,JSON.stringify({desired,track:trackIndex,volume:Number(volume.value),step:step%melody.length}));}catch{}};
 volume.value=Number.isFinite(saved.volume)?Math.max(0,Math.min(100,saved.volume)):80;
 const setUI=()=>{toggle.setAttribute('aria-pressed',String(playing));toggle.setAttribute('aria-label',playing?tr('Jeda muzik','Pause music'):tr('Mainkan muzik','Play music'));toggle.textContent=playing?'Ⅱ':'▶';label.textContent=playing?tr('Muzik dimainkan','Music playing'):desired?tr('Sentuh untuk mula','Tap to play'):tr('Muzik dijeda','Music paused');root.dataset.sound=playing?'on':'off';root.dataset.volume=volume.value;root.dataset.track=String(trackIndex);if(track)track.value=String(trackIndex);if(volLabel)volLabel.textContent=volume.value+'%';};
 // Same recorded note sequence and voicing, only tempo changed. No new music is composed.
 const note=(m,t,amp=0.075)=>{if(!ctx||!gain)return;const osc=ctx.createOscillator(),env=ctx.createGain();osc.type='sine';osc.frequency.value=440*2**((m-69)/12);env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(amp,t+.018);env.gain.exponentialRampToValueAtTime(.0001,t+.32);osc.connect(env);env.connect(gain);osc.start(t);osc.stop(t+.34);voices.add(osc);osc.onended=()=>{voices.delete(osc);osc.disconnect();env.disconnect();};};
 const clearVoices=()=>{for(const v of voices){try{v.stop();}catch{}}voices.clear();};
 const choose=(index)=>{trackIndex=(index+TEMPO_RATES.length)%TEMPO_RATES.length;step=0;if(ctx&&playing){clearVoices();nextTime=ctx.currentTime+.05;trackStart=ctx.currentTime;}persist();setUI();};
 const schedule=()=>{if(!playing||!ctx||ctx.state!=='running')return;if(ctx.currentTime-trackStart>=120)choose(trackIndex+1);while(nextTime<ctx.currentTime+.25){note(melody[step%melody.length],nextTime);if(step%4===0)note(melody[Math.floor(step/4)*4%melody.length]-12,nextTime,.035);step++;nextTime+=.28/TEMPO_RATES[trackIndex];}};
 const stop=(manual=false)=>{generation++;starting=false;playing=false;clearInterval(timer);timer=null;if(manual)desired=false;if(gain&&ctx)gain.gain.setValueAtTime(0,ctx.currentTime);clearVoices();if(ctx?.state==='running')ctx.suspend().catch(()=>{});persist();setUI();};
 const start=async()=>{if(playing||disposed||!desired)return;const request=++generation;starting=true;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio){starting=false;label.textContent=tr('Audio tidak tersedia','Audio unavailable');return;}if(!ctx){ctx=new Audio();gain=ctx.createGain();gain.connect(ctx.destination);}await ctx.resume();if(request!==generation||disposed||!desired)return;starting=false;playing=true;gain.gain.value=Number(volume.value)/100*.45;trackStart=ctx.currentTime;nextTime=ctx.currentTime+.05;schedule();clearInterval(timer);timer=setInterval(schedule,80);persist();setUI();}catch{starting=false;setUI();}};
 toggle.addEventListener('click',()=>{if(playing){stop(true);}else{desired=true;persist();start();}});
 prev?.addEventListener('click',()=>choose(trackIndex-1));next?.addEventListener('click',()=>choose(trackIndex+1));track?.addEventListener('change',()=>choose(Number(track.value)));
 volume.addEventListener('input',()=>{root.dataset.volume=volume.value;if(gain&&ctx)gain.gain.setValueAtTime(playing?Number(volume.value)/100*.45:0,ctx.currentTime);persist();setUI();});
 const firstGesture=e=>{if(!desired||playing||e.target.closest?.('#game-sound-toggle'))return;start();};
 document.addEventListener('pointerdown',firstGesture,true);document.addEventListener('keydown',firstGesture,true);
 const cleanup=()=>{if(disposed)return;disposed=true;stop();ctx?.close().catch(()=>{});ctx=null;document.removeEventListener('pointerdown',firstGesture,true);document.removeEventListener('keydown',firstGesture,true);window.removeEventListener('pagehide',cleanup);observer.disconnect();};
 const observer=new MutationObserver(()=>{if(!toggle.isConnected)cleanup();});observer.observe(document.body,{childList:true,subtree:true});
 window.addEventListener('pagehide',cleanup,{once:true});setUI();if(desired)start();
}
