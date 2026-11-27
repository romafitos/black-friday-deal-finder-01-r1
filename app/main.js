// Boot, hash routing and filter wiring for the ledger. One job: own the page
// state (filters + route) and re-render when it changes. All data comes from
// data.js through filters.js; all markup comes from views.js.
import { DEALS, CATEGORIES } from './data.js';
import { allDeals, filterDeals, sortDeals, totals } from './filters.js';
import { listView, dealView, missingView, ledgerRows } from './views.js';

const root = document.getElementById('app');
const all = allDeals();
const state = { q: '', category: 'All', store: 'All', minPct: '', verdict: 'All', sort: 'best' };

function currentList() {
  return sortDeals(filterDeals(all, state), state.sort);
}

function renderList() {
  const list = currentList();
  root.innerHTML = listView(totals(all), state, list);
  const count = document.getElementById('count');
  if (count) count.textContent = `Showing ${list.length} of ${all.length} deals.`;
  wireFilters();
}

function renderRoute() {
  const m = location.hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (m) {
    const d = all.find((x) => x.id === m[1]);
    root.innerHTML = d ? dealView(d) : missingView();
    window.scrollTo(0, 0);
    return;
  }
  renderList();
}

function wireFilters() {
  const q = document.getElementById('q');
  const store = document.getElementById('store');
  const minPct = document.getElementById('minPct');
  const verdict = document.getElementById('verdict');
  const sort = document.getElementById('sort');
  if (q) q.addEventListener('input', () => { state.q = q.value; refreshRows(); });
  if (store) store.addEventListener('change', () => { state.store = store.value; renderList(); });
  if (minPct) minPct.addEventListener('change', () => { state.minPct = minPct.value ? Number(minPct.value) : ''; renderList(); });
  if (verdict) verdict.addEventListener('change', () => { state.verdict = verdict.value; renderList(); });
  if (sort) sort.addEventListener('change', () => { state.sort = sort.value; renderList(); });
  root.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.category = chip.dataset.cat;
      root.querySelectorAll('.chip').forEach((c) => c.classList.toggle('on', c === chip));
      refreshRows();
    });
  });
}

function refreshRows() {
  const list = currentList();
  const body = root.querySelector('.ledger tbody');
  if (body) body.innerHTML = ledgerRows(list);
  const count = document.getElementById('count');
  if (count) count.textContent = `Showing ${list.length} of ${all.length} deals.`;
}

window.addEventListener('hashchange', renderRoute);
renderRoute();

// Keep the module honest in a bare import: the deal count is part of the page.
if (DEALS.length !== 40 || CATEGORIES.length !== 10) {
  root.insertAdjacentHTML('beforeend', '<p class="count">Note: the deal file changed size.</p>');
}
