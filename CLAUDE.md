# Rules for working in this repo (KitPearl)

kitpearl.com is a WordPress site. The **KitPearl Sync** plugin on the site reads `manifest.json`
from `main` every hour, creates or updates one page per item, and loads `app.js` from
`https://cdn.jsdelivr.net/gh/shafiqarman85/toolhub-site@<release>/`.

## How an item is built
- Folder: `tools/<slug>/`, `games/<slug>/`, `templates/<slug>/` or `data/<slug>/` with `app.js`
  (optional `app.css`, data files such as `data.json`).
- `app.js` starts with `KP.mount(function (root) { ... })` and uses helpers from `assets/kp.js`
  (`KP.h`, `KP.field`, `KP.input`, `KP.select`, `KP.btn`, `KP.row`, `KP.copy`, `KP.download`,
  `KP.drop`, `KP.store`, `KP.fmt`, `KP.num`). Image tools add `libs: ["@self/assets/kp-img.js"]`.
- Files an item needs at run time are under `window.KP_ITEM.base` (e.g. `fetch(KP_ITEM.base + 'data.json')`).
- External libraries: only from `https://cdn.jsdelivr.net/npm/...` with a pinned version, listed in `libs`.
- Add the item to `build/items.py` with title, seo_title (≤ 70 chars), meta (140–160 chars), short,
  category (existing key or a new one in CATEGORIES), icon (one emoji), keywords, intro, steps,
  sections and 2–4 faq. Write plain, friendly English for US/UK/EU readers; add Bangla where the
  tool is for Bangladesh.
- Slugs: lowercase letters, digits and hyphens, **never digits only** (WordPress renames them).

## Where items live (build/)
- `items.py` (batch 1), `items_more.py` (batch 2 and later; helper `T(...)`), `items_conv.py` (unit converters, generated from `units.py`).
  New items: add to `items_more.py` (or a new module imported in `build.py`). Categories: text, calc, convert, image, dev, pdf, daily,
  software, puzzle, classic, board. The 3D icon colour and motion come from the category (assets/kp-site.js KINDS).
- `software.py` feeds the free software directory (data.json is written by build.py).
- Shared libs: `assets/kp-pdf.js` (with pdf-lib), `assets/kp-conv.js` + generated `assets/kp-units.js`, `assets/kp-img.js`.

## Home page and live effects
- The plugin renders the home shortcode (hero, strip, statement, find bar, groups, promise). `assets/kp-site.js` loads
  `assets/kp-live.js` + `assets/kp-live.css` on the front page, which add the animated sections from manifest.json.
  Site-wide effects (progress bar, ambient background, reveals) live in kp-site.js and kp.css.
- The newsletter form posts to `/wp-json/kitpearl/v1/subscribe` (plugin 1.3+, consented sign-ups only, stored on the site).
  Set `SITE_LINKS["whatsapp"]` in build/build.py to show a WhatsApp button.

## Release steps (tags cannot be pushed from Claude sessions, so releases are commit IDs)
1. `node --check` every changed JS file; load each new item in headless Chromium
   (see `build/test.py`) and fix every console error.
2. `git add -A && git commit -m "Add <items>" && git -c push.negotiate=true push origin HEAD`
3. `python3 build/build.py $(git rev-parse HEAD)` then commit "Release <sha>" and push again.
4. Tick the items in `ROADMAP.md` with the date (in the second commit).

## Hard rules
- Everything runs in the browser. No servers, no API keys, no tracking, no uploads.
- No copyrighted games, characters, brand names, ROMs or emulators; no video downloaders for
  YouTube/Instagram/TikTok; no cracked software.
- Never collect, store or publish personal contact or email lists of people. Data pages use only
  open, licensed public data and name the source and licence on the page.
- Health, money, tax, legal and religious tools must show a short "estimate – check with a
  professional/scholar" note and must not invent figures; cite sources for rates.
- Do not change the WordPress plugin or the live site from a scheduled run.

## Testing note
The Claude sandbox cannot reach cdn.jsdelivr.net. `build/test.py` serves the repo on localhost and maps
jsDelivr npm URLs to `/tmp/kp3d/node_modules`, so first run `cd /tmp/kp3d && npm i pdf-lib@1.17.1 qrcode-generator@1.4.4 marked@12.0.2 world-countries@5.1.0 @fontsource-variable/sora@5.3.1 @fontsource-variable/inter@5.3.2`
(plus any new lib). `python3 build/test.py` tests everything; `python3 build/test.py slug1 slug2 -shot` tests some and saves
screenshots to /tmp/shot-<slug>.png. Every error must be fixed before release.
