// Shared, date-specific quote resolver for browser and Pages Function.
// Generated pricing.json is authoritative for regular rates and the active promo.
// A separately owner-approved campaign may bridge the pre-rollover period only for
// its own event dates. Once the same campaign is canonical (even inactive), do not
// fall back to a stale preview. The browser never supplies authoritative amounts.
import pricing from '../../docs/pricing.json' with { type: 'json' };
import campaign from '../../docs/campaign-preview.json' with { type: 'json' };

function applies(promo, date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date + 'T00:00:00Z');
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10) !== date) return false;
  if (promo.mula && date < promo.mula || promo.tamat && date > promo.tamat) return false;
  const months = Array.isArray(promo.bulan) ? promo.bulan : [promo.bulan].filter(Boolean);
  if (months.length) return months.includes(date.slice(0,7));
  return Boolean(promo.mula && promo.tamat);
}

export function bookingPromo(date, current = pricing.promo, preview = campaign) {
  if (!date) return current?.aktif ? current : null;
  if (current?.aktif && applies(current,date)) return current;
  if (preview?.bookingEligible === true && current?.id !== preview.id && applies(preview,date)) return preview;
  return null;
}

export function bookingQuote(pakejId, durasiId, date, config = pricing, preview = campaign) {
  const pakej = config.pakej.find(p => p.id === pakejId);
  if (!pakej) return null;
  const duration = pakej.durasi_tetap ? null : pakej.durasi?.find(d => d.id === durasiId);
  if (!pakej.durasi_tetap && !duration) return null;
  const regular = duration ? duration.harga : pakej.harga;
  const promo = bookingPromo(date,config.promo,preview);
  const entry = promo?.harga?.[pakejId];
  const discounted = typeof entry === 'number' ? entry : entry?.[durasiId];
  const hasDiscount = regular !== null && Number.isFinite(discounted) && discounted >= 0 && discounted < regular;
  return {regular, price:hasDiscount ? discounted : regular, promo:hasDiscount ? promo : null};
}

export function bookingPromoCopy(promo, locale='ms') {
  if (!promo) return null;
  const month = promo.label?.[locale] || '';
  const year = promo.tahun || '';
  return {
    badge: 'PROMO ' + month.toUpperCase(),
    note: locale === 'en' ? `${month} promo: promo prices apply to ${month} ${year} events only.` : `Promosi ${month}: harga promo untuk event ${month} ${year} sahaja.`,
    notaLine: locale === 'en' ? `${month} ${year} promo price applied` : `Harga Promosi ${month} ${year}`
  };
}
