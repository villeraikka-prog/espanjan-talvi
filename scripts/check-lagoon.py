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
    br=pw.chromium.launch(channel="chrome",args=["--disable-background-networking"]) if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch()
    url=base+"/artikkelit/torrevieja-vai-los-alcazares/"
    c,p=context(br)
    L=p.locator
    p.goto(url)
    p.set_default_timeout(10000)
    p.on("dialog",lambda d:d.accept())
    L("#pair-tool").wait_for()
    assert L("[rel~=sponsored]").count()==5
    def result():return "".join(L("#shore-result").inner_text().split())
    assert "90,00€" in result() and "4h" in result() and "22,50€" in result(),result()
    for w in [320,375,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=810))
        p.wait_for_timeout(150)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
        assert L(".shore-row,.pair-ads,#pair-tool").evaluate_all("els=>els.every(e=>e.scrollWidth<=e.clientWidth+1)"),w
        if snap and w in [375,1440]:
            for key,sel in [("hero","main"),("calc","#pair-tool"),("photo",".shore-photo"),("ads","#haut")]:
                L(sel).first.evaluate("e=>e.scrollIntoView({behavior:'instant'})")
                p.wait_for_timeout(220)
                p.screenshot(path=f"{snap}{key}{w}.jpg")
    p.set_viewport_size(dict(width=375,height=810))
    for k,v in [("n1","9"),("n0","0"),("n3","13"),("0-1","12,345"),("2-0","-4")]:
        f=L("#shore-"+k)
        old=f.input_value()
        f.fill(v)
        assert L("#pair-transfer").is_disabled(),k
        f.fill(old)
    L("#shore-2-0").fill("5")
    assert "yhtäpaljon" in result()
    L("#shore-0-1").fill("610,00")
    assert "Samahinta" in result()
    L("button[type=reset]").click()
    p.wait_for_timeout(100)
    assert "90,00€" in result()
    for a in L(".pair-ads a").all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1200)
        a.press("Enter")
    p.wait_for_timeout(300)
    for k in ["eo_lag_torre","eo_lag_los","eo-shore-torrevieja","eo-shore-los-alcazares","shore-torre"]:
        assert sum(t.endswith("|"+k) for t in hits)==1 and any(t.endswith("|"+k) for t in seen),(hits,seen)
    L("#shore-n4").fill("1")
    L("#pair-transfer").click()
    L("#loma-app").wait_for()
    def fmt(k):return "".join(L("#loma-"+k).inner_text().split())
    assert L("#loma-children").input_value()=="1"
    assert "710" in fmt("first-sum") and "800" in fmt("second-sum"),(fmt("first-sum"),fmt("second-sum"))
    for k in ["visit","calculator","pair-budget"]:
        assert sum(x.endswith("|stage-"+k) for x in hits)==1,(k,hits)
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator("[rel~=sponsored]:visible").count()==5
    assert p.locator("#pair-tool").is_hidden()
    assert not errors,errors
    br.close()
    print("Beach comparison, budget transfer, all partner events and fallback OK")
