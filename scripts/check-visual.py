"""Visual regression smoke checks. Block analytics and all off-site requests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes, sys

base = "https://espanjaopas.fi"
root = Path(__file__).resolve().parents[1] / "public"
errors = []

def handle(route):
    url = route.request.url
    if not url.startswith(base+"/") or "/cdn-cgi/" in url or "/mittaus/" in url:
        return route.abort()
    if "--live" in sys.argv:
        return route.continue_()
    path = (root / urlsplit(url).path.strip("/")).resolve()
    assert path == root or root in path.parents
    if path.is_dir():
        path /= "index.html"
    mime = "application/javascript" if path.suffix in [".js",".mjs"] else mimetypes.guess_type(path.name)[0]
    return route.fulfill(path=path,content_type=mime or "application/octet-stream")

with sync_playwright() as pw:
    br=(pw.webkit if "--webkit" in sys.argv else pw.firefox).launch()
    c=br.new_context(has_touch=True,reduced_motion="reduce",is_mobile="--webkit" in sys.argv,viewport={"width":390,"height":850})
    c.route("**/*",handle)
    p=c.new_page()
    p.set_default_navigation_timeout(60000)
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.on("response",lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    L=p.locator
    for path in ['/artikkelit/','/kohteet/alicante/','/lomaviikon-saa/','/budjetti/','/','/artikkelit/espanja-maaliskuussa/','/kohteet/']:
        p.goto(base+path)
        p.set_default_timeout(10000)
        for w in [320,390,760,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=850))
            p.evaluate('document.fonts.ready.then(()=>true)')
            p.wait_for_function('document.documentElement.scrollWidth<=innerWidth')
            if w==390:
                for family in ["Newsreader", "Source Sans 3"]:
                    assert p.evaluate("family => [...document.fonts].some(f=>f.family.includes(family) && f.status==='loaded')",family), (family,path)
            if w in (390,1024) and path=='/':
                mobile = w==390
                if mobile:
                    L('.site-menu-toggle').click()
                for summary in L('.site-nav summary').all():
                    summary.focus()
                    summary.press("Enter")
                    assert L(".nav-group[open]").count()==1
                    box=L(".nav-group[open] .nav-list").bounding_box()
                    assert box and 0<=box["x"] and box["x"]+box["width"]<=w
                    # WebKit skips links on Tab when full keyboard access is off.
                    p.keyboard.press("ArrowDown" if "--webkit" in sys.argv else "Tab")
                    assert L(".nav-group[open] a:focus").count()==1
                    p.keyboard.press("Escape")
                    assert not L(".nav-group[open]").count()
                    assert summary.evaluate("e=>document.activeElement===e")
                if mobile:
                    p.keyboard.press("Escape")
                    assert L(".site-menu-toggle").get_attribute("aria-expanded")=="false"
            if w==320:
                L('.site-menu-toggle').click()
                L('.site-nav .trip-tools a').first.wait_for()
                assert L('.site-nav .trip-tools').is_visible()
                assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
                L('.site-menu-toggle').click()
            if w==390 and path=='/artikkelit/':
                query=L('#guide-query')
                query.fill('malaga')
                L('#guide-hits a').first.wait_for()
                assert 'Málagan lentokentältä Fuengirolaan' in L('#guide-hits').inner_text()
                assert L('.guide-search button').evaluate('e=>e.scrollWidth<=e.clientWidth')
                query.fill('lokakuu')
                assert L('#guide-hits a').first.get_attribute('href').endswith('/artikkelit/espanja-lokakuussa/')
                query.press('Enter')
                assert L('#guide-hits a').first.evaluate('e=>document.activeElement===e')
                p.keyboard.press('Escape')
                assert query.input_value()==''
                query.fill('lentokenttä')
                assert L('#guide-hits a').count()>=7
                query.fill('xyzqt')
                assert 'Ei osumia' in L('.guide-search [role=status]').inner_text()
                L('.guide-search button').click()
            if w==390 and path=='/':
                assert L('.comparison-hero img').evaluate('e=>e.naturalWidth>0 && e.src.includes("granadella")')
                L('#comparison-month').select_option('5')
                assert L('#comparison-month').input_value()=='5'
            if w==390 and path in ['/lomaviikon-saa/','/budjetti/']:
                btn=L('.page-hero .page-heading nav a[href^="#"]').first
                assert btn.evaluate("e=>getComputedStyle(e).backgroundColor!=='rgba(0, 0, 0, 0)'")
                btn.click()
                assert p.url.endswith(btn.get_attribute('href'))
            if w==1440:assert L('.trip-tools').is_visible()
            if w==768:
                L('.site-menu-toggle').click()
                L('.site-nav .trip-tools a').first.wait_for()
                p.keyboard.press('Escape')
                assert L('.site-menu-toggle').get_attribute('aria-expanded')=='false'
        print('OK',path,flush=True)
    assert not errors,errors[:5]
    c.close()
    br.close()
