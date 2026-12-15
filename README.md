# KitPearl

Free online tools, games, templates and data for **kitpearl.com**.

* `assets/` – shared JS/CSS (kp.js, kp.css, kp-img.js)
* `tools/<slug>/`, `games/<slug>/`, `templates/<slug>/`, `data/<slug>/` – each item has `app.js` (and optional `app.css`) plus `content.html` (generated)
* `build/items.py` – titles, SEO text and FAQs for every item
* `build/build.py RELEASE` – regenerates `manifest.json` and every `content.html`

## Publishing a release
1. Add the item folder with `app.js`, and its entry in `build/items.py`.
2. `python3 build/build.py rN` (next release number).
3. Commit, push `main`, then `git tag rN && git push origin rN`.

The KitPearl Sync WordPress plugin on kitpearl.com reads `manifest.json` from `main` every hour,
creates or updates the pages, and loads scripts from jsDelivr at the release tag.
