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

with sync_playwright() as pw:
    br=(pw.webkit if webkit else pw.firefox).launch()
    url=base+"/artikkelit/fuengirola-vai-benidorm/"
    c,p=context(br)
    L=p.locator
    p.goto(url)
    p.set_default_timeout(10000)
    p.on("dialog",lambda d:d.accept())
    L("#pair-tool").wait_for()
    assert L("[rel~=sponsored]").count()==8
    for w in [320,375,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=810))
        p.wait_for_timeout(120)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
        assert L(".fb-row,.pair-ads").evaluate_all("els=>els.every(e=>e.scrollWidth<=e.clientWidth+1)"),w
        if snap and w in [375,1440]:
            p.evaluate("window.scrollTo(0,0)")
            p.screenshot(path=f"{snap}-{w}.jpg")
            if w==375:L("#pair-tool").screenshot(path=snap+"-tool.jpg")
    p.set_viewport_size(dict(width=375,height=810))
    assert "Benidorm on 35" in L("#fb-note").inner_text()
    L("#fb-meal1").fill("25")
    assert "yhtä paljon" in L("#fb-note").inner_text()
    L("#fb-meal1").fill("25,10")
    assert "Fuengirola on 0,70" in L("#fb-note").inner_text()
    L("#fb-stay0").fill("-1")
    assert L("#pair-transfer").is_disabled()
    L("#fb-reset").click()
    assert "Benidorm on 35" in L("#fb-note").inner_text()
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ad=L("a[href*='eo_fb_agp']")
    ad.scroll_into_view_if_needed()
    p.wait_for_timeout(1400)
    ad.press("Enter")
    L("#fb-p1").fill("2")
    L("#pair-transfer").click()
    p.wait_for_url("**/budjetti/**")
    L("#loma-app").wait_for()
    def fmt(k):return "".join(L("#loma-"+k).inner_text().split())
    assert L("#loma-children").input_value()=="2"
    assert "1500" in fmt("first-sum") and "1465" in fmt("second-sum"),(fmt("first-sum"),fmt("second-sum"))
    assert any("eo_fb_agp" in x for x in hits) and any("eo_fb_agp" in x for x in seen),(hits,seen)
    for k in ["visit","calculator","pair-budget"]:
        assert sum(x.endswith("|stage-"+k) for x in hits)==1,(k,hits)
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator("[rel~=sponsored]:visible").count()==8
    assert not errors,errors
    br.close()
    print(base if live else "local", "webkit" if webkit else "firefox","OK")
