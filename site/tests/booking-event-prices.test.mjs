import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import pricing from '../docs/pricing.json' with { type: 'json' };
import preview from '../docs/campaign-preview.json' with { type: 'json' };
import { bookingQuote, bookingPromo, bookingPromoCopy } from '../src/lib/booking-prices.js';
import { syncBookingPriceDisplay } from '../src/lib/booking-price-display.js';
import { onRequestPost } from '../functions/api/booking.js';
const dec = {...pricing,promo:{...pricing.promo,id:'DECEMBER_2026',aktif:true,bulan:['2026-12'],mula:'2026-12-01',tamat:'2026-12-31',label:{en:'December',ms:'Disember'},tahun:2026,harga:{basic:{'1jam':200,'2jam':330},meriah:300}}};
const pkgs=[['basic','1jam'],['basic','2jam'],['meriah',null]];
const matrix=[['',[200,330,300]],['2026-12-31',[200,330,300]],['2027-01-01',[200,340,300]],['2027-01-31',[200,340,300]],['2027-02-01',[250,450,400]]];
test('date resolver boundary matrix, canonical precedence and expired preview guard',()=>{
 for(const [date,expected] of matrix){
  assert.deepEqual(pkgs.map(([p,d])=>bookingQuote(p,d,date,dec).price),expected);
 }
 const jan={...pricing,promo:{...preview,aktif:true,bulan:['2027-01'],harga:{basic:{'1jam':210,'2jam':350},meriah:310}}};
 assert.deepEqual(pkgs.map(([p,d])=>bookingQuote(p,d,'2027-01-01',jan).price),[210,350,310]);
 const inactive={...jan,promo:{...jan.promo,aktif:false}};
 assert.deepEqual(pkgs.map(([p,d])=>bookingQuote(p,d,'2027-01-31',inactive).price),[250,450,400]);
 assert.deepEqual(pkgs.map(([p,d])=>bookingQuote(p,d,'2027-01-01',dec,{...preview,bookingEligible:false}).price),[250,450,400]);
 assert.equal(bookingQuote('basic','3jam-lebih','2027-01-01',dec).price,null);
 assert.equal(bookingPromo('2027-01-32',dec.promo),null);
});
function fakeForm(){
 const nodes={};
 const selectors=['basic','1jam','2jam','meriah'].flatMap(key=>['normal','discount','amount'].map(type=>`[data-${type}="${key}"]`));
 for(const selector of [...selectors,'#booking-promo-note','#booking-promo-note-text'])nodes[selector]={hidden:false,textContent:''};
 const badges=[{textContent:''},{textContent:''}];
 return {nodes,badges,querySelector:x=>nodes[x],querySelectorAll:()=>badges};
}
test('both locale date selection handlers update all price spans, badge and reset correctly',()=>{
 // Current active canonical is December until the scheduled sync.
 if(pricing.promo?.id!=='DECEMBER_2026')return;
 for(const locale of ['en','ms']){
  const form=fakeForm();
  for(const [date,expected] of matrix){
   syncBookingPriceDisplay(form,date,locale);
   const [b1,b2,g]=expected;
   const on=date!=='2027-02-01';
   for(const [key,value] of [['basic',`RM${b1} - RM${b2}`],['1jam',`RM${b1}`],['2jam',`RM${b2}`],['meriah',`RM${g}`]]){
    assert.equal(form.nodes[`[data-normal="${key}"]`].hidden,on);
    assert.equal(form.nodes[`[data-discount="${key}"]`].hidden,!on);
    assert.equal(form.nodes[`[data-amount="${key}"]`].textContent,on?value:'');
   }
   const copy=bookingPromoCopy(bookingPromo(date),locale);
   assert.equal(form.nodes['#booking-promo-note'].hidden,!on);
   assert.equal(form.badges[0].textContent,copy?.badge||'');
   assert.equal(form.nodes['#booking-promo-note-text'].textContent,copy?.note||'');
  }
  syncBookingPriceDisplay(form,'2027-01-15',locale);
  assert.equal(form.nodes['[data-amount="2jam"]'].textContent,'RM340');
  syncBookingPriceDisplay(form,'',locale);
  assert.equal(form.nodes['[data-amount="2jam"]'].textContent,'RM330');
 }
});
test('mock booking POST relays exact authoritative date-selected prices, ignores fake browser amounts',async()=>{
 if(pricing.promo?.id!=='DECEMBER_2026')return;
 const realNow=Date.now;
 Date.now=()=>Date.parse('2026-12-23T00:00:00Z');
 try {
  for(const [tarikh,expected] of matrix.filter(([d])=>d)){
   for(let i=0;i<pkgs.length;i++){
    const [pakej,durasi]=pkgs[i]; let captured;
    const env={WEBSITE_WEBHOOK_SECRET:'mock-secret',RELAY:{fetch:async(_,opts)=>{captured=JSON.parse(opts.body);return Response.json({ok:true});}}};
    const data={nama:'Synthetic test',phone:'0123456789',tarikh,masa:'2pm',pakej,durasi,lokasi:'Test only',harga:1,website:'',...(pakej==='meriah'?{hadiah:'sendiri_atau_tak_perlu'}:{})};
    const res=await onRequestPost({request:new Request('https://example.test/api/booking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}),env});
    assert.equal(res.status,200); assert.equal(captured.harga,expected[i]);
   }
  }
 } finally { Date.now=realNow; }
});

test('built bilingual booking pages expose all price-display elements and initial canonical amounts',()=>{
 for(const prefix of ['', 'ms/']){
  const html=readFileSync(new URL('../dist/'+prefix+'booking/index.html',import.meta.url),'utf8');
  for(const key of ['basic','meriah','1jam','2jam'])for(const attr of ['normal','discount','amount'])assert.ok(html.includes(`data-${attr}="${key}"`));
  assert.ok(html.includes('id="booking-promo-note"'));
  assert.ok(html.includes('id="tarikh"'));
  const script=readFileSync(new URL('../src/components/BookingPage.astro',import.meta.url),'utf8');
  assert.ok(script.includes("tarikh.addEventListener('change', syncPromo)"));
  assert.ok(script.includes("tarikh.addEventListener('input', syncPromo)"));
 }
});
