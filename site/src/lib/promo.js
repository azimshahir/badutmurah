// Monthly promo copy, generated from docs/pricing.json (written by the VPS
// promo sync from the owner's canonical price config). Never hardcode a month
// name or promo price in components — change pricing.json instead.
import pricing from '../../docs/pricing.json';

export const promo = pricing.promo?.aktif ? pricing.promo : null;

export function promoCopy(locale = 'ms') {
  if (!promo) return null;
  const en = locale === 'en';
  const month = (en ? promo.label?.en : promo.label?.ms) || '';
  const year = promo.tahun || '';
  return {
    month,
    badge: `PROMO ${month.toUpperCase()}`,
    note: en
      ? `${month} promo: promo prices apply to ${month} ${year} events only.`
      : `Promosi ${month}: harga promo untuk event ${month} ${year} sahaja.`,
    notaLine: en ? `${month} ${year} promo price applied` : `Harga Promosi ${month} ${year}`,
    title: en ? `${month} Promo` : `Promo ${month}`,
  };
}
