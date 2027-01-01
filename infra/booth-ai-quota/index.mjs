// Private internal Worker: no public route. A single durable object serializes reservations.
const END=Date.parse('2027-01-21T00:00:00+08:00');
const DAILY=10,PER_CLIENT=2,LIFETIME=200;
const headers={'Cache-Control':'no-store'};
const response=(ok,status)=>Response.json({ok},{status,headers});
export class BoothDailyQuota{
 constructor(state,env){this.state=state;this.env=env;}
 async fetch(request){
  const token=this.env?.BOOTH_AI_QUOTA_TOKEN,got=request.headers.get('Authorization')||'';
  if(typeof token!=='string'||token.length<32||!got.startsWith('Bearer ')||got.length!==token.length+7)return response(false,403);
  let diff=0;for(let i=0;i<token.length;i++)diff|=token.charCodeAt(i)^got.charCodeAt(i+7);if(diff!==0)return response(false,403);
  const path=new URL(request.url).pathname;
  if(request.method!=='POST'||!['/reserve','/status'].includes(path))return response(false,405);
  let payload;try{payload=await request.json()}catch{return response(false,400);}
  if(payload?.operation==='booth-openai-owner-v1'){
   if(path!=='/reserve'||payload.attempts!==1||Object.keys(payload).length!==2)return response(false,400);
   const ok=await this.state.storage.transaction(async tx=>{
    const lifetime=(await tx.get('openai-owner-lifetime-v1'))??{attempts:0};
    if(lifetime.attempts!==0)return false;
    await tx.put('openai-owner-lifetime-v1',{attempts:1});return true;
   });
   return response(ok,ok?200:429);
  }
  const reserve=path==='/reserve';
  if(payload?.operation!=='booth-public-beta-v1'||!/^([a-f0-9]{64})$/.test(payload.client||'')||
     Object.keys(payload).length!==(reserve?3:2)||(reserve&&payload.attempts!==1))return response(false,400);
  if(Date.now()>=END)return response(false,429);
  const ok=await this.state.storage.transaction(async tx=>{
   const now=Date.now();
   if(now>=END)return false;
   const day=new Date(now+8*3600*1000).toISOString().slice(0,10);
   const saved=await tx.get('public-beta-day-v1');
   if(saved?.day>day)return false;
   const dayData=saved?.day===day?saved:{day,count:0,clients:{}};
   const lifetime=(await tx.get('public-beta-lifetime-v1'))??0;
   const clientCount=dayData.clients?.[payload.client]??0;
   if(!Number.isInteger(dayData.count)||dayData.count<0||dayData.count>=DAILY||
      !Number.isInteger(lifetime)||lifetime<0||lifetime>=LIFETIME||
      !Number.isInteger(clientCount)||clientCount<0||clientCount>=PER_CLIENT)return false;
   if(reserve){
    await tx.put('public-beta-day-v1',{day,count:dayData.count+1,clients:{...dayData.clients,[payload.client]:clientCount+1}});
    await tx.put('public-beta-lifetime-v1',lifetime+1);
   }
   return true;
  });
  if(ok&&reserve){
   // Expire pseudonyms even when nobody returns the next day; a late alarm
   // never deletes the current day's state. A failed alarm setup fails closed.
   try{const currentDay=new Date(Date.now()+8*3600*1000).toISOString().slice(0,10);await this.state.storage.setAlarm(Date.parse(currentDay+'T00:00:00+08:00')+86400000);}catch{return response(false,503);}
  }
  return response(ok,ok?200:429);
 }
 async alarm(){
  const day=new Date(Date.now()+8*3600*1000).toISOString().slice(0,10);
  await this.state.storage.transaction(async tx=>{
   const saved=await tx.get('public-beta-day-v1');
   if(saved&&saved.day<day)await tx.delete('public-beta-day-v1');
  });
 }
}
export default {async fetch(request,env){
 if(!env.BOOTH_DAILY_QUOTA)return response(false,503);
 // Both owner and public quotas use a single global object; daily state never lives on client.
 const id=env.BOOTH_DAILY_QUOTA.idFromName('global-booth-day');
 return env.BOOTH_DAILY_QUOTA.get(id).fetch(request);
}};
