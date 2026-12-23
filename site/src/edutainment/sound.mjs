// Original short, light pentatonic marimba-like loop. No autoplay, audio assets,
// tracking or external requests. AudioContext starts only on a user gesture.
const melody=[72,76,79,76,74,77,81,77,72,76,79,84,81,79,76,74, 67,72,76,72,69,74,77,74,67,72,76,79,77,76,74,72];
export function mountSound(root,locale){
 const toggle=root.querySelector('#game-sound-toggle'),volume=root.querySelector('#game-volume'),label=root.querySelector('#game-sound-state');if(!toggle||!volume)return;
 const tr=(a,b)=>locale==='ms'?a:b;
 let ctx=null,gain=null,timer=null,playing=false,starting=false,generation=0,disposed=false,step=0,nextTime=0,voices=new Set();
 const setUI=()=>{toggle.setAttribute('aria-pressed',String(playing));toggle.textContent=playing?'♪ '+tr('Bunyi hidup','Sound on'):'♫ '+tr('Bunyi mati','Sound off');label.textContent=playing?tr('Muzik dimainkan','Music playing'):tr('Muzik senyap','Music silent');root.dataset.sound=playing?'on':'off';};
 const note=(m,t,amp=0.075)=>{if(!ctx||!gain)return;const osc=ctx.createOscillator(),env=ctx.createGain();osc.type='sine';osc.frequency.value=440*2**((m-69)/12);env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(amp,t+.018);env.gain.exponentialRampToValueAtTime(.0001,t+.32);osc.connect(env);env.connect(gain);osc.start(t);osc.stop(t+.34);voices.add(osc);osc.onended=()=>{voices.delete(osc);osc.disconnect();env.disconnect();};};
 const schedule=()=>{if(!playing||!ctx)return;while(nextTime<ctx.currentTime+.25){note(melody[step%melody.length],nextTime);if(step%4===0)note(melody[Math.floor(step/4)*4%melody.length]-12,nextTime,.035);step++;nextTime+=.28;}};
 const stop=()=>{generation++;starting=false;playing=false;clearInterval(timer);timer=null;if(gain&&ctx)gain.gain.setValueAtTime(0,ctx.currentTime);for(const v of voices){try{v.stop();}catch{}}voices.clear();if(ctx?.state==='running')ctx.suspend().catch(()=>{});setUI();};
 const start=async()=>{if(starting||playing||disposed)return;starting=true;const request=++generation;try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio){starting=false;label.textContent=tr('Audio tidak tersedia','Audio unavailable');return;}if(!ctx){ctx=new Audio();gain=ctx.createGain();gain.connect(ctx.destination);}await ctx.resume();if(request!==generation||disposed)return;starting=false;playing=true;gain.gain.value=Number(volume.value)/100*.45;step=0;nextTime=ctx.currentTime+.05;schedule();timer=setInterval(schedule,80);setUI();}catch{stop();label.textContent=tr('Audio tidak tersedia','Audio unavailable');}};
 toggle.addEventListener('click',()=>playing||starting?stop():start());
 volume.addEventListener('input',()=>{root.dataset.volume=volume.value;if(gain&&ctx)gain.gain.setValueAtTime(playing?Number(volume.value)/100*.45:0,ctx.currentTime);});
 root.dataset.volume=volume.value;setUI();
 const cleanup=()=>{if(disposed)return;disposed=true;stop();ctx?.close().catch(()=>{});ctx=null;window.removeEventListener('pagehide',cleanup);observer.disconnect();};
 const observer=new MutationObserver(()=>{if(!toggle.isConnected)cleanup();});observer.observe(document.body,{childList:true,subtree:true});
 window.addEventListener('pagehide',cleanup,{once:true});
}
