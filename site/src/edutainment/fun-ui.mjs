import {mountSound} from './sound.mjs';
import {mountTwist} from './fun-twist.mjs';
import {mountBooth} from './fun-booth.mjs';
import {mountFunStage} from './fun-stage.mjs';
import {createBoothAIGenerator} from './booth-ai-client.mjs';
import {boothAssets} from './booth-assets.mjs';
const page=document.querySelector('[data-fun]');
if(page){const id=page.dataset.fun,locale=page.dataset.locale==='ms'?'ms':'en',root=page.querySelector('#fun-workspace');const sound=document.querySelector('.game-sound');if(sound)mountSound(sound,locale);if(id==='twist')mountTwist(root,locale);else if(id==='booth')mountBooth(root,locale,boothAssets,createBoothAIGenerator());else mountFunStage(root,id,locale);}
