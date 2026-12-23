import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { reviews } from '../src/lib/reviews.js';
const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
test('all five genuine anonymised excerpts are static HTML in both locales',()=>{
 for(const prefix of ['','ms/']){
  const s=read('dist/'+prefix+'index.html');
  const section=s.match(/<section id="customer-feedback"[\s\S]*?<\/section>/)[0];
  assert.equal((section.match(/<blockquote/g)||[]).length,5);
  assert.equal((section.match(/<figcaption/g)||[]).length,5);
  assert.equal((section.match(/<details/g)||[]).length,1);
  for(const lines of reviews) for(const line of lines) assert.ok(section.includes(line));
  assert.ok(!section.includes('<img'));
  assert.ok(!section.includes('aggregateRating'));
  assert.ok(!section.includes('ReviewRating'));
  assert.ok(!section.match(/\b\d{3,}\b/));
 }
});
