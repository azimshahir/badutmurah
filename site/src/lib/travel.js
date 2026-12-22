// Owner-confirmed public travel policy (22 Dec 2026). VPS promo sync preserves
// the travel block. Read public copy from it without changing billing logic.
import pricing from '../../docs/pricing.json' with { type: 'json' };

const zone = id => pricing.travel.zon.find(z => z.id === id);
const free = zone('klang-valley');
const local = zone('outside-klang-valley-within-kl-selangor');
const distant = zone('outside-kl-selangor');
const money = amount => `${pricing.currency}${amount}`;
export const travel = {
  en: {
    short: `Free travel within ${free.kawasan_en}`,
    detail: `Within ${free.kawasan_en}: free. ${local.kawasan_en}: add ${money(local.caj)}. ${distant.kawasan_en}: add ${money(distant.caj)}, or discuss with us when booking.`,
  },
  ms: {
    short: `Perjalanan percuma dalam ${free.kawasan}`,
    detail: `Dalam ${free.kawasan}: percuma. ${local.kawasan}: tambah ${money(local.caj)}. ${distant.kawasan}: tambah ${money(distant.caj)}, atau bincang masa booking.`,
  },
};
