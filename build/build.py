#!/usr/bin/env python3
"""Build manifest.json and each item's content.html from build/items.py.
Usage: python3 build/build.py RELEASE_TAG   (e.g. r2)"""
import hashlib, html, json, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from items import ITEMS, CATEGORIES
import units, items_conv, items_more, items_b3, items_b4, items_b5, items_b6
ITEMS = ITEMS + items_conv.items() + items_more.ITEMS + items_b3.ITEMS + items_b4.ITEMS + items_b5.ITEMS + items_b6.ITEMS
CATEGORIES = dict(CATEGORIES, **items_more.CATEGORIES, **items_b3.CATEGORIES, **items_b4.CATEGORIES, **items_b5.CATEGORIES, **items_b6.CATEGORIES)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
release = sys.argv[1] if len(sys.argv) > 1 else "main"
FOLDER = {"tool": "tools", "game": "games", "template": "templates", "data": "data", "software": "software"}
WHAT = {"tool": "tool", "game": "game", "template": "template", "data": "dataset", "software": "program"}

def content(it):
    p = [f"<p>{html.escape(it['intro'])}</p>"]
    if it.get("steps"):
        verb = "play" if it["type"] == "game" else "use"
        p.append(f"<h2>How to {verb} the {html.escape(it['title'])} {WHAT[it['type']]}</h2><ol>")
        p += [f"<li>{html.escape(s)}</li>" for s in it["steps"]]
        p.append("</ol>")
    for head, body in it.get("sections", []):
        p.append(f"<h2>{html.escape(head)}</h2>{body}")
    if it["type"] in ("tool", "template", "data"):
        p.append("<h2>Free, private and no sign-up</h2><p>This tool runs completely in your web browser. Your text, numbers and files stay on your own device and are never uploaded. It works on phones, tablets and computers.</p>")
    if it.get("faq"):
        p.append("<h2>Frequently asked questions</h2>")
        for q, a in it["faq"]:
            p.append(f"<h3>{html.escape(q)}</h3><p>{html.escape(a)}</p>")
    return "\n".join(p) + "\n"

out, seen = [], set()
for it in ITEMS:
    key = (it["type"], it["slug"])
    assert key not in seen, key; seen.add(key)
    folder = os.path.join(ROOT, FOLDER[it["type"]], it["slug"])
    if it.get("_app"):
        os.makedirs(folder, exist_ok=True)
        with open(os.path.join(folder, "app.js"), "w", encoding="utf-8") as f: f.write(it["_app"])
    assert os.path.exists(os.path.join(folder, "app.js")), f"missing app.js for {it['slug']}"
    assert not it["slug"].isdigit(), "number-only slug"
    assert len(it["meta"]) <= 165, (it["slug"], len(it["meta"]))
    assert len(it["seo_title"]) <= 70, (it["slug"], len(it["seo_title"]))
    c = content(it)
    with open(os.path.join(folder, "content.html"), "w", encoding="utf-8") as f:
        f.write(c)
    m = {k: it[k] for k in ("type", "slug", "title", "seo_title", "meta", "short", "category", "icon", "keywords") if k in it}
    if it.get("libs"): m["libs"] = it["libs"]
    if os.path.exists(os.path.join(folder, "app.css")): m["css"] = True
    m["faq"] = [list(x) for x in it.get("faq", [])]
    m["v"] = hashlib.sha1(c.encode()).hexdigest()[:10]
    out.append(m)

items_more.write_software_data(ROOT)
with open(os.path.join(ROOT, "assets", "kp-units.js"), "w", encoding="utf-8") as f: f.write(units.js())
SITE_LINKS = {"whatsapp": ""}  # put a WhatsApp Channel link here to show the button on the home page
manifest = {"site": "kitpearl.com", "site_links": SITE_LINKS, "release": release, "categories": CATEGORIES, "items": out}
with open(os.path.join(ROOT, "manifest.json"), "w", encoding="utf-8") as f:
    json.dump(manifest, f, ensure_ascii=False, indent=1)
print(f"Built {len(out)} items, release {release}")
