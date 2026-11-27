// Verdicts, filtering and sorting for the ledger. One job: turn the raw deals
// into the ordered, filtered list the views render. The verdict rule is the one
// stated on the site and in the research ledger — it is computed here, never
// typed per deal, so the numbers on screen always match the two prices.
import { DEALS } from './data.js';

export function pctOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saveUsd(d) {
  return d.was - d.price;
}

// NEW LOW only where the source itself said lowest-ever (d.newLow). Otherwise
// the verdict follows the discount depth, so a routine sale can never be
// dressed up as a bargain.
export function verdict(d) {
  if (d.newLow) return { key: 'newlow', label: 'NEW LOW', rank: 0, why: 'The deals source calls this one of the lowest prices ever tracked for this model.' };
  const p = pctOff(d);
  if (p >= 50) return { key: 'strong', label: 'STRONG', rank: 1, why: 'More than half off the list price — a deep cut, not a token markdown.' };
  if (p >= 30) return { key: 'good', label: 'GOOD DEAL', rank: 2, why: 'A third or more off list — well below the usual price.' };
  if (p >= 20) return { key: 'fair', label: 'FAIR', rank: 3, why: 'A real cut, but modest. Worth it if you already wanted this exact model.' };
  return { key: 'routine', label: 'ROUTINE', rank: 4, why: 'A small cut off list. Fine if you need it now — not a price to chase.' };
}

export const VERDICTS = [
  { key: 'newlow', label: 'NEW LOW', rule: 'Source says lowest ever' },
  { key: 'strong', label: 'STRONG', rule: '50% or more off' },
  { key: 'good', label: 'GOOD DEAL', rule: '30–49% off' },
  { key: 'fair', label: 'FAIR', rule: '20–29% off' },
  { key: 'routine', label: 'ROUTINE', rule: 'Under 20% off' },
];

export function withVerdicts(list) {
  return list.map((d) => ({ ...d, pct: pctOff(d), save: saveUsd(d), v: verdict(d) }));
}

export function filterDeals(list, f) {
  const q = (f.q || '').trim().toLowerCase();
  return list.filter((d) => {
    if (q && !(d.title + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    if (f.category && f.category !== 'All' && d.category !== f.category) return false;
    if (f.store && f.store !== 'All' && d.store !== f.store) return false;
    if (f.minPct && d.pct < f.minPct) return false;
    if (f.verdict && f.verdict !== 'All' && d.v.key !== f.verdict) return false;
    return true;
  });
}

export function sortDeals(list, mode) {
  const a = [...list];
  if (mode === 'save') a.sort((x, y) => y.save - x.save);
  else if (mode === 'pct') a.sort((x, y) => y.pct - x.pct || y.save - x.save);
  else if (mode === 'price') a.sort((x, y) => x.price - y.price);
  else if (mode === 'az') a.sort((x, y) => x.title.localeCompare(y.title));
  else a.sort((x, y) => x.v.rank - y.v.rank || y.pct - x.pct || y.save - x.save);
  return a;
}

export function totals(list) {
  const was = list.reduce((s, d) => s + d.was, 0);
  const now = list.reduce((s, d) => s + d.price, 0);
  const counts = {};
  for (const d of list) counts[d.v.key] = (counts[d.v.key] || 0) + 1;
  return { count: list.length, was, now, saved: was - now, counts };
}

export function allDeals() {
  return withVerdicts(DEALS);
}
