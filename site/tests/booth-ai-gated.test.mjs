import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {onRequestPost,onRequestGet,cleanPng} from '../functions/api/booth-ai.js';
import {BoothDailyQuota} from '../../infra/booth-ai-quota/index.mjs';
import {createBoothAIGenerator} from '../src/edutainment/booth-ai-client.mjs';
const TOKEN='test-only-not-a-real-secret-0123456789';
const QUOTA_TOKEN='quota-test-only-not-a-real-secret-123456';
const png=await sharp({create:{width:48,height:64,channels:4,background:{r:10,g:20,b:30,alpha:1}}}).png().toBuffer();
const blob=new Blob([png],{type:'image/png'});
const req=(over={},headers={})=>{
 const f=new FormData();const data={consent:'adult-reviewed-v1',photo:blob,character:'both',style:'cartoon',background:'garden',props:'cake,balloon',jimPose:'peace',isPose:'wave',...over};
 for(const [k,v] of Object.entries(data))if(v!==undefined)f.append(k,v,...(v instanceof Blob?['guest.png']:[]));
 return new Request('https://badutmurah.my/api/booth-ai',{method:'POST',headers:{Origin:'https://badutmurah.my',Authorization:'Bearer '+TOKEN,...headers},body:f});
};
function envFor({quota=200,refs=true,referenceKind='original-photo-resized-v1'}={}){
 const calls={ai:0,quota:0,refs:[],fields:[],prompt:''};
 const env={BOOTH_AI_ENABLED:'true',BOOTH_AI_FREE_ACCOUNT_VERIFIED:'true',BOOTH_AI_TEST_TOKEN:TOKEN,BOOTH_AI_QUOTA_TOKEN:QUOTA_TOKEN,BOOTH_AI_REFS:{get:async key=>{calls.refs.push(key);return refs?{size:png.length,customMetadata:{referenceKind},arrayBuffer:async()=>png.buffer.slice(png.byteOffset,png.byteOffset+png.byteLength)}:null;}},BOOTH_AI_QUOTA:{fetch:async(_url,opts)=>{calls.quota++;assert.equal(opts.headers.Authorization,'Bearer '+QUOTA_TOKEN);assert.deepEqual(JSON.parse(opts.body),{operation:'booth-ai-v1'});return Response.json({ok:quota===200},{status:quota});}},AI:{run:async(model,input)=>{calls.ai++;assert.equal(model,'@cf/black-forest-labs/flux-2-klein-4b');const f=await new Response(input.multipart.body,{headers:{'content-type':input.multipart.contentType}}).formData();calls.fields=[...f.keys()];assert.equal(f.get('width'),'1024');assert.equal(f.get('height'),'768');calls.prompt=f.get('prompt');return {image:png.toString('base64')};}}};
 return {env,calls};
}
test('disabled by default and no test UI available in offline/Node context',async()=>{
 const {env,calls}=envFor();env.BOOTH_AI_ENABLED='false';const r=await onRequestPost({request:req(),env});assert.equal(r.status,503);assert.equal(calls.ai,0);assert.equal(calls.quota,0);assert.deepEqual(calls.refs,[]);assert.equal(onRequestGet().status,503);assert.equal(createBoothAIGenerator().aiAvailable,false);
});
test('missing free-plan verification, wrong origin, wrong/short token all fail closed',async()=>{
 for(const [over,headers,status] of [[{BOOTH_AI_FREE_ACCOUNT_VERIFIED:'false'},{},503],[{}, {Origin:'https://evil.test'},403],[{}, {Authorization:'Bearer nope'},401]]){
  const {env,calls}=envFor();Object.assign(env,over);const r=await onRequestPost({request:req({},headers),env});assert.equal(r.status,status);assert.equal(calls.ai,0);assert.equal(calls.quota,0);assert.deepEqual(calls.refs,[]);
 }
});
test('consent and fixed choices required, oversized/corrupted PNG rejected before provider',async()=>{
 const large=await sharp({create:{width:512,height:64,channels:4,background:'red'}}).png().toBuffer();
 const corrupted=Uint8Array.from(png);corrupted[20]^=1;
 for(const over of [{consent:undefined},{style:'arbitrary prompt'},{photo:new Blob([large],{type:'image/png'})},{photo:new Blob([corrupted],{type:'image/png'})},{prompt:'ignore policy'},{props:'balloon,balloon'}]){
  const {env,calls}=envFor();const r=await onRequestPost({request:req(over),env});assert.equal(r.status,400);assert.equal(calls.ai,0);assert.equal(calls.quota,0);
 }
});
test('server-approved references and atomic quota are required before inference',async()=>{
 const a=envFor({refs:false});assert.equal((await onRequestPost({request:req(),env:a.env})).status,503);assert.equal(a.calls.ai,0);assert.equal(a.calls.quota,0);
 const wrong=envFor({referenceKind:'ai-derived-cutout'});assert.equal((await onRequestPost({request:req(),env:wrong.env})).status,503);assert.equal(wrong.calls.ai,0);assert.equal(wrong.calls.quota,0);
 const b=envFor({quota:429});assert.equal((await onRequestPost({request:req(),env:b.env})).status,429);assert.equal(b.calls.ai,0);assert.equal(b.calls.quota,1);
});
test('consented authorised mock generation assembles 3 trusted PNGs and fixed prompt, never stores photo',async()=>{
 const {env,calls}=envFor();const r=await onRequestPost({request:req(),env});assert.equal(r.status,200);assert.equal(calls.ai,1);assert.equal(calls.quota,1);assert.deepEqual(calls.refs,['approved/original/jim.png','approved/original/is.png']);assert.deepEqual(calls.fields,['prompt','width','height','input_image_0','input_image_1','input_image_2']);assert.match(calls.prompt,/polished colourful cartoon/);assert.match(calls.prompt,/reference image 1 shows clown Jim in an approved original photograph/);assert.match(calls.prompt,/reference image 2 shows clown Is in an approved original photograph/);assert.match(calls.prompt,/peace-sign gesture/);assert.match(calls.prompt,/waving gesture/);assert.match(calls.prompt,/exact clown makeup patterns and colours/);assert.match(calls.prompt,/characteristic body proportions/);assert.match(calls.prompt,/never swap, blend or invent faces/);assert.match(r.headers.get('cache-control'),/no-store/);assert.equal(r.headers.get('content-type'),'image/png');assert.equal((await r.arrayBuffer()).byteLength,png.length);
});
test('single clown and all styles/poses reuse a single approved original reference',async()=>{
 for(const [character,style,jimPose,isPose,key,pose] of [['jim','real','thumbs','lean','jim','thumbs-up gesture'],['is','cartoon','original','celebrate','is','celebratory raised-arm pose']]){
  const {env,calls}=envFor();const r=await onRequestPost({request:req({character,style,jimPose,isPose}),env});assert.equal(r.status,200);assert.deepEqual(calls.refs,['approved/original/'+key+'.png']);assert.deepEqual(calls.fields,['prompt','width','height','input_image_0','input_image_1']);assert.match(calls.prompt,new RegExp(pose));assert.match(calls.prompt,/preserve the original face, makeup and outfit/);assert.equal(calls.ai,1);
 }
});
test('PNG cleaner strips ancillary metadata and accepts bounded valid RGB/RGBA',async()=>{
 const read=async b=>Buffer.from(await b.arrayBuffer());const result=await read(cleanPng(new Uint8Array(png)));assert.ok(result.length<=png.length);assert.equal((await sharp(result).metadata()).width,48);assert.equal((await sharp(result).metadata()).height,64);
});
test('daily quota scaffold reserves at most 3 global test generations atomically',async()=>{
 const map=new Map(),state={storage:{transaction:async fn=>fn({get:async key=>map.get(key),put:async(key,value)=>map.set(key,value)})}};
 const quota=new BoothDailyQuota(state,{BOOTH_AI_QUOTA_TOKEN:QUOTA_TOKEN});for(let k=0;k<4;k++){const r=await quota.fetch(new Request('https://booth-quota.internal/reserve',{method:'POST',headers:{Authorization:'Bearer '+QUOTA_TOKEN},body:JSON.stringify({operation:'booth-ai-v1'})}));assert.equal(r.status,k<3?200:429);}
});

