// Owner-approved early announcement, separate from the current monthly promo.
// Artwork/teaser helpers are presentation only. The separate shared booking
// resolver uses bookingEligible only when explicitly approved by the owner.
import campaign from '../../docs/campaign-preview.json' with { type: 'json' };

export function malaysiaDate(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function upcomingCampaign(current, now = new Date()) {
  return malaysiaDate(now) < campaign.mula && current?.id !== campaign.id ? campaign : null;
}

export function matchingCampaignArtwork(current) {
  // Reuse the approved artwork after rollover only if canonical prices and dates match.
  if (!current?.aktif || current.id !== campaign.id || current.mula !== campaign.mula || current.tamat !== campaign.tamat) return null;
  if (current.harga?.basic?.['1jam'] !== campaign.harga.basic['1jam'] || current.harga?.basic?.['2jam'] !== campaign.harga.basic['2jam'] || current.harga?.meriah !== campaign.harga.meriah) return null;
  return campaign.banner;
}

export function safePromoArtwork(current) {
  // This old December artwork promises free travel across all KL/Selangor.
  // Keep December's price copy, but never display that misleading graphic.
  const bad = '/images/owner-e0e53fce7794438d5a04af1ff1647b082afe9e21bec334fd40dc801ddb3af26d.jpg';
  const artwork = current?.banner;
  if (artwork?.desktop && artwork.desktop !== bad && artwork.mobile !== bad) return artwork;
  return matchingCampaignArtwork(current);
}
