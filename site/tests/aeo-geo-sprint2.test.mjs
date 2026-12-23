import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { guides } from '../src/lib/guides.js';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('both language variants have crawlable articles, matching metadata and source links',()=>{
 const sitemap=read('public/sitemap.xml');
 for(const g of guides) for(const locale of ['en','ms']){
  const prefix=locale==='ms'?'ms/':'';
  const path=prefix+'guides/'+g.slug+'/';
  const s=read('dist/'+path+'index.html');
  assert.ok(s.includes(g[locale].answer));
  const schema=JSON.parse(s.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert.equal(schema['@type'],'Article');
  assert.equal(schema.inLanguage,locale);
  assert.equal(schema.author['@id'],'https://badutmurah.my/#organization');
  assert.equal(schema.headline,g[locale].title);
  assert.ok(s.includes('rel="canonical" href="https://badutmurah.my/'+path+'"'));
  for(const v of ['guides/','ms/guides/']) assert.ok(s.includes('href="https://badutmurah.my/'+v+g.slug+'/"'));
  for(const link of ['price-guide','booking','gallery','our-clown']) assert.ok(s.includes('href="/'+prefix+link));
  assert.ok(sitemap.includes('<loc>https://badutmurah.my/'+path+'</loc>'));
  assert.ok(!s.match(/<meta[^>]*name="robots"[^>]*noindex/i));
 }
});
test('homepage links useful guides instead of empty testimonial placeholders',()=>{
 for(const prefix of ['','ms/']){
  const s=read('dist/'+prefix+'index.html');
  for(const g of guides) assert.ok(s.includes('/'+prefix+'guides/'+g.slug));
  assert.ok(!s.includes('Testimonials from parents will appear here soon.'));
  assert.ok(!s.includes('Testimoni daripada ibu bapa akan dipaparkan di sini tidak lama lagi.'));
  assert.ok(!s.includes('aggregateRating'));
 }
});
test('gallery preserves two approved static pictures, original dynamic feed and links historical and social evidence',()=>{
 for(const prefix of ['','ms/']){
  const s=read('dist/'+prefix+'gallery/index.html');
  assert.equal((s.match(/<figcaption/g)||[]).length,2);
  assert.ok(s.includes('id="gallery-root"'));
  assert.ok(s.includes('Clown KL, 21 April 2011'));
  assert.ok(!s.includes('href="https://clownkl.blogspot.com'));
  assert.ok(s.includes('Giant Klang'));
  assert.ok(s.includes('https://www.tiktok.com/@badut.jeem'));
  assert.ok(s.includes('2011'));
  assert.ok(!s.includes('2010'));
 }
});
