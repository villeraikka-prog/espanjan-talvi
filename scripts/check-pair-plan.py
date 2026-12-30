"""Visual regression smoke checks. Block analytics and all off-site requests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes, sys

base = "https://espanjaopas.fi"
root = Path(__file__).resolve().parents[1] / "public"
errors = []

events=[]
def handle(route):
    if route.request.url.startswith(base+"/mittaus/"):
        assert not route.request.headers.get("referer")
        events.append(route.request.post_data)
        return route.fulfill(status=204)
    url = route.request.url
    if not url.startswith(base+"/") or "/cdn-cgi/" in url or "/mittaus/" in url:
        return route.abort()
    if "--live" in sys.argv:
        return route.continue_()
    path = (root / urlsplit(url).path.strip("/")).resolve()
    assert root==path or root in path.parents
    if path.is_dir():
        path /= "index.html"
    mime = "application/javascript" if path.suffix in [".js",".mjs"] else mimetypes.guess_type(path.name)[0]
    return route.fulfill(path=path,content_type=mime or "application/octet-stream")

with sync_playwright() as pw:
    br=(pw.webkit if "--webkit" in sys.argv else pw.firefox).launch()
    c=br.new_context(has_touch=True,reduced_motion="reduce",is_mobile="--webkit" in sys.argv,viewport={"width":390,"height":850})
    c.route("**/*",handle)
    p=c.new_page()
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.on("response",lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    p.set_default_timeout(12000)
    p.set_default_navigation_timeout(55000)
    L=p.locator

    for i,slug in enumerate(["fuengirola-vai-torrevieja","almeria-vai-almerimar"]):
        events.clear()
        path="/artikkelit/"+slug+"/"
        p.goto(base+path)
        rootPlan=L("#matkasuunnitelma")
        buttons=L(".plan-pick button")
        active=L(".booking-plan article:visible")
        buttons.first.wait_for()
        assert active.count()==1
        if i:
            L('#lei-pick input[name=lei0][value="1"]').check()
            L("#lei-form input[name=stay0]").fill('700')
            assert "El Zapillo" in active.inner_text()
            assert "740" in active.inner_text(),active.inner_text()
            L("#lei-form input[name=stay0]").fill('')
            assert "740" not in active.inner_text()
            L("#lei-form button[type=reset]").click()
            L(".booking-plan article:visible [role=status]").get_by_text("Viikon esimerkki",exact=False).wait_for()
        else:
            L("#want-sea").check()
            L("#pair-1").select_option("1")
            assert "Keskusta" in active.inner_text()
            for field in L("#town-bill input").all():field.fill("0")
            L("#bill-fees-0").fill("100")
            L("#bill-fees-1").fill("200")
            assert "100" in active.inner_text(),active.inner_text()
        for w in [320,390,768,1440]:
            p.set_viewport_size(dict(width=w,height=870))
            p.wait_for_timeout(250)
            p.wait_for_function("document.documentElement.scrollWidth<=innerWidth")
            for n in [0,1]:
                buttons.nth(n).click()
                assert buttons.nth(n).get_attribute("aria-pressed")=="true"
                assert active.get_attribute("id")==buttons.nth(n).get_attribute("aria-controls")
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
            if "--photos" in sys.argv and w in [390,1440]:
                rootPlan.screenshot(path=f"../../outputs/gap{i}-{w}.jpg")
        active.locator("[data-favorite]").click()
        assert active.locator("[data-favorite]").get_attribute("aria-pressed")=="true"
        p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
        hotel=L('#plan-almerimar [rel~=sponsored]' if i else '#pair-torrevieja a[rel~=sponsored]:has-text("Expedia")')
        hotel.scroll_into_view_if_needed()
        p.wait_for_timeout(1450)
        hotel.click()
        p.wait_for_timeout(400)
        for stage in ['visit','preferences','calculator','plan','save']:
            assert events.count(path+"|internal|stage-"+stage)==1,events
        assert sum('|Expedia|' in x for x in events)>=2,events
        print(slug,'OK',flush=True)
    assert not errors,errors[:5]
    c.close()
    br.close()
