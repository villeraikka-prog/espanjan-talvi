"""Audit canonical pages locally or with --live. Block external hosts and analytics."""
import json,sys,threading,os
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from xml.etree import ElementTree as ET
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/"public"
class Site(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,".mjs":"text/javascript"}
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root),**kwargs)
    def copyfile(self,*args):
        try:super().copyfile(*args)
        except ConnectionError:pass
    def log_message(self,*a):pass
focus=["/","/artikkelit/espanja-toukokuussa/","/kohteet/alicante/","/budjetti/","/artikkelit/","/kohteet/","/artikkelit/fuengirola-vai-torrevieja/","/lomaviikon-saa/","/artikkelit/alicanten-lentokentalta-torreviejaan/","/minne-espanjaan/"]
paths=[e.text.removeprefix("https://espanjaopas.fi") for e in ET.parse(root/"sitemap.xml").findall(".//{*}loc")]
shots=os.getenv("QA_SNAP")
with ThreadingHTTPServer(("127.0.0.1",0),Site) as srv,sync_playwright() as pw:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    base="http://127.0.0.1:"+str(srv.server_port)
    if "--live" in sys.argv:base="https://espanjaopas.fi"
    br=pw.chromium.launch(channel="chrome",args=["--disable-background-networking"])
    p=br.new_page(reduced_motion="reduce",has_touch=True)
    p.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base+"/") and "/mittaus/" not in r.request.url and "/cdn-cgi/" not in r.request.url else r.abort())
    errors=[]
    p.on("pageerror",lambda e: errors.append((p.url,str(e))))
    p.on("response",lambda r: errors.append((r.url,r.status)) if r.status>=400 else None)
    selected=focus+([] if "--sample" in sys.argv else [v for v in paths if v not in focus])
    for path in selected:
        if "--weather" in sys.argv and path!="/lomaviikon-saa/":continue
        p.set_viewport_size({"width":390,"height":850})
        p.goto(base+path,timeout=90000)
        p.wait_for_timeout(160)
        if path=="/lomaviikon-saa/":
            p.locator("#wk-more").wait_for(state="visible")
            assert 1<=p.locator("#wk-cards article:visible").count()<=2
            hidden=p.locator("#wk-cards article[hidden]").first.get_attribute("id")
            p.evaluate("id=>location.hash=id",hidden)
            p.locator("#"+hidden).wait_for(state="visible")
            assert p.locator("#wk-cards article:visible").count()==4
            p.locator("#wk-more").click()
            p.goto(base+path)
            p.wait_for_load_state("networkidle")
        if path=="/kohteet/":
            p.locator(".directory-density").click()
            assert p.locator(".destination-directory-card__body > p:visible").count()>=48
            p.locator(".directory-density").click()
        if path=="/espanja-ilman-autoa/":
            first=p.locator(".routes tbody tr").first
            assert not first.locator("td").last.is_visible()
            first.locator(".route-expand").click()
            assert first.locator("td").last.is_visible()
            first.locator(".route-expand").click()
            assert not first.locator("td").last.is_visible()
            p.locator("#wk-city").select_option("fuengirola")
            p.locator("#wk-rent").fill("1200")
            action=p.locator(".week-next-price")
            assert action.get_attribute("href")=="#kuljetusvertailu"
            action.click()
            assert p.locator("#air-place").input_value()=="fuengirola"
            assert p.locator(".air-offers [data-ride]:visible").get_attribute("data-ride")=="fuengirola"
            p.locator("#wk-airport").fill("500")
            p.locator("#wk-rent").fill("30")
            action.click()
            assert p.locator("#wk-offers[open] [data-week-ad=agp]").is_visible()
            p.goto(base+path)
            p.wait_for_timeout(160)
        for width in [390,1366,320,768]:
            p.set_viewport_size({"width":width,"height":850})
            info=p.evaluate("""async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));let all=s=>Array.from(document.querySelectorAll(s)).filter(e=>e.checkVisibility() && !e.parentElement.closest("details:not([open]) > :not(summary)"));
            return [document.documentElement.scrollWidth-innerWidth,document.body.scrollHeight,all('main a[rel~=sponsored]').length,all('main :is(button,input,select,summary)').length,all('main :is(button,summary,a)').filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflowX==='hidden').map(e=>e.innerText.slice(0,40)).slice(0,3)]}""")
            if info[0]>1:errors.append((path,width,info[0]))
            print(json.dumps([path,width,*info]),flush=True)
            if shots and path in focus and width in [390,1366]:p.screenshot(path=shots+str(focus.index(path))+"-"+str(width)+".jpg",quality=75)
    br.close()
    srv.shutdown()
    print("Errors",errors)
    assert not errors,errors[:5]
