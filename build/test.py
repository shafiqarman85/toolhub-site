import json, sys, asyncio
from playwright.async_api import async_playwright
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = json.load(open(ROOT + "/manifest.json"))
FOLDER = {"tool": "tools", "game": "games", "template": "templates", "data": "data"}
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        fails = 0
        for it in m["items"]:
            pg = await b.new_page(viewport={"width": 900, "height": 900})
            errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.on("console", lambda c: errs.append(c.text) if c.type == "error" else None)
            libs = ""
            for l in it.get("libs", []):
                if l.startswith("@self/"): libs += f'<script src="file://{ROOT}/{l[6:]}"></script>'
                else: libs += f'<script src="{l}"></script>'
            html = f'''<html><head><link rel="stylesheet" href="file://{ROOT}/assets/kp.css"></head><body>
<div id="kp-app"></div><script src="file://{ROOT}/assets/kp.js"></script>{libs}
<script src="file://{ROOT}/{FOLDER[it["type"]]}/{it["slug"]}/app.js"></script></body></html>'''
            open("/tmp/kp-test.html", "w").write(html)
            await pg.goto("file:///tmp/kp-test.html")
            await pg.wait_for_timeout(700)
            n = await pg.evaluate("document.getElementById('kp-app').children.length")
            txt = await pg.evaluate("document.getElementById('kp-app').innerText.slice(0,80).replace(/\\n/g,' | ')")
            ok = n > 0 and not errs
            if not ok: fails += 1
            print(("OK  " if ok else "FAIL"), it["slug"], "|", txt, "|", errs[:2])
            if it["slug"] in sys.argv[1:]:
                await pg.screenshot(path=f"/tmp/{it['slug']}.png", full_page=True)
            await pg.close()
        await b.close()
        print("fails:", fails)
asyncio.run(main())
