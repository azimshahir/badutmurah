import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { upcomingCampaign, safePromoArtwork, matchingCampaignArtwork } from '../src/lib/campaign-preview.js';
const read = p => readFileSync(new URL('../'+p,import.meta.url),'utf8');
const pricing = JSON.parse(read('docs/pricing.json'));
const preview = JSON.parse(read('docs/campaign-preview.json'));

test('upcoming January is separate from December and expires at Malaysian midnight', () => {
  const dec = {...pricing.promo, id:'DECEMBER_2026', aktif:true};
  assert.deepEqual(upcomingCampaign(dec, new Date('2026-12-31T15:59:59Z')).harga, {basic:{'1jam':200,'2jam':340},meriah:300});
  assert.equal(upcomingCampaign(dec, new Date('2026-12-31T16:00:00Z')), null);
  assert.equal(upcomingCampaign({...preview,aktif:true}, new Date('2026-12-23T00:00:00Z')), null);
  assert.equal(matchingCampaignArtwork({...preview,aktif:true}).desktop,preview.banner.desktop);
  assert.equal(matchingCampaignArtwork({...preview,aktif:true,harga:{...preview.harga,basic:{'1jam':200,'2jam':330}}}),null);
  assert.equal(safePromoArtwork({...dec,banner:{desktop:'/images/owner-e0e53fce7794438d5a04af1ff1647b082afe9e21bec334fd40dc801ddb3af26d.jpg'}}),null);
});

test('all bilingual sales pages show correct early January text and WhatsApp link, not old artwork', () => {
  if (!upcomingCampaign(pricing.promo)) return;
  for (const prefix of ['', 'ms/']) {
    for (const route of ['', 'booking/', 'package/', 'price-guide/']) {
      const html = read('dist/'+prefix+route+'index.html');
      assert.ok(html.includes('data-promo-preview="JANUARY_2027"'));
      for (const rate of ['RM200','RM340','RM300']) assert.ok(html.includes(rate));
      assert.match(html,/1–31 (Januari|January) 2027/);
      assert.ok(html.includes('https://wa.me/'));
      assert.ok(!html.includes('/images/owner-e0e53fce7794438d5a04af1ff1647b082afe9e21bec334fd40dc801ddb3af26d.jpg'));
      if (route==='' || route==='booking/') {
        assert.ok(html.includes(preview.banner.desktop));
        if (pricing.promo.id==='DECEMBER_2026') assert.ok(html.includes('RM330'));
      }
    }
  }
});
