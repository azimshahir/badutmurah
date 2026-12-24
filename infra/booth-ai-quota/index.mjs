// Scaffold only. Must be deployed as a private internal service (no public route)
// with durable object namespace BOOTH_DAILY_QUOTA, separately approved.
export class BoothDailyQuota{
 constructor(state,env){this.state=state;this.env=env;}
 async fetch(request){
  const token=this.env?.BOOTH_AI_QUOTA_TOKEN,got=request.headers.get('Authorization')||'';if(typeof token!=='string'||token.length<32||!got.startsWith('Bearer ')||got.length!==token.length+7)return new Response(null,{status:403});
  let diff=0;for(let i=0;i<token.length;i++)diff|=token.charCodeAt(i)^got.charCodeAt(i+7);if(diff!==0)return new Response(null,{status:403});
  if(request.method!=='POST'||new URL(request.url).pathname!=='/reserve')return new Response(null,{status:405});
  let payload;try{payload=await request.json()}catch{return new Response(null,{status:400});}
  if(payload?.operation!=='booth-qwen3-free-v1'||payload?.units!==4||Object.keys(payload).length!==2)return new Response(null,{status:400});
  const day=new Date().toISOString().slice(0,10);
  const ok=await this.state.storage.transaction(async tx=>{
   const saved=await tx.get('day');let count=saved?.day===day?saved.count:0;
   // Reserve worst case four units even for one clown. No refund/reset across days.
   const lifetime=(await tx.get('qwen3-free-lifetime-v1'))??{attempts:0,units:0};
   if(!Number.isInteger(count)||count<0||count>=3||!Number.isInteger(lifetime.attempts)||lifetime.attempts<0||!Number.isInteger(lifetime.units)||lifetime.units<0||lifetime.attempts>=2||lifetime.units+4>8)return false;
   await tx.put('day',{day,count:count+1});await tx.put('qwen3-free-lifetime-v1',{attempts:lifetime.attempts+1,units:lifetime.units+4});return true;
  });
  return Response.json({ok},{status:ok?200:429,headers:{'Cache-Control':'no-store'}});
 }
}
export default {async fetch(request,env){
 if(!env.BOOTH_DAILY_QUOTA)return new Response(null,{status:503});
 const id=env.BOOTH_DAILY_QUOTA.idFromName('global-booth-day');
 return env.BOOTH_DAILY_QUOTA.get(id).fetch(request);
}};
