import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { travel } from '../src/lib/travel.js';
import en from '../src/i18n/en.js';
import ms from '../src/i18n/ms.js';
const read = name => readFileSync(new URL('../'+name,import.meta.url),'utf8');
const pricing=JSON.parse(read('docs/pricing.json'));
test('public travel copy is identical in hero, packages and FAQ',()=>{
 assert.deepEqual(pricing.travel.zon.map(z=>[z.id,z.caj]),[
  ['klang-valley',0],['outside-klang-valley-within-kl-selangor',30],['outside-kl-selangor',50]
 ]);
 for(const [lang,dict] of Object.entries({en,ms})){
  assert.equal(dict.pakej.sub,travel[lang].detail);
  assert.ok(dict.hero.trust.includes(travel[lang].short));
  assert.equal(dict.faq.items[0].a,travel[lang].detail);
  assert.match(travel[lang].detail,/RM30/);
  assert.match(travel[lang].detail,/RM50/);
 }
});
test('built bilingual guide contains source prices, valid schema, reciprocal canonicals and event scope',()=>{
 const regular=[...pricing.pakej[0].durasi.filter(d=>d.harga!==null).map(d=>d.harga),pricing.pakej[1].harga];
 for (const locale of ['en','ms']){
  const prefix=locale==='ms'?'ms/':'';
  const page=read('dist/'+prefix+'price-guide/index.html');
  for(const amount of regular) assert.ok(page.includes(pricing.currency+amount));
  const json=JSON.parse(page.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.deepEqual(json['@graph'][1].offers.map(o=>o.price),regular);
  assert.ok(page.includes('rel="canonical" href="https://badutmurah.my/'+prefix+'price-guide/"'));
  for (const path of ['price-guide/','ms/price-guide/']) assert.ok(page.includes('href="https://badutmurah.my/'+path+'"'));
  assert.ok(page.includes(locale==='ms'?'Tidak. Badut Jim':'No. Badut Jim'));
  if(page.includes('Harga promosi') || page.includes('Promo price')){
   assert.ok(page.includes(String(pricing.promo.tahun)));
   assert.match(page,locale==='ms'?/event .* sahaja/:/events only/);
  }
 }
});
test('static galleries include captioned existing photos and all four new sitemap entries',()=>{
 const sitemap=read('public/sitemap.xml');
 for(const prefix of ['','ms/']){
  const gallery=read('dist/'+prefix+'gallery/index.html');
  assert.equal((gallery.match(/<figcaption/g)||[]).length,2);
  assert.ok(gallery.includes('/images/gallery-4.webp'));
  assert.ok(gallery.includes('/images/gallery-5.webp'));
  assert.ok(!gallery.includes('/images/gallery-1.webp'));
  const homepage=read('dist/'+prefix+'index.html');
  assert.ok(homepage.includes('/images/gallery-4.webp'));
  assert.ok(homepage.includes('/images/gallery-5.webp'));
  for(const image of ['gallery-6.webp','gallery-7.webp']) assert.ok(!homepage.includes(image));
  assert.doesNotMatch(homepage,/Bouncing castle at a birthday party|Kids watching a puppet show/);
  for(const route of ['gallery/','price-guide/']) assert.ok(sitemap.includes('<loc>https://badutmurah.my/'+prefix+route+'</loc>'));
  assert.match(gallery,/id="gallery-root"/);
 }
});
