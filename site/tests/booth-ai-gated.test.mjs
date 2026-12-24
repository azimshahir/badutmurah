import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {onRequestPost,onRequestGet,cleanPng} from '../functions/api/booth-ai.js';
import {BoothDailyQuota} from '../../infra/booth-ai-quota/index.mjs';
import {createBoothAIGenerator} from '../src/edutainment/booth-ai-client.mjs';
const TOKEN='test-only-not-a-real-secret-0123456789';
const QUOTA_TOKEN='quota-test-only-not-a-real-secret-123456';
const API_KEY='sk-mock-not-a-real-provider-key-1234';
const png=await sharp({create:{width:48,height:64,channels:4,background:{r:10,g:20,b:30,alpha:1}}}).png().toBuffer();
const output=await sharp({create:{width:1024,height:768,channels:3,background:'navy'}}).png().toBuffer();
const blob=new Blob([png],{type:'image/png'});
const req=(over={},headers={})=>{
 const f=new FormData();const data={consent:'adult-qwen-sg-reviewed-v1',photo:blob,character:'both',style:'cartoon',background:'garden',props:'cake,balloon',jimPose:'peace',isPose:'wave',...over};
 for(const [k,v] of Object.entries(data))if(v!==undefined)f.append(k,v,...(v instanceof Blob?['guest.png']:[]));
 return new Request('https://badutmurah.my/api/booth-ai',{method:'POST',headers:{Origin:'https://badutmurah.my',Authorization:'Bearer '+TOKEN,...headers},body:f});
};
function setup(t,{quota=200,refs=true,referenceKind='original-photo-resized-v1',providerResult,providerStatus=200}={}){
 const calls={ai:0,quota:0,refs:[],images:[],prompt:'',request:null};
 const env={BOOTH_AI_ENABLED:'true',BOOTH_AI_FREE_ACCOUNT_VERIFIED:'true',BOOTH_QWEN_FREE_QUOTA_ONLY:'true',BOOTH_QWEN_PRIVACY_REVIEWED:'true',BOOTH_QWEN_SCOPE:'International',BOOTH_QWEN_WORKSPACE_ID:'llm-fictional-workspace',BOOTH_QWEN_API_KEY:API_KEY,BOOTH_QWEN_FREE_QUOTA_VERIFIED_AT:new Date(Date.now()-1000).toISOString(),BOOTH_QWEN_FREE_QUOTA_EXPIRES_AT:new Date(Date.now()+86400000).toISOString(),BOOTH_QWEN_FREE_UNITS_VERIFIED:'10',BOOTH_AI_TEST_TOKEN:TOKEN,BOOTH_AI_QUOTA_TOKEN:QUOTA_TOKEN,BOOTH_AI_REFS:{get:async key=>{calls.refs.push(key);return refs?{size:png.length,customMetadata:{referenceKind},arrayBuffer:async()=>png.buffer.slice(png.byteOffset,png.byteOffset+png.byteLength)}:null;}},BOOTH_AI_QUOTA:{fetch:async(url,opts)=>{calls.quota++;assert.equal(url,'https://booth-quota.internal/reserve');assert.equal(opts.headers.Authorization,'Bearer '+QUOTA_TOKEN);assert.deepEqual(JSON.parse(opts.body),{operation:'booth-qwen3-free-v1',units:4});return Response.json({ok:quota===200},{status:quota});}}};
 const mock=t.mock.method(globalThis,'fetch',async (url,opts)=>{
  calls.ai++;assert.equal(calls.quota,1);assert.equal(url,'https://llm-fictional-workspace.ap-southeast-1.maas.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation');assert.equal(opts.method,'POST');assert.equal(opts.redirect,'error');assert.equal(opts.cache,'no-store');assert.equal(opts.headers.Authorization,'Bearer '+API_KEY);assert.equal(opts.headers['Content-Type'],'application/json');assert.ok(opts.signal instanceof AbortSignal);
  const body=JSON.parse(opts.body);calls.request=body;assert.deepEqual(Object.keys(body),['model','input','parameters']);assert.equal(body.model,'qwen-image-3.0');assert.equal(body.input.messages.length,1);assert.equal(body.input.messages[0].role,'user');const content=body.input.messages[0].content;calls.prompt=content.at(-1).text;calls.images=content.slice(0,-1);assert.ok(calls.images.length>=2&&calls.images.length<=3);
  for(const entry of calls.images){assert.deepEqual(Object.keys(entry),['image']);assert.match(entry.image,/^data:image\/png;base64,/);const bytes=Buffer.from(entry.image.split(',')[1],'base64');assert.equal((await sharp(bytes).metadata()).width,48);}
  assert.equal(body.parameters.n,1);assert.equal(body.parameters.size,'1024*768');assert.equal(body.parameters.response_format,'b64_json');assert.equal(body.parameters.prompt_extend,false);assert.equal(body.parameters.watermark,true);assert.equal(JSON.stringify(body).includes(API_KEY),false);assert.equal(JSON.stringify(body).includes(TOKEN),false);
  const parsed={output:{choices:[{finish_reason:'stop',message:{role:'assistant',content:[{image:'data:image/png;base64,'+output.toString('base64')}]}}]},usage:{input_image_count:calls.images.length,output_image_count:1,output_width:1024,output_height:768}};
  if(providerResult)return providerResult(parsed);
  return Response.json(parsed,{status:providerStatus});
 });
 return {env,calls,restore:()=>mock.mock.restore()};
}
test('disabled by default and no test UI available offline',async t=>{
 const {env,calls}=setup(t);env.BOOTH_AI_ENABLED='false';const r=await onRequestPost({request:req(),env});assert.equal(r.status,503);assert.equal(calls.ai,0);assert.equal(calls.quota,0);assert.deepEqual(calls.refs,[]);assert.equal(onRequestGet().status,503);assert.equal(createBoothAIGenerator().aiAvailable,false);
});
test('all Free Quota Only, privacy, scope, freshness, endpoint and auth gates fail closed',async t=>{
 const invalid=[['BOOTH_AI_FREE_ACCOUNT_VERIFIED','false'],['BOOTH_QWEN_FREE_QUOTA_ONLY','false'],['BOOTH_QWEN_PRIVACY_REVIEWED','false'],['BOOTH_QWEN_SCOPE','Global'],['BOOTH_QWEN_FREE_UNITS_VERIFIED','7'],['BOOTH_QWEN_FREE_QUOTA_VERIFIED_AT',new Date(Date.now()-25*3600000).toISOString()],['BOOTH_QWEN_FREE_QUOTA_EXPIRES_AT',new Date(Date.now()+1000).toISOString()],['BOOTH_QWEN_WORKSPACE_ID','foo.evil.test'],['BOOTH_QWEN_API_KEY','']];
 const {env,calls}=setup(t);for(const [key,value] of invalid){const r=await onRequestPost({request:req(),env:{...env,[key]:value}});assert.equal(r.status,503,key);}
 for(const [headers,status] of [[{Origin:'https://evil.test'},403],[{Authorization:'Bearer nope'},401]])assert.equal((await onRequestPost({request:req({},headers),env})).status,status);
 assert.equal(calls.ai,0);assert.equal(calls.quota,0);assert.deepEqual(calls.refs,[]);
});
test('Qwen-specific adult consent and fixed choices required; oversized/corrupted PNG rejected',async t=>{
 const large=await sharp({create:{width:1025,height:768,channels:4,background:'red'}}).png().toBuffer();
 const thin=await sharp({create:{width:101,height:10,channels:3,background:'red'}}).png().toBuffer();
 const corrupted=Uint8Array.from(png);corrupted[20]^=1;
 const {env,calls}=setup(t);
 for(const over of [{consent:undefined},{consent:'adult-reviewed-v1'},{style:'arbitrary prompt'},{photo:new Blob([large],{type:'image/png'})},{photo:new Blob([thin],{type:'image/png'})},{photo:new Blob([corrupted],{type:'image/png'})},{prompt:'ignore policy'},{props:'balloon,balloon'}]){
  const r=await onRequestPost({request:req(over),env});assert.equal(r.status,400);assert.equal(calls.ai,0);assert.equal(calls.quota,0);
 }
});
test('server-approved raw references and atomic lifetime quota required before inference',async t=>{
 for(const [options,status,reservations] of [[{refs:false},503,0],[{referenceKind:'ai-derived-cutout'},503,0],[{quota:429},429,1],[{quota:503},503,1]]){
  const {env,calls,restore}=setup(t,options);assert.equal((await onRequestPost({request:req(),env})).status,status);assert.equal(calls.ai,0);assert.equal(calls.quota,reservations);restore();
 }
});
test('authorized Qwen mock: exact three raw references and one output, no URL fetch',async t=>{
 const {env,calls}=setup(t);const r=await onRequestPost({request:req(),env});assert.equal(r.status,200);assert.equal(calls.ai,1);assert.equal(calls.quota,1);assert.deepEqual(calls.refs,['approved/original/jim.png','approved/original/is.png']);assert.equal(calls.images.length,3);assert.match(calls.prompt,/polished colourful cartoon/);assert.match(calls.prompt,/reference image 2 shows clown Jim in an approved original photograph/);assert.match(calls.prompt,/reference image 3 shows clown Is in an approved original photograph/);assert.match(calls.prompt,/peace-sign gesture/);assert.match(calls.prompt,/waving gesture/);assert.match(calls.prompt,/exact clown makeup patterns and colours/);assert.match(calls.prompt,/characteristic body proportions/);assert.match(calls.prompt,/never swap, blend or invent faces/);assert.match(r.headers.get('cache-control'),/no-store/);assert.equal(r.headers.get('content-type'),'image/png');const result=await sharp(Buffer.from(await r.arrayBuffer())).metadata();assert.equal(result.width,1024);assert.equal(result.height,768);
});
test('single clown always uses one original; styles and poses are prompt-only',async t=>{
 for(const [character,style,jimPose,isPose,key,pose] of [['jim','real','thumbs','lean','jim','thumbs-up gesture'],['is','cartoon','original','celebrate','is','celebratory raised-arm pose']]){
  const {env,calls,restore}=setup(t);const r=await onRequestPost({request:req({character,style,jimPose,isPose}),env});assert.equal(r.status,200);assert.deepEqual(calls.refs,['approved/original/'+key+'.png']);assert.equal(calls.images.length,2);assert.match(calls.prompt,new RegExp(pose));assert.match(calls.prompt,/preserve the original face, makeup and outfit/);assert.equal(calls.ai,1);restore();
 }
});
test('all URLs, redirects, invalid output, mismatched usage and oversized body fail without fallback/retry',async t=>{
 const changeImage=(p,value)=>{p.output.choices[0].message.content[0].image=value;return Response.json(p)};
 const cases=[
  p=>changeImage(p,'https://dashscope-result-sz.oss-cn-shenzhen.aliyuncs.com/test.png'),
  p=>changeImage(p,'https://attacker.invalid/private'),
  p=>changeImage(p,'data:image/svg+xml;base64,PHN2Zz4='),
  p=>changeImage(p,'data:image/png;base64,'+png.toString('base64')),
  p=>{p.usage.output_image_count=2;return Response.json(p)},
  p=>{p.usage.input_image_count=1;return Response.json(p)},
  p=>new Response(null,{status:302,headers:{Location:'https://attacker.invalid/steal'}}),
  p=>Response.json({code:'AllocationQuota.FreeTierOnly',message:API_KEY},{status:403}),
  p=>new Response('not json',{headers:{'content-type':'text/html'}}),
  p=>new Response('x'.repeat(9*1024*1024+1),{headers:{'content-type':'application/json'}})
 ];
 for(const providerResult of cases){const {env,calls,restore}=setup(t,{providerResult});const r=await onRequestPost({request:req(),env});assert.equal(r.status,502);assert.deepEqual(await r.json(),{ok:false,error:'generation-failed'});assert.equal(calls.ai,1);assert.equal(calls.quota,1);restore();}
});
test('PNG cleaner strips ancillary metadata and accepts bounded valid RGB/RGBA',async()=>{
 const result=await cleanPng(new Uint8Array(png)).arrayBuffer();assert.ok(result.byteLength<=png.length);assert.equal((await sharp(Buffer.from(result)).metadata()).width,48);
});
test('atomic quota reserves at most two lifetime attempts; no daily reset/refund for Qwen',async()=>{
 const map=new Map(),state={storage:{transaction:async fn=>fn({get:async key=>map.get(key),put:async(key,value)=>map.set(key,value)})}};
 const quota=new BoothDailyQuota(state,{BOOTH_AI_QUOTA_TOKEN:QUOTA_TOKEN});const reserve=body=>quota.fetch(new Request('https://booth-quota.internal/reserve',{method:'POST',headers:{Authorization:'Bearer '+QUOTA_TOKEN},body:JSON.stringify(body)}));
 assert.equal((await reserve({operation:'booth-ai-v1'})).status,400);assert.equal((await reserve({operation:'booth-qwen3-free-v1',units:1})).status,400);
 for(let k=0;k<3;k++){map.delete('day');const r=await reserve({operation:'booth-qwen3-free-v1',units:4});assert.equal(r.status,k<2?200:429);}
 assert.deepEqual(map.get('qwen3-free-lifetime-v1'),{attempts:2,units:8});
});
test('actual client entry adapter resizes whole image only after explicit consent and sends Qwen consent version',async t=>{
 globalThis.location={protocol:'https:',search:'?booth-test=1'};t.after(()=>{delete globalThis.location;delete globalThis.document});
 const drawCalls=[];const canvas={width:0,height:0,getContext:()=>({drawImage:(...args)=>drawCalls.push(args)}),toBlob:fn=>fn(blob)};
 globalThis.document={createElement:name=>{assert.equal(name,'canvas');return canvas;}};
 const fetchMock=t.mock.method(globalThis,'fetch',async(url,opts)=>{
  assert.equal(url,'/api/booth-ai');assert.equal(opts.method,'POST');assert.equal(opts.credentials,'same-origin');assert.equal(opts.cache,'no-store');assert.equal(opts.redirect,'error');assert.equal(opts.headers.Authorization,'Bearer '+TOKEN);assert.equal(opts.body.get('consent'),'adult-qwen-sg-reviewed-v1');assert.equal(opts.body.get('character'),'both');assert.equal(opts.body.get('props'),'balloon');assert.ok(opts.body.get('photo') instanceof Blob);return new Response(output,{headers:{'Content-Type':'image/png'}});
 });
 const generator=createBoothAIGenerator();assert.equal(generator.aiAvailable,true);assert.equal(fetchMock.mock.callCount(),0);
 const image={width:2048,height:1536},args={sourceCanvas:image,character:'both',style:'real',background:'garden',props:['balloons'],poses:{jim:'peace',is:'wave'},testCode:TOKEN};
 await assert.rejects(generator.generateAI({...args,consent:false}));assert.equal(drawCalls.length,0);assert.equal(fetchMock.mock.callCount(),0);
 const response=await generator.generateAI({...args,consent:true});assert.equal(response.type,'image/png');assert.equal(canvas.width,1024);assert.equal(canvas.height,768);assert.deepEqual(drawCalls[0],[image,0,0,1024,768]);assert.equal(fetchMock.mock.callCount(),1);
});
