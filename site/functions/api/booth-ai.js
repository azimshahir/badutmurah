// Controlled-test-only generative Booth scaffold. No deployment/bindings are configured.
// Provider: https://www.alibabacloud.com/help/en/model-studio/qwen-image-generation-and-editing-api-reference
// The user's photo and approved reference images are sent only after explicit consent,
// authenticated adult test approval, and an atomic quota reservation.
const MODEL='qwen-image-3.0';
const OUTPUT_WIDTH=1024,OUTPUT_HEIGHT=768;
const QWEN_CONSENT='adult-qwen-sg-reviewed-v1';
const MAX_BODY=5*1024*1024,MAX_PNG=4*1024*1024,MAX_INPUT_SIDE=1024,MAX_OUTPUT=6*1024*1024,MAX_JSON=9*1024*1024;
const CHARS=new Set(['jim','is','both']),STYLES=new Set(['real','cartoon']);
const POSE_TEXT={original:'a relaxed natural pose resembling the reference',peace:'a friendly peace-sign gesture',wave:'a friendly waving gesture',thumbs:'a friendly thumbs-up gesture',celebrate:'a cheerful celebratory raised-arm pose',lean:'a gentle side-lean with a friendly smile'};
const POSES=new Set(Object.keys(POSE_TEXT));
const ORIGINAL_REF_KIND='original-photo-resized-v1';
const SCENES={birthday:'an indoor festive birthday party room with warm friendly lighting',playground:'a sunny outdoor playground with safe playful equipment',carnival:'a cheerful colourful carnival midway in soft daylight',garden:'a bright garden party with flowers and green trees'};
const PROPS={crown:'a party crown',glasses:'fun party sunglasses',balloon:'colourful decorative balloons',cake:'a birthday cake',star:'star decorations',confetti:'festive confetti'};
const RESP_HEADERS={'Cache-Control':'no-store, private','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const bad=(error,status=400)=>Response.json({ok:false,error},{status,headers:RESP_HEADERS});
function configured(env){
 const now=Date.now(),verified=Date.parse(env.BOOTH_QWEN_FREE_QUOTA_VERIFIED_AT||''),expires=Date.parse(env.BOOTH_QWEN_FREE_QUOTA_EXPIRES_AT||''),units=env.BOOTH_QWEN_FREE_UNITS_VERIFIED;
 return env.BOOTH_AI_ENABLED==='true'&&env.BOOTH_AI_FREE_ACCOUNT_VERIFIED==='true'&&env.BOOTH_QWEN_FREE_QUOTA_ONLY==='true'&&env.BOOTH_QWEN_PRIVACY_REVIEWED==='true'&&env.BOOTH_QWEN_SCOPE==='International'&&
  Number.isFinite(verified)&&verified<=now&&now-verified<=24*3600*1000&&Number.isFinite(expires)&&expires>now+15*60*1000&&/^(8|9|10)$/.test(units||'')&&
  typeof env.BOOTH_QWEN_WORKSPACE_ID==='string'&&/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(env.BOOTH_QWEN_WORKSPACE_ID)&&
  typeof env.BOOTH_QWEN_API_KEY==='string'&&/^sk-[A-Za-z0-9_-]{16,128}$/.test(env.BOOTH_QWEN_API_KEY)&&
  typeof env.BOOTH_AI_TEST_TOKEN==='string'&&env.BOOTH_AI_TEST_TOKEN.length>=32&&typeof env.BOOTH_AI_QUOTA_TOKEN==='string'&&env.BOOTH_AI_QUOTA_TOKEN.length>=32&&env.BOOTH_AI_REFS?.get&&env.BOOTH_AI_QUOTA?.fetch;
}
async function tokenMatch(got,expected){
 if(!got||got.length>512)return false;
 const toHash=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
 const [a,b]=await Promise.all([toHash(got),toHash(expected)]);
 let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0;
}
async function boundedBody(request,max=MAX_BODY){
 const hinted=Number(request.headers.get('content-length'));if(hinted>max||!request.body)throw Error('body');
 const reader=request.body.getReader();const parts=[];let total=0;
 try{for(;;){const {done,value}=await reader.read();if(done)break;total+=value.byteLength;if(total>max){await reader.cancel();throw Error('body');}parts.push(value);}}
 finally{reader.releaseLock();}
 const data=new Uint8Array(total);let pos=0;for(const part of parts){data.set(part,pos);pos+=part.byteLength;}return data;
}
const PNG_SIG=[137,80,78,71,13,10,26,10];
const CRC_TABLE=Uint32Array.from({length:256},(_,i)=>{let n=i;for(let k=0;k<8;k++)n=(n>>>1)^(-(n&1)&0xedb88320);return n>>>0;});
function crc32(bytes,start,end){let n=0xffffffff;for(let i=start;i<end;i++)n=(n>>>8)^CRC_TABLE[(n^bytes[i])&255];return (n^0xffffffff)>>>0;}
// Validate browser-reencoded PNG dimensions and CRCs. Keep only critical chunks;
// never forward client EXIF/text/IPTC/ICC or trailing data to the provider.
export function cleanPng(bytes,{maxBytes=MAX_PNG,maxSide=MAX_INPUT_SIDE,expectedWidth,expectedHeight}={}){
 if(!(bytes instanceof Uint8Array)||bytes.length<45||bytes.length>maxBytes||!PNG_SIG.every((x,i)=>bytes[i]===x))throw Error('png');
 const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);let pos=8,header=false,end=false,data=false,width=0,height=0;const chunks=[bytes.slice(0,8)];
 while(pos+12<=bytes.length){
  const len=view.getUint32(pos),next=pos+12+len;if(next>bytes.length||next<pos)throw Error('png');
  const type=String.fromCharCode(...bytes.subarray(pos+4,pos+8));if(!/^[A-Za-z]{4}$/.test(type)||crc32(bytes,pos+4,pos+8+len)!==view.getUint32(pos+8+len))throw Error('png');
  if(type==='IHDR'){if(header||pos!==8||len!==13)throw Error('png');header=true;width=view.getUint32(pos+8);height=view.getUint32(pos+12);
    if(width<1||height<1||width>maxSide||height>maxSide||Math.max(width,height)>10*Math.min(width,height)||(expectedWidth!==undefined&&width!==expectedWidth)||(expectedHeight!==undefined&&height!==expectedHeight)||bytes[pos+16]!==8||![2,6].includes(bytes[pos+17])||bytes[pos+18]!==0||bytes[pos+19]!==0||bytes[pos+20]>1)throw Error('png');chunks.push(bytes.slice(pos,next));}
  else if(type==='IDAT'){if(!header||end||len===0)throw Error('png');data=true;chunks.push(bytes.slice(pos,next));}
  else if(type==='IEND'){if(len!==0||!data||next!==bytes.length)throw Error('png');end=true;chunks.push(bytes.slice(pos,next));}
  else if(type[0]===type[0].toUpperCase())throw Error('png'); // unknown critical chunk not accepted
  if(end)break;pos=next;
 }
 if(!header||!data||!end)throw Error('png');
 const out=new Uint8Array(chunks.reduce((n,c)=>n+c.byteLength,0));let off=0;for(const c of chunks){out.set(c,off);off+=c.length;}
 return new Blob([out],{type:'image/png'});
}
function fixedChoice(form,key,map,optional=false){const value=form.get(key);if(optional&&value===null)return '';if(typeof value!=='string'||!(map instanceof Set?map.has(value):Object.hasOwn(map,value)))throw Error('choice');return value;}
function cleanProps(value){if(typeof value!=='string'||value.length>120)throw Error('props');const parts=value?value.split(','):[];if(parts.length>6||new Set(parts).size!==parts.length||parts.some(p=>!Object.hasOwn(PROPS,p)))throw Error('props');return parts;}
// Inline Base64 is the only permitted result transport. All returned URLs are rejected
// rather than followed, so no arbitrary URL fetch, redirect, public file or bearer leak.
function decodeGenerated(value){
 const prefix='data:image/png;base64,';
 if(typeof value!=='string'||!value.startsWith(prefix)||value.length>Math.ceil(MAX_OUTPUT*4/3)+prefix.length+10)throw Error('output');
 const b64=value.slice(prefix.length);if(!b64||b64.length%4!==0||!(/^[A-Za-z0-9+/]*={0,2}$/.test(b64)))throw Error('output');
 const raw=atob(b64),bytes=Uint8Array.from(raw,c=>c.charCodeAt(0));
 return cleanPng(bytes,{maxBytes:MAX_OUTPUT,maxSide:2048,expectedWidth:OUTPUT_WIDTH,expectedHeight:OUTPUT_HEIGHT});
}
async function dataURL(blob){
 const bytes=new Uint8Array(await blob.arrayBuffer());let raw='';
 for(let pos=0;pos<bytes.length;pos+=8192)raw+=String.fromCharCode(...bytes.subarray(pos,pos+8192));
 return 'data:image/png;base64,'+btoa(raw);
}
async function qwenImage(env,photo,refs,prompt){
 if(!configured(env)||refs.length<1||refs.length>2)throw Error('config');
 const endpoint='https://'+env.BOOTH_QWEN_WORKSPACE_ID+'.ap-southeast-1.maas.aliyuncs.com/api/v1/services/aigc/multimodal-generation/generation';
 const images=await Promise.all([photo,...refs].map(dataURL));
 const body={model:MODEL,input:{messages:[{role:'user',content:[...images.map(image=>({image})),{text:prompt}]}]},parameters:{response_format:'b64_json',n:1,size:OUTPUT_WIDTH+'*'+OUTPUT_HEIGHT,prompt_extend:false,watermark:true,negative_prompt:'changed faces, altered clown makeup, costume swaps, invented costumes, collages, duplicate people, extra people, distorted anatomy, sexualized or unsafe content'}};
 const result=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json',Authorization:'Bearer '+env.BOOTH_QWEN_API_KEY},body:JSON.stringify(body),redirect:'error',cache:'no-store',signal:AbortSignal.timeout(180000)});
 if(!result.ok||!/^application\/json(?:\s*;|$)/i.test(result.headers.get('Content-Type')||''))throw Error('provider');
 // Read bounded bytes, never log or relay provider body, errors, request IDs or API keys.
 const parsed=JSON.parse(new TextDecoder().decode(await boundedBody(result,MAX_JSON)));
 const choices=parsed?.output?.choices,usage=parsed?.usage;
 if(parsed?.code||!Array.isArray(choices)||choices.length!==1||choices[0]?.finish_reason!=='stop'||choices[0]?.message?.role!=='assistant'||!Array.isArray(choices[0]?.message?.content)||choices[0].message.content.length!==1||usage?.input_image_count!==images.length||usage?.output_image_count!==1||usage?.output_width!==OUTPUT_WIDTH||usage?.output_height!==OUTPUT_HEIGHT)throw Error('response');
 return decodeGenerated(choices[0].message.content[0]?.image);
}
export function onRequestGet(){return bad('unavailable',503);}
export function onRequestOptions(){return bad('method',405);}
export async function onRequestPost({request,env}){
 // Do not parse a photo or call any binding while disabled, unauthenticated, or cross-origin.
 if(!configured(env))return bad('unavailable',503);
 const origin=request.headers.get('Origin');if(!origin||origin!==new URL(request.url).origin)return bad('origin',403);
 const auth=request.headers.get('Authorization')||'';if(!auth.startsWith('Bearer ')||!(await tokenMatch(auth.slice(7),env.BOOTH_AI_TEST_TOKEN)))return bad('unauthorized',401);
 const ct=request.headers.get('Content-Type')||'';if(!/^multipart\/form-data;\s*boundary=/i.test(ct))return bad('invalid',400);
 let form,photo,character,style,background,props,poses;
 try{
  const bytes=await boundedBody(request);form=await new Response(bytes,{headers:{'Content-Type':ct}}).formData();
  const allowed=new Set(['consent','photo','character','style','background','props','jimPose','isPose']);const keys=[...form.keys()];
  if(keys.length!==new Set(keys).size||keys.some(k=>!allowed.has(k))||form.get('consent')!==QWEN_CONSENT)return bad('consent-required',400);
  character=fixedChoice(form,'character',CHARS);style=fixedChoice(form,'style',STYLES);background=fixedChoice(form,'background',SCENES);
  poses={jim:fixedChoice(form,'jimPose',POSES),is:fixedChoice(form,'isPose',POSES)};props=cleanProps(form.get('props'));
  const file=form.get('photo');if(!(file instanceof Blob)||file.type!=='image/png'||file.size>MAX_PNG)throw Error('photo');photo=cleanPng(new Uint8Array(await file.arrayBuffer()));
 }catch{return bad('invalid',400);}
 const names=character==='both'?['jim','is']:[character];
 const refs=[];
 try{for(const name of names){const key='approved/original/'+name+'.png';const obj=await env.BOOTH_AI_REFS.get(key);if(!obj||obj.size>MAX_PNG||obj.customMetadata?.referenceKind!==ORIGINAL_REF_KIND)return bad('unavailable',503);refs.push(cleanPng(new Uint8Array(await obj.arrayBuffer())));}}
 catch{return bad('unavailable',503);}
 // Quota service is required and must atomically reserve a whole generation; never trust a browser counter.
 // Reserve before provider call; no refund for failed inference. No image/token sent to quota service.
 try{
  const quota=await env.BOOTH_AI_QUOTA.fetch('https://booth-quota.internal/reserve',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.BOOTH_AI_QUOTA_TOKEN},body:JSON.stringify({operation:'booth-qwen3-free-v1',units:4})});
  if(quota.status===429)return bad('quota',429);
  if(!quota.ok)return bad('unavailable',503);
  if((await quota.json()).ok!==true)return bad('unavailable',503);
 }catch{return bad('unavailable',503);}
 const look=style==='cartoon'?'a polished colourful cartoon illustration':'a coherent photorealistic-looking edited party image';
 const people=names.map((name,i)=>'reference image '+(i+2)+' shows clown '+(name==='jim'?'Jim':'Is')+' in an approved original photograph. Give '+(name==='jim'?'Jim':'Is')+' '+POSE_TEXT[poses[name]]).join('; ');
 const extra=props.length?'Include '+props.map(x=>PROPS[x]).join(', ')+'.':'';
 const prompt='Create '+look+' as one naturally composed scene. Reference image 1 shows the consenting adult guest; '+people+'. Place the guest and only the selected clown or clowns together in '+SCENES[background]+'. Identity fidelity is the highest priority: the original photographs are the authoritative reference for each person, not inspiration for a redesign. Preserve each recognisable face and facial geometry, exact clown makeup patterns and colours (including nose and glasses), hairstyle and wig colours, costume design, fabric colours, panels, collar, buttons, accessories and characteristic body proportions. Keep Jim and Is distinct: never swap, blend or invent faces, makeup or costumes. Do not replace costume pieces or invent a new clown. The requested pose and location may change; preserve the original face, makeup and outfit even if a gesture has to be simplified. Preserve the guest’s identity and age. '+(style==='cartoon'?'Translate the same identifiable faces, exact makeup and costume colour layout into a cartoon without redesigning them. ':'Use realistic skin, makeup and fabric detail; do not beautify or alter facial features. ')+extra+' Decorations must not cover faces, obscure the original makeup, or replace costume/accessories. Frame everyone naturally with common perspective, lighting, floor contact and shadows. Show the body where visible or plausible; missing body portions may be approximated, not presented as an authentic original photograph. No rectangular photo insert, collage borders, duplicates, extra people, or unrelated brand. Keep the provider’s AI watermark. Family-friendly party setting.';
 try{
  const png=await qwenImage(env,photo,refs,prompt);
  return new Response(png,{status:200,headers:{...RESP_HEADERS,'Content-Type':'image/png','Content-Disposition':'inline'}});
 }catch{return bad('generation-failed',502);}
}
