import {mountSound} from './sound.mjs';
import {mountBooth} from './fun-booth.mjs';
import {mountFunStage} from './fun-stage.mjs';
import {createBoothAIGenerator} from './booth-ai-client.mjs';
import {boothAssets} from './booth-assets.mjs';
const page=document.querySelector('[data-fun]');
if(page){const id=page.dataset.fun,locale=page.dataset.locale==='ms'?'ms':'en',root=page.querySelector('#fun-workspace');const sound=document.querySelector('.game-sound');if(sound)mountSound(sound,locale);if(id==='twist')import('./twist3d/main.mjs').then(({mountTwist3D})=>{if(root.isConnected)mountTwist3D(root,locale);});else if(id==='juggle')import('./juggle3d/main.mjs').then(({mountJuggle3D})=>{if(root.isConnected)mountJuggle3D(root,locale);});else if(id==='magik')import('./magik3d/main.mjs').then(({mountMagik3D})=>{if(root.isConnected)mountMagik3D(root,locale);});else if(id==='booth')mountBooth(root,locale,boothAssets,createBoothAIGenerator());else mountFunStage(root,id,locale);}
