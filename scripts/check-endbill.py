"""Check Final cost, source prices, partner links and budget transfer without sending events or visiting merchants."""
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
    slugs=['fuengirola-vai-torrevieja', 'almeria-vai-almerimar', 'malaga-vai-alicante', 'javea-vai-denia']
    c,p=context(br)
    L=p.locator
    p.set_default_timeout(16000)
    p.on("dialog",lambda d:d.accept())
    for i,slug in enumerate(slugs):
        path="/artikkelit/"+slug+"/"
        p.goto(base+path+"#loppuhinta")
        L("#end-app").wait_for()
        if i==0:
            L("#pair-nights").fill("5")
            L("#pair-unit").select_option("night")
            L("#bill-stay-0").fill("90")
            L("#bill-fees-0").fill("15")
            L("#end-load").click()
            assert L("#end-stay0").input_value()=="465,00"
        if i==1:
            assert L("#end-stay0").input_value()
        if i==3:
            L("#jd-stay0").fill("580")
            L("#end-load").click()
            assert L("#end-stay0").input_value()=="580,00"
        for w in [320,390,768,1366]:
            p.set_viewport_size({"width":w,"height":812})
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(w,slug)
        L("#end-n0").fill("6")
        L("#end-n1").fill("2")
        L("#end-n2").fill("1")
        for j in [0,1]:
            for key,price in zip(["stay","flight","transfer","local","meal","car","other"],["600" if j else "500","420","30","10","40,25","0","20"]):
                L("#end-"+key+str(j)).fill(price)
        assert not L("#end-send").is_disabled(),L(".end-status").inner_text()
        L("#end-meal0").fill("-1")
        assert L("#end-send").is_disabled()
        L("#end-meal0").fill("")
        assert L("#end-send").is_disabled()
        L("#end-meal0").fill("40,25")
        if snap and i==2:
            for w in [390,1366]:
                p.set_viewport_size({"width":w,"height":850})
                L("#loppuhinta").screenshot(path=snap+str(w)+".jpg")
        p.set_viewport_size({"width":390,"height":844})
        assert "100,00" in L(".end-status").inner_text()
        assert L("#loppuhinta nav a[target=_blank]").count()==2
        L("#end-send").click()
        p.wait_for_url("**/budjetti/**")
        L("#loma-sheet").wait_for()
        for k,price in [("first","1261,75"),("second","1361,75")]:
            result=L("#loma-"+k+"-sum").inner_text()
            assert price in "".join(result.split()),(slug,result)
        assert L("#loma-transfer").input_value()=="40,00"
        assert L("#loma-meal").input_value()=="40,25"
        assert L("#loma-offers [rel~=sponsored]").count()>=1
        assert path+"|internal|stage-endbudget" in hits,hits
        print(slug,"OK",flush=True)
    assert not errors,errors
    br.close()
