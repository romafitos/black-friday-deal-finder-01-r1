// Price Ledger — entry program for black-friday-deal-finder-01 (Node 22, stdlib only).
//
// The site is app/: plain static files a browser opens at app/index.html, with its
// 40 checked deals held in its own data file. Nothing it runs, styles or shows is
// fetched over the network, and each deal links out to its store. This program hands
// the site in: it copies app/ and screenshots/ from beside this file into the output
// directory and writes /output/dossier.json, the summary the judge reads (the
// screenshots, the first load's files and bytes, and the source), using the vendored
// make.fun library. Leave vendor/makefun-frontend.ts exactly as the kit shipped it:
// the scorer rebuilds the dossier with its own copy and compares the two byte for
// byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR standing in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps (from the kit's reference gate): at most 4 screenshots, each at
// most 256 KiB; at most 993 files and directories in app/ and 16 MiB of app files.
// The dossier text is capped at 160 KiB by buildDossier's text_max_bytes, so the
// site's source stays small enough for the judge's outline to show it whole.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
