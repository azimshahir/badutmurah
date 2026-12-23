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

test('all bilingual sales pages show one responsive January artwork or price-guide text', () => {
  if (!upcomingCampaign(pricing.promo)) return;
  for (const prefix of ['', 'ms/']) {
    for (const route of ['', 'booking/', 'package/', 'price-guide/']) {
      const html = read('dist/'+prefix+route+'index.html');
      assert.ok(html.includes('data-promo-preview="JANUARY_2027"'));
      for (const rate of ['RM200','RM340','RM300']) assert.ok(html.includes(rate));
      assert.match(html,/1–31 (Januari|January) 2027/);
      assert.ok(!html.includes('Tanya promo Januari di WhatsApp'));
      assert.ok(!html.includes('Ask about January promo on WhatsApp'));
      assert.ok(!html.includes('Book the January offer via WhatsApp'));
      assert.ok(!html.includes('Tempah promo Januari melalui WhatsApp'));
      assert.ok(!html.includes('/images/owner-e0e53fce7794438d5a04af1ff1647b082afe9e21bec334fd40dc801ddb3af26d.jpg'));
      if (route!=='price-guide/') {
        assert.ok(html.includes(preview.banner.desktop));
        assert.match(html,/max-w-xl[^>]*data-promo-preview/);
        assert.equal((html.match(/data-promo-preview="JANUARY_2027"/g)||[]).length,1);
        assert.equal((html.match(/<img[^>]*src="[^"]*promo-january-2027\.webp"/g)||[]).length,1);
        if (route === '') assert.match(html,/max-w-xl md:max-w-3xl[^>]*data-promo-preview/);
        else assert.doesNotMatch(html,/max-w-xl md:max-w-3xl[^>]*data-promo-preview/);
        assert.ok(!html.includes('class="promo-banner'));
      }
    }
  }
});

test('only homepage widens promo artwork on desktop, including canonical campaign fallback',()=>{
  for(const prefix of ['', 'ms/']){
    for(const route of ['', 'booking/', 'package/']){
      const html=read('dist/'+prefix+route+'index.html');
      const banners=html.match(/<div[^>]*(?:data-promo-preview|class="promo-banner)[^>]*>/g)||[];
      if (pricing.promo?.aktif) assert.equal(banners.length,1);
      for(const banner of banners){
        assert.ok(banner.includes('max-w-xl'));
        assert.equal(banner.includes('md:max-w-3xl'),route==='');
      }
    }
  }
});

test('homepage hero has a modest 16–20px top gap only when a promo banner is present',()=>{
  for (const prefix of ['', 'ms/']) {
    const html=read('dist/'+prefix+'index.html');
    const hasBanner=/<div[^>]*(?:data-promo-preview|class="promo-banner)[^>]*>/.test(html);
    const hero=html.match(/<header id="top"[^>]*>/)[0];
    assert.equal(hero.includes('pt-4 md:pt-5'),hasBanner);
    assert.equal(hero.includes('pt-9 md:pt-16'),!hasBanner);
  }
});
