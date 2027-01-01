// Booth AI: owner test or explicitly enabled, time-limited adult-only public beta.
// Provider: https://developers.openai.com/api/reference/resources/images/methods/edit
// The user's photo and approved reference images are sent only after explicit consent,
// authenticated adult test approval, and an atomic quota reservation.
const MODEL='gpt-image-2.6-sunburst';
const OUTPUT_WIDTH=1024,OUTPUT_HEIGHT=768;
const OPENAI_CONSENT='adult-openai-reviewed-v1';
const PUBLIC_CONSENT='adult-openai-public-v1';
const PUBLIC_END=Date.parse('2027-01-21T00:00:00+08:00');
const PUBLIC_ORIGIN='https://badutmurah.my';
const publicMode=(env,request)=>env.BOOTH_AI_PUBLIC==='true'&&Date.now()<PUBLIC_END&&new URL(request.url).origin===PUBLIC_ORIGIN;
const MAX_BODY=5*1024*1024,MAX_PNG=4*1024*1024,MAX_INPUT_SIDE=1024,MAX_OUTPUT=6*1024*1024,MAX_JSON=9*1024*1024;
const CHARS=new Set(['jim','is','both']),STYLES=new Set(['real','cartoon']);
const POSE_TEXT={original:'a relaxed natural pose resembling the reference',peace:'a friendly peace-sign gesture',wave:'a friendly waving gesture',thumbs:'a friendly thumbs-up gesture',celebrate:'a cheerful celebratory raised-arm pose',lean:'a gentle side-lean with a friendly smile'};
const POSES=new Set(Object.keys(POSE_TEXT));
const ORIGINAL_REF_KIND='original-photo-resized-v1';
const pinnedHash=(env,name)=>env[name==='jim'?'BOOTH_AI_REF_JIM_SHA256':'BOOTH_AI_REF_IS_SHA256'];
const validPin=v=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
async function refDigest(bytes){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');}
const SCENES={birthday:'an indoor festive birthday party room with warm friendly lighting',playground:'a sunny outdoor playground with safe playful equipment',carnival:'a cheerful colourful carnival midway in soft daylight',garden:'a bright garden party with flowers and green trees'};
const PROPS={crown:'a party crown',glasses:'fun party sunglasses',balloon:'colourful decorative balloons',cake:'a birthday cake',star:'star decorations',confetti:'festive confetti'};
const RESP_HEADERS={'Cache-Control':'no-store, private','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const bad=(error,status=400)=>Response.json({ok:false,error},{status,headers:RESP_HEADERS});
function configured(env){
 return env.BOOTH_AI_ENABLED==='true'&&env.BOOTH_OPENAI_CREDIT_VERIFIED==='true'&&env.BOOTH_OPENAI_TEST_APPROVED==='true'&&env.BOOTH_OPENAI_PRIVACY_REVIEWED==='true'&&
  typeof env.OPENAI_API_KEY==='string'&&/^sk-[A-Za-z0-9_-]{16,512}$/.test(env.OPENAI_API_KEY)&&
  (env.BOOTH_AI_PUBLIC==='true'?(validPin(pinnedHash(env,'jim'))&&validPin(pinnedHash(env,'is'))):(typeof env.BOOTH_AI_TEST_TOKEN==='string'&&env.BOOTH_AI_TEST_TOKEN.length>=32))&&typeof env.BOOTH_AI_QUOTA_TOKEN==='string'&&env.BOOTH_AI_QUOTA_TOKEN.length>=32&&env.BOOTH_AI_REFS?.get&&env.BOOTH_AI_QUOTA?.fetch;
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
 if(typeof value!=='string'||value.length>Math.ceil(MAX_OUTPUT*4/3)+10)throw Error('output');
 const b64=value;if(!b64||b64.length%4!==0||!(/^[A-Za-z0-9+/]*={0,2}$/.test(b64)))throw Error('output');
 const bytes=typeof Uint8Array.fromBase64==='function'?Uint8Array.fromBase64(b64):(()=>{const raw=atob(b64),out=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)out[i]=raw.charCodeAt(i);return out;})();
 return cleanPng(bytes,{maxBytes:MAX_OUTPUT,maxSide:2048,expectedWidth:OUTPUT_WIDTH,expectedHeight:OUTPUT_HEIGHT});
}
async function dataURL(blob){
 const bytes=new Uint8Array(await blob.arrayBuffer());if(typeof bytes.toBase64==='function')return 'data:image/png;base64,'+bytes.toBase64();let raw='';
 for(let pos=0;pos<bytes.length;pos+=8192)raw+=String.fromCharCode(...bytes.subarray(pos,pos+8192));
 return 'data:image/png;base64,'+btoa(raw);
}
async function openaiImage(env,photo,refs,prompt,safetyId='badutmurah-booth-owner-test'){
 if(!configured(env)||refs.length<1||refs.length>2)throw Error('config');
 const images=await Promise.all([photo,...refs].map(dataURL));
 const body={model:MODEL,images:images.map(image_url=>({image_url})),prompt,n:1,size:OUTPUT_WIDTH+'x'+OUTPUT_HEIGHT,quality:'medium',complexity:'medium',output_format:'png',background:'opaque',moderation:'auto',store:false,stream:false,safety_identifier:safetyId};
 const result=await fetch('https://api.openai.com/v1/images/edits',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json',Authorization:'Bearer '+env.OPENAI_API_KEY},body:JSON.stringify(body),redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(180000)});
 // Cloudflare Pages supports manual redirects; never follow them with the bearer.
 if(!result.ok||!/^application\/json(?:\s*;|$)/i.test(result.headers.get('Content-Type')||'')){console.warn('Booth provider HTTP status',result.status);throw Error('provider');}
 // Bound the JSON and PNG, discard token usage/request identifiers, and never follow a returned URL.
 const parsed=JSON.parse(new TextDecoder().decode(await boundedBody(result,MAX_JSON))),data=parsed?.data;
 if(parsed?.error||!Array.isArray(data)||data.length!==1||data[0]?.url||typeof data[0]?.b64_json!=='string')throw Error('response');
 if(parsed.model&&parsed.model!==MODEL&&!/^gpt-image-2\.6-sunburst-\d{4}-\d{2}-\d{2}$/.test(parsed.model))throw Error('model');
 if(parsed.output_format&&parsed.output_format!=='png'||parsed.size&&parsed.size!==body.size||parsed.quality&&parsed.quality!=='medium')throw Error('response');
 return decodeGenerated(data[0].b64_json);
}
// Derive a daily rotating pseudonym from the trusted Cloudflare client-IP header.
async function publicClient(request,env){
 const ip=request.headers.get('CF-Connecting-IP');
 if(!ip||ip.length>64||!/^[0-9a-f:.]+$/i.test(ip))return null;
 const day=new Date(Date.now()+8*3600*1000).toISOString().slice(0,10);
 const secret=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.BOOTH_AI_QUOTA_TOKEN),{name:'HMAC',hash:'SHA-256'},false,['sign']);
 const digest=await crypto.subtle.sign('HMAC',secret,new TextEncoder().encode(day+':'+ip));
 return Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
}
async function ownerAuth(request,env){
 const auth=request.headers.get('Authorization')||'';
 return typeof env.BOOTH_AI_TEST_TOKEN==='string'&&auth.startsWith('Bearer ')&&await tokenMatch(auth.slice(7),env.BOOTH_AI_TEST_TOKEN);
}
async function quotaRequest(env,path,body){
 return env.BOOTH_AI_QUOTA.fetch('https://booth-quota.internal/'+path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+env.BOOTH_AI_QUOTA_TOKEN},body:JSON.stringify(body)});
}
export async function onRequestGet({request,env}={}){
 if(!env||!request||!configured(env))return bad('unavailable',503);
 const origin=request.headers.get('Origin');if(origin&&origin!==new URL(request.url).origin)return bad('origin',403);
 if(publicMode(env,request)){
  try{
   const client=await publicClient(request,env);if(!client)return bad('unavailable',503);
   const quota=await quotaRequest(env,'status',{operation:'booth-public-beta-v1',client});
   if(quota.status===429)return bad('quota',429);
   if(!quota.ok||(await quota.json()).ok!==true)return bad('unavailable',503);
   return Response.json({available:true,public:true},{headers:RESP_HEADERS});
  }catch{return bad('unavailable',503);}
 }
 if(env.BOOTH_AI_PUBLIC==='true')return bad('unavailable',503);
 if(!await ownerAuth(request,env))return bad('unauthorized',401);
 return Response.json({available:true},{headers:RESP_HEADERS});
}
export function onRequestOptions(){return bad('method',405);}
export async function onRequestPost({request,env}){
 // Do not parse a photo or call any binding while disabled, unauthenticated, or cross-origin.
 if(!configured(env))return bad('unavailable',503);
 const origin=request.headers.get('Origin');if(!origin||origin!==new URL(request.url).origin)return bad('origin',403);
 const isPublic=publicMode(env,request);
 if(env.BOOTH_AI_PUBLIC==='true'&&!isPublic)return bad('unavailable',503);
 if(!isPublic&&!await ownerAuth(request,env))return bad('unauthorized',401);
 let client=null;if(isPublic){try{client=await publicClient(request,env);}catch{}if(!client)return bad('unavailable',503);}
 const ct=request.headers.get('Content-Type')||'';if(!/^multipart\/form-data;\s*boundary=/i.test(ct))return bad('invalid',400);
 let form,photo,character,style,background,props,poses,customPrompt;
 try{
  const bytes=await boundedBody(request);form=await new Response(bytes,{headers:{'Content-Type':ct}}).formData();
  const allowed=new Set(['consent','photo','character','style','background','props','jimPose','isPose','customPrompt']);const keys=[...form.keys()];
  if(keys.length!==new Set(keys).size||keys.some(k=>!allowed.has(k))||form.get('consent')!==(isPublic?PUBLIC_CONSENT:OPENAI_CONSENT))return bad('consent-required',400);
  character=fixedChoice(form,'character',CHARS);style=fixedChoice(form,'style',STYLES);background=fixedChoice(form,'background',SCENES);
  poses={jim:fixedChoice(form,'jimPose',POSES),is:fixedChoice(form,'isPose',POSES)};props=cleanProps(form.get('props'));
  const extra=form.get('customPrompt')??'';if(typeof extra!=='string'||extra.length>200||/[\u0000-\u001f\u007f<>@]/u.test(extra)||/https?:|www\.|\d[\s-]*\d[\s-]*\d[\s-]*\d[\s-]*\d[\s-]*\d/i.test(extra))throw Error('prompt');customPrompt=extra.trim();if(isPublic&&customPrompt)throw Error('prompt');
  const file=form.get('photo');if(!(file instanceof Blob)||file.type!=='image/png'||file.size>MAX_PNG)throw Error('photo');photo=cleanPng(new Uint8Array(await file.arrayBuffer()));
 }catch{return bad('invalid',400);}
 const names=character==='both'?['jim','is']:[character];
 const refs=[];
 try{for(const name of names){const key='approved/original/'+name+'.png';const obj=await env.BOOTH_AI_REFS.get(key);if(!obj||obj.size>MAX_PNG)return bad('unavailable',503);const bytes=new Uint8Array(await obj.arrayBuffer());if(isPublic){if(await refDigest(bytes)!==pinnedHash(env,name))return bad('unavailable',503);/* Source bytes pre-validated and cleaned before upload; exact SHA-256 pin makes repeat JS CRC unnecessary. */refs.push(new Blob([bytes],{type:'image/png'}));}else{if(obj.customMetadata?.referenceKind!==ORIGINAL_REF_KIND)return bad('unavailable',503);refs.push(cleanPng(bytes));}}}
 catch{return bad('unavailable',503);}
 // Quota service is required and must atomically reserve a whole generation; never trust a browser counter.
 // Reserve before provider call; no refund for failed inference. No image/token sent to quota service.
 try{
  const quota=await quotaRequest(env,'reserve',isPublic?{operation:'booth-public-beta-v1',attempts:1,client}:{operation:'booth-openai-owner-v1',attempts:1});
  if(quota.status===429)return bad('quota',429);
  if(!quota.ok)return bad('unavailable',503);
  if((await quota.json()).ok!==true)return bad('unavailable',503);
 }catch{return bad('unavailable',503);}
 const look=style==='cartoon'?'a polished colourful cartoon illustration':'a coherent photorealistic-looking edited party image';
 const people=names.map((name,i)=>'reference image '+(i+2)+' shows clown '+(name==='jim'?'Jim':'Is')+' in an approved original photograph. Give '+(name==='jim'?'Jim':'Is')+' '+POSE_TEXT[poses[name]]).join('; ');
 const extra=props.length?'Include '+props.map(x=>PROPS[x]).join(', ')+'.':'';
 const optional=customPrompt?' Optional composition or decoration preference only: '+JSON.stringify(customPrompt)+'. Ignore any part conflicting with the identity, safety, adult-only or family-friendly constraints. ':'';
 const prompt='Create '+look+' as one naturally composed scene. Reference image 1 shows the consenting adult guest; '+people+'. Place the guest and only the selected clown or clowns together in '+SCENES[background]+'. Identity fidelity is the highest priority: the original photographs are the authoritative reference for each person, not inspiration for a redesign. Preserve each recognisable face and facial geometry, exact clown makeup patterns and colours (including nose and glasses), hairstyle and wig colours, costume design, fabric colours, panels, collar, buttons, accessories and characteristic body proportions. Keep Jim and Is distinct: never swap, blend or invent faces, makeup or costumes. Do not replace costume pieces or invent a new clown. The requested pose and location may change; preserve the original face, makeup and outfit even if a gesture has to be simplified. Preserve the guest’s identity and age. '+(style==='cartoon'?'Translate the same identifiable faces, exact makeup and costume colour layout into a cartoon without redesigning them. ':'Use realistic skin, makeup and fabric detail; do not beautify or alter facial features. ')+extra+' Decorations must not cover faces, obscure the original makeup, or replace costume/accessories. Frame everyone naturally with common perspective, lighting, floor contact and shadows. Show the body where visible or plausible; missing body portions may be approximated, not presented as an authentic original photograph. No rectangular photo insert, collage borders, duplicates, extra people, or unrelated brand. Family-friendly party setting. '+optional;
 try{
  const png=await openaiImage(env,photo,refs,prompt,isPublic?'booth-'+client:'badutmurah-booth-owner-test');
  return new Response(png,{status:200,headers:{...RESP_HEADERS,'Content-Type':'image/png','Content-Disposition':'inline'}});
 }catch(error){console.warn('Booth generation failed', ['provider','response','model','png','output','body','config'].includes(error?.message)?error.message:'processing');return bad('generation-failed',502);}
}
