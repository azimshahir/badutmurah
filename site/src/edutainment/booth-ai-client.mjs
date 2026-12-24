// Internal test UI wrapper. No requests on load/upload; only on an explicitly consented Generate click.
export function createBoothAIGenerator(){
 const available=typeof location!=='undefined'&&location.protocol==='https:'&&new URLSearchParams(location.search).get('booth-test')==='1';
 if(!available)return {aiAvailable:false};
 return {aiAvailable:true,checkAvailability:async testCode=>{
  if(typeof testCode!=='string'||testCode.length<32)return false;
  try{const r=await fetch('/api/booth-ai',{method:'GET',headers:{Authorization:'Bearer '+testCode},credentials:'same-origin',cache:'no-store',redirect:'error'});return r.ok&&(await r.json()).available===true;}catch{return false;}
 },generateAI:async ({sourceCanvas,character,style,background,props,poses,testCode,consent,customPrompt=''})=>{
  if(consent!==true||typeof testCode!=='string'||testCode.length<32)throw Error('consent-required');
  if(!sourceCanvas?.width||!sourceCanvas?.height||Math.max(sourceCanvas.width,sourceCanvas.height)>10*Math.min(sourceCanvas.width,sourceCanvas.height))throw Error('photo-required');
  // Downscale whole original photo; never crop a face or send original metadata/file bytes.
  const ratio=Math.min(1,1024/Math.max(sourceCanvas.width,sourceCanvas.height)),c=document.createElement('canvas');
  c.width=Math.max(1,Math.floor(sourceCanvas.width*ratio));c.height=Math.max(1,Math.floor(sourceCanvas.height*ratio));c.getContext('2d').drawImage(sourceCanvas,0,0,c.width,c.height);
  const photo=await new Promise(resolve=>c.toBlob(resolve,'image/png'));if(!photo||photo.size>4*1024*1024)throw Error('photo-required');
  const form=new FormData();form.append('photo',photo,'guest.png');form.append('consent','adult-openai-reviewed-v1');form.append('character',character);form.append('style',style);form.append('background',background);form.append('props',[...new Set((props||[]).map(p=>p==='balloons'?'balloon':p))].slice(0,6).join(','));form.append('jimPose',poses?.jim||'original');form.append('isPose',poses?.is||'original');form.append('customPrompt',typeof customPrompt==='string'?customPrompt.slice(0,200):'');
  const response=await fetch('/api/booth-ai',{method:'POST',headers:{Authorization:'Bearer '+testCode},body:form,credentials:'same-origin',cache:'no-store',redirect:'error'});
  if(!response.ok){let reason='generation-failed';try{reason=(await response.json()).error||reason}catch{}throw Error(reason);}
  const type=response.headers.get('Content-Type')||'';if(!/^image\/(png|jpeg|webp)$/.test(type))throw Error('generation-failed');return await response.blob();
 }};
}
