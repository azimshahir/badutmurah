import { bookingPromo, bookingQuote, bookingPromoCopy } from './booking-prices.js';
import pricing from '../../docs/pricing.json' with { type: 'json' };

// Both locales use the same data keys, the same resolver, and explicit visibility.
// No customer-supplied amounts are used; changes are display-only.
export function syncBookingPriceDisplay(form, date, locale, currency = 'RM') {
  const promo = bookingPromo(date);
  const copy = bookingPromoCopy(promo, locale);
  const money = n => currency + n;
  const basicDurations = pricing.pakej.find(p => p.id === 'basic').durasi.filter(d => d.harga !== null);
  const basic = basicDurations.map(d => bookingQuote('basic',d.id,date));
  const entries = [
    ['basic', basic.some(q => q.promo), money(Math.min(...basic.map(q => q.price))) + ' - ' + money(Math.max(...basic.map(q => q.price)))],
    ...basicDurations.map((d,i)=>[d.id, Boolean(basic[i].promo), money(basic[i].price)]),
    ['meriah', Boolean(bookingQuote('meriah',null,date).promo), money(bookingQuote('meriah',null,date).price)]
  ];
  for(const [key,on,amount] of entries) {
    const normal = form.querySelector(`[data-normal="${key}"]`);
    const discount = form.querySelector(`[data-discount="${key}"]`);
    const price = form.querySelector(`[data-amount="${key}"]`);
    if (normal) normal.hidden = Boolean(on);
    if (discount) discount.hidden = !on;
    if (price) price.textContent = on ? amount : '';
  }
  for(const badge of form.querySelectorAll('[data-promo-badge]')) badge.textContent = copy?.badge || '';
  const note = form.querySelector('#booking-promo-note');
  const noteText = form.querySelector('#booking-promo-note-text');
  if(note) note.hidden = !copy;
  if(noteText) noteText.textContent = copy?.note || '';
}
