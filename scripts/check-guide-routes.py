"""Check beach comparison, pricing and budget without sending events or visiting merchants."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
live="--live" in sys.argv
webkit="--webkit" in sys.argv
snap=os.getenv("ENTRY_SNAP")
errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        (hits if req.url.endswith('linkki') else seen).append(req.post_data)
        return route.fulfill(status=204)
    if not req.url.startswith(base+'/') or '/cdn-cgi/' in req.url:return route.abort()
    if live:return route.continue_()
    resource=urlsplit(req.url).path
    if resource not in cache:
        f=(root/resource.strip('/')).resolve()
        if f.is_dir():f=f/'index.html'
        assert root in f.parents and f.is_file(),f
        typ='application/javascript' if f.suffix in ('.js','.mjs') else mimetypes.guess_type(f.name)[0]
        cache[resource]=(f.read_bytes(),typ or 'application/octet-stream')
    data,typ=cache[resource]
    return route.fulfill(body=data,content_type=typ)

def context(br,js=True):
    c=br.new_context(has_touch=True,is_mobile=webkit,java_script_enabled=js,reduced_motion='reduce',viewport={'width':390,'height':844})
    c.route('**/*',handle)
    p=c.new_page()
    p.set_default_timeout(40000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p

slugs=["espanja-tammikuussa","espanja-helmikuussa","espanja-maaliskuussa","espanja-toukokuussa","fuengirola-vai-torrevieja","malagan-lentokentalta-fuengirolaan"]
with sync_playwright() as pw:
    br=(pw.webkit if webkit else pw.firefox).launch()
    for js in (True,False):
        c,p=context(br,js)
        for slug in slugs:
            url=base+"/artikkelit/"+slug+"/"
            p.goto(url,wait_until="domcontentloaded")
            nav=p.locator(".route-options")
            nav.wait_for()
            links=nav.locator("a")
            assert links.count()==2
            for w in ([320,390,768,1366] if js else [375]):
                p.set_viewport_size(dict(width=w,height=820))
                nav.evaluate("n=>n.scrollIntoView({block:'center',behavior:'instant'})")
                p.wait_for_timeout(100)
                assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(slug,w)
                assert links.evaluate_all("as=>as.every(a=>a.scrollWidth<=a.clientWidth+1 && a.clientHeight>=44)"),(slug,w)
                if snap and js and w in [390,1366]:nav.screenshot(path=f"{snap}-{slug}-{w}.jpg")
            if js:
                href=links.last.get_attribute("href")
                if webkit:
                    p.set_viewport_size(dict(width=375,height=810))
                    links.last.tap()
                else:
                    links.first.focus()
                    p.keyboard.press("Tab")
                    assert links.last.evaluate("a=>document.activeElement===a")
                    links.last.press("Enter")
                p.wait_for_url(base+href,wait_until="load")
                p.wait_for_load_state("networkidle")
                if "#" in href:p.locator("#"+href.split("#")[1]).wait_for()
            print(slug,js,"OK",flush=True)
        c.close()
    assert not errors,errors
    br.close()
    print("live" if live else "local","webkit" if webkit else "firefox","OK")
