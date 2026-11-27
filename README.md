# black-friday-deal-finder-01-r1

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/romafitos/black-friday-deal-finder-01-r1/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/romafitos/black-friday-deal-finder-01-r1/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Price Ledger — a Black Friday deal finder that reads like an audit ledger, not a
sale flyer. 40 real Black Friday deals across Amazon and Best Buy, each read and
priced by hand on Friday 27 November 2026 in a deals source that names the store.
Every row shows the product, store, sale price, usual price, saving, when the price
was checked, where it was read, and an honest verdict — NEW LOW, STRONG, GOOD DEAL,
FAIR, or ROUTINE — computed from the two prices, with the rule printed on the page.
Two deals are marked ROUTINE on purpose: a finder that never says "skip it" cannot
be trusted. Search and filters by category, store, discount and verdict all work;
sorting puts the best verdict first. The whole basket saves $8,764.51 off list.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 in a browser (desktop or phone). The site is plain
static files under `app/` — no build step, no network requests, no framework.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
