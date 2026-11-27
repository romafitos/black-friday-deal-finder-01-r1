// Views: the HTML the ledger renders. One job: turn deal lists into markup.
// No network, no images — every visual is type and CSS, so the page renders
// identically offline and the screenshots show exactly what the code builds.
import { CHECKED_ON, SOURCES, CATEGORIES, STORES } from './data.js';
import { VERDICTS } from './filters.js';

export function usd(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export function totalsStrip(t) {
  return `<section class="strip" aria-label="Totals">
    <div><b>${t.count}</b><span>deals checked</span></div>
    <div><b>${usd(t.saved)}</b><span>total savings vs list</span></div>
    <div><b>${usd(t.was)}</b><span>list value, now ${usd(t.now)}</span></div>
    <div><b>${t.counts.newlow || 0} new low</b><span>${t.counts.strong || 0} strong · ${t.counts.routine || 0} routine</span></div>
  </section>`;
}

export function verdictKey() {
  return `<section class="key" aria-label="How the verdict works">
    <h2>How to read the verdict</h2>
    <p>Every verdict is computed from the two prices — never typed in by hand.
    <b>NEW LOW</b> only where the deals source itself says lowest ever.</p>
    <ul>${VERDICTS.map((v) => `<li><span class="stamp ${v.key}">${v.label}</span><span>${v.rule}</span></li>`).join('')}</ul>
  </section>`;
}

export function filterBar(f) {
  const opt = (v, label, cur) => `<option value="${v}"${String(v) === String(cur) ? ' selected' : ''}>${label}</option>`;
  return `<section class="filters" aria-label="Search and filters">
    <label class="search">Search <input id="q" type="search" placeholder="Try “Dyson”, “TV”, “LEGO”…" value="${esc(f.q || '')}"></label>
    <label>Store <select id="store">${opt('All', 'All stores', f.store)}${STORES.map((s) => opt(s, s, f.store)).join('')}</select></label>
    <label>Discount <select id="minPct">${opt('', 'Any discount', f.minPct)}${opt(20, '20% or more', f.minPct)}${opt(30, '30% or more', f.minPct)}${opt(40, '40% or more', f.minPct)}${opt(50, '50% or more', f.minPct)}</select></label>
    <label>Verdict <select id="verdict">${opt('All', 'Any verdict', f.verdict)}${VERDICTS.map((v) => opt(v.key, v.label, f.verdict)).join('')}</select></label>
    <label>Sort <select id="sort">${opt('best', 'Best verdict first', f.sort)}${opt('save', 'Biggest saving', f.sort)}${opt('pct', 'Biggest % off', f.sort)}${opt('price', 'Lowest price', f.sort)}${opt('az', 'A to Z', f.sort)}</select></label>
    <div class="chips" role="group" aria-label="Category">${['All', ...CATEGORIES].map((c) => `<button type="button" class="chip${f.category === c ? ' on' : ''}" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
    <p class="count" id="count"></p>
  </section>`;
}

export function ledgerRows(list) {
  if (list.length === 0) {
    return `<tr class="empty"><td colspan="7">No deal matches. Loosen a filter — or try a different word.</td></tr>`;
  }
  return list.map((d, i) => `<tr>
    <td class="n">${i + 1}</td>
    <td class="deal"><a href="#/deal/${d.id}">${esc(d.title)}</a><span class="cat">${esc(d.category)}</span></td>
    <td class="store">${esc(d.store)}</td>
    <td class="price">${usd(d.price)}</td>
    <td class="was"><s>${usd(d.was)}</s></td>
    <td class="save">−${usd(d.save)}<span class="pct">${d.pct}% off</span></td>
    <td class="verdict"><span class="stamp ${d.v.key}">${d.v.label}</span><span class="why">${esc(d.v.why)}</span></td>
    <td class="checked">${CHECKED_ON}<span class="src">via ${esc(SOURCES[d.source])}</span></td>
    <td class="go"><a href="${esc(d.url)}" rel="noopener" target="_blank">At ${esc(d.store)} ↗</a></td>
  </tr>`).join('');
}

export function ledger(list) {
  return `<table class="ledger">
    <thead><tr><th>#</th><th>Deal</th><th>Store</th><th>Sale</th><th>Usual</th><th>You save</th><th>Really a deal?</th><th>Checked</th><th></th></tr></thead>
    <tbody>${ledgerRows(list)}</tbody>
  </table>`;
}

export function listView(t, f, list) {
  return `<h1>Black Friday, checked deal by deal.</h1>
  <p class="lede">40 real Black Friday deals, each read and priced by hand on
  ${CHECKED_ON}. No inflated “was” prices, no invented listings — every row shows
  its store, its two prices, when it was checked, where it was read, and an honest
  verdict on whether it is really a deal.</p>
  ${totalsStrip(t)}${filterBar(f)}${ledger(list)}${verdictKey()}`;
}

export function dealView(d) {
  return `<p class="back"><a href="#/">&larr; All 40 deals</a></p>
  <h1>${esc(d.title)}</h1>
  <p class="lede">${esc(d.category)} · ${esc(d.store)}</p>
  <div class="detail">
    <div class="prices">
      <div><span>Sale price</span><b>${usd(d.price)}</b></div>
      <div><span>Usual price</span><b><s>${usd(d.was)}</s></b></div>
      <div><span>You save</span><b>−${usd(d.save)} (${d.pct}% off)</b></div>
    </div>
    <p class="verdict-line"><span class="stamp ${d.v.key}">${d.v.label}</span> ${esc(d.v.why)}</p>
    <dl>
      <dt>Checked</dt><dd>${CHECKED_ON} — read by hand in ${esc(SOURCES[d.source])}, which names ${esc(d.store)}.</dd>
      <dt>Store link</dt><dd><a href="${esc(d.url)}" rel="noopener" target="_blank">See it at ${esc(d.store)} ↗</a></dd>
      <dt>Before you buy</dt><dd>Prices move all day on Black Friday. Confirm the price at checkout, and check the seller, size and colour before you order.</dd>
    </dl>
    <p><a class="cta" href="${esc(d.url)}" rel="noopener" target="_blank">Buy it at ${esc(d.store)} — ${usd(d.price)} ↗</a></p>
  </div>`;
}

export function missingView() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all 40 deals</a>.</p>`;
}
