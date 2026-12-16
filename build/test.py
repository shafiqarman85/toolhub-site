"""Headless test of every item. Serves the repo on localhost and maps jsDelivr npm URLs to /tmp/kp3d/node_modules
(npm i <pkg>@<ver> there first, because the sandbox cannot reach the CDN). Usage: python3 build/test.py [slug ...]"""
import json, sys, asyncio, os, threading, http.server, functools, re
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NM = "/tmp/kp3d/node_modules"
m = json.load(open(ROOT + "/manifest.json"))
FOLDER = {"tool": "tools", "game": "games", "template": "templates", "data": "data", "software": "software"}
only = [a for a in sys.argv[1:] if not a.startswith("-")]
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    extensions_map = dict(http.server.SimpleHTTPRequestHandler.extensions_map, **{'.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.css': 'text/css; charset=utf-8'})
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), functools.partial(Q, directory=ROOT))
threading.Thread(target=srv.serve_forever, daemon=True).start()
B = "http://127.0.0.1:8765/"
async def cdn(route):
    u = route.request.url
    mm = re.match(r"https://cdn\.jsdelivr\.net/npm/((?:@[^/]+/)?[^@/]+)@[^/]+/(.*)", u)
    p = os.path.join(NM, mm.group(1), mm.group(2)) if mm else None
    if p and not os.path.exists(p) and p.endswith('.min.js'): p = p[:-7] + '.js'  # jsDelivr auto-minifies
    if p and os.path.exists(p): await route.fulfill(path=p, content_type={"json": "application/json", "css": "text/css", "woff2": "font/woff2", "woff": "font/woff"}.get(p.rsplit(".", 1)[-1], "application/javascript"), headers={"Access-Control-Allow-Origin": "*"})
    else: await route.abort()
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        fails = 0
        for it in m["items"]:
            if only and it["slug"] not in only: continue
            pg = await b.new_page(viewport={"width": 900, "height": 900})
            await pg.route("https://cdn.jsdelivr.net/**", cdn)
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda c: errs.append(c.text) if c.type == "error" else None)
            base = f'{B}{FOLDER[it["type"]]}/{it["slug"]}/'
            css = f'<link rel="stylesheet" href="{base}app.css">' if os.path.exists(os.path.join(ROOT, FOLDER[it["type"]], it["slug"], "app.css")) else ""
            libs = "".join(f'<script src="{B + l[6:] if l.startswith("@self/") else l}"></script>' for l in it.get("libs", []))
            html = f'''<html><head><link rel="stylesheet" href="{B}assets/kp.css">{css}</head><body><main><h1>{it["title"]}</h1>
<div class="kp-card-demo"><a class="kp-card" href="/tools/{it["slug"]}/"><span class="kp-ico">{it.get("icon","")}</span><span class="kp-ct">x</span></a></div>
<div id="kp-app" class="kp-app kp-{it["type"]}"></div></main><script>window.KP_BASE="{B}";window.KP_ITEM={{type:"{it["type"]}",slug:"{it["slug"]}",base:"{base}"}};</script>
<script src="{B}assets/kp.js"></script>{libs}<script src="{base}app.js"></script><script src="{B}assets/kp-site.js"></script></body></html>'''
            open(os.path.join(ROOT, "_test.html"), "w").write(html)
            await pg.goto(B + "_test.html")
            await pg.wait_for_timeout(900)
            n = await pg.evaluate("document.getElementById('kp-app').children.length")
            txt = await pg.evaluate("document.getElementById('kp-app').innerText.slice(0,70).replace(/\\n/g,' | ')")
            ok = n > 0 and not errs and "could not start" not in txt
            if not ok: fails += 1
            print(("OK  " if ok else "FAIL"), it["slug"], "|", txt, "|", errs[:2])
            if "-shot" in sys.argv: await pg.screenshot(path=f"/tmp/shot-{it['slug']}.png", full_page=True)
            await pg.close()
        await b.close()
        os.remove(os.path.join(ROOT, "_test.html"))
        print("fails:", fails)
asyncio.run(main())
