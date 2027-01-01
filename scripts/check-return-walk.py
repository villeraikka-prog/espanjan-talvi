"""Regression for the two Costa Blanca guides. Never navigate to partners."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
import sys

live = "--live" in sys.argv
class Site(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).resolve().parents[1]/"public"), **kwargs)
    def log_message(self, *args):
        pass

def check(browser, base, slug, distances, offers, js):
    context = browser.new_context(has_touch=True, java_script_enabled=js, reduced_motion="reduce",
        is_mobile=browser.browser_type.name=="webkit",viewport={"width":390,"height":864})
    clicks, views, errors = [], [], []
    def intercept(route):
        req = route.request
        if "/mittaus/" in req.url:
            if "|internal|" not in req.post_data:
                (clicks if req.url.endswith("linkki") else views).append(req.post_data)
            return route.fulfill(status=204)
        if req.url.startswith(base+"/") and "/cdn-cgi/" not in req.url:
            return route.continue_()
        return route.abort()
    context.route("**/*",intercept)
    p = context.new_page()
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.on("response",lambda r: errors.append(r.url) if r.status>=400 else None)
    path = "/kohteet/"+slug+"/"
    assert p.goto(base+path).status==200
    L = p.locator
    assert L("h1").count()==1
    assert L("link[rel=canonical]").get_attribute("href")=="https://espanjaopas.fi"+path
    rows=L(".return-walk li")
    assert rows.count()==len(distances)
    if js:
        L("#rw-time").wait_for()
        for width in [320,360,390,430,768,1024,1366]:
            p.set_viewport_size({"width":width,"height":870})
            assert p.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
                [...document.querySelectorAll('.return-walk,.return-walk li,.rw-settings select,.return-walk a')]
                .every(e=>e.scrollWidth<=e.clientWidth+1&&e.getBoundingClientRect().height>=44)"""),(slug,width)
            if "--snap" in sys.argv and width in [320,1366]:
                L(".return-walk").screenshot(path=f"../../outputs/return-{slug}-{width}.png")
        p.set_viewport_size({"width":390,"height":844})
        for pace in [3,4,5]:
            L("#rw-speed").select_option(str(pace))
            for total in [45,60,90,120,150,180,240]:
                L("#rw-time").select_option(str(total))
                for metres,result in zip(distances,L(".return-walk li p").all_inner_texts()):
                    unit=pace*1000
                    minutes=((metres*12+unit-1)//unit)*5
                    left=total-minutes
                    assert f"noin {minutes} min." in result
                    assert (f"jää {left} min." if left>0 else "ei jää aikaa" if left==0 else f"vähintään {-left} min lisää") in result
        for link in L(".return-walk a").all():
            target=link.get_attribute("href")
            link.tap()
            p.wait_for_url(base+path+target)
            L(target).wait_for()
            if "polku" in target: assert L(target).evaluate("e=>e.open")
        p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
        ads=L("main [rel~=sponsored]")
        assert ads.count()==offers
        for a in ads.all():
            assert "Mainoslinkki" in a.inner_text()
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1600)
            a.tap()
        p.wait_for_timeout(450)
        assert (not clicks and not views if live else len(set(clicks))==offers and set(clicks)==set(views)),(clicks,views)
    else:
        assert L(".rw-settings").is_hidden()
        assert all("4 km/h" in t for t in L(".return-walk li p").all_inner_texts())
    assert not errors,errors
    context.close()
    print("PASS",slug,"interactive" if js else "no JS",flush=True)

with ThreadingHTTPServer(("127.0.0.1",0),Site) as srv, sync_playwright() as pw:
    Thread(target=srv.serve_forever,daemon=True).start()
    base="https://espanjaopas.fi" if live else "http://127.0.0.1:"+str(srv.server_port)
    browser=(pw.webkit if "--webkit" in sys.argv else pw.firefox).launch()
    for js in (False,True):
        check(browser,base,"guardamar-del-segura",[6400,5400,7600],4,js)
        check(browser,base,"denia",[2400,4200],6,js)
    browser.close()
    srv.shutdown()
