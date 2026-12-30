from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlsplit
import sys,mimetypes,os
root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
def handle(route):
    url=route.request.url
    if not url.startswith(base+"/") or "/mittaus/" in url or "/cdn-cgi/" in url:return route.abort()
    if "--live" in sys.argv:return route.continue_()
    f=(root/urlsplit(url).path.strip("/")).resolve()
    assert root in f.parents
    if f.is_dir():f=f/"index.html"
    typ="application/javascript" if f.suffix in (".mjs",".js") else mimetypes.guess_type(f.name)[0]
    route.fulfill(body=f.read_bytes(),content_type=typ)
with sync_playwright() as pw:
    br=pw.webkit.launch() if "--webkit" in sys.argv else pw.chromium.launch(channel="msedge")
    for w in [390,320,1366,768,360]:
        js=w!=360
        c=br.new_context(has_touch=w<760,is_mobile=w<760,java_script_enabled=js,reduced_motion="reduce",viewport={"width":w,"height":864})
        c.route("**/*",handle)
        p=c.new_page()
        errors=[]
        p.on("pageerror",lambda e:errors.append(str(e)))
        L=p.locator
        for i,path in enumerate(["/kohteet/fuengirola/","/artikkelit/torrevieja-majoitusalueet/"]):
            assert p.goto(base+path+"#sijaintikulut",timeout=80000).status==200
            assert L("main [rel~=sponsored]").count()==[10,3][i]
            assert L(".lc h2").is_visible()
            if not js:
                assert L(".lc form").is_hidden()
                continue
            L(".lc form").wait_for(timeout=9000)
            def fill(k,v):L(".lc [name="+k+"]").fill(v)
            def result():return "".join(L(".lc-result").inner_text().split())
            for key,v in dict(priceA="700",priceB="630",countB="4",fareB="8,00",extraB="20").items():fill(key,v)
            assert all(x in result() for x in ["18,00","682,00","7,43","52,00"]),result()
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(path,w)
            if os.getenv("LC_SNAP") and w!=768:
                L(".lc form").evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.evaluate("window.scrollBy(0,-75)")
                p.wait_for_timeout(240)
                p.screenshot(path=os.getenv("LC_SNAP")+str(w)+"-"+str(i)+".png")
            fill("priceB","648")
            assert "onsama" in result()
            fill("nights","0")
            assert "365" in result()
            fill("nights","30")
            fill("fareB","-1")
            assert L(".lc [aria-invalid=true]").count()==1
            L(".lc button").click()
            assert "Lisäämolemmat" in result()
            if i==0:
                L(".lc-hotels a").first.click()
                L("#fue-boliches .fue-ad").wait_for(state="visible",timeout=4500)
                L(".fue nav a").first.click()
                L("[data-lc-area]:visible").first.click()
                assert L(".lc [name=areaA]").input_value()=="Keskusta"
            assert not errors,errors
        print(w,"OK",flush=True)
        c.close()
    br.close()
