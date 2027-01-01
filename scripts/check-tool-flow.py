"""Check calculator inputs and return paths without analytics or merchant visits."""
import sys,threading
from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/"public"
class Site(SimpleHTTPRequestHandler):
    extensions_map={**SimpleHTTPRequestHandler.extensions_map,".mjs":"text/javascript"}
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(root),**kwargs)
    def copyfile(self,*args):
        try:super().copyfile(*args)
        except ConnectionError:pass
    def log_message(self,*a):pass
with ThreadingHTTPServer(("127.0.0.1",0),Site) as srv,sync_playwright() as pw:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    base="http://127.0.0.1:"+str(srv.server_port)
    if "--live" in sys.argv: base="https://espanjaopas.fi"
    br=pw.webkit.launch() if "--webkit" in sys.argv else pw.chromium.launch(channel="chrome")
    p=br.new_page(reduced_motion="reduce",has_touch=True)
    p.route("**/*",lambda r:r.continue_() if r.request.url.startswith(base+"/") and "/mittaus/" not in r.request.url and "/cdn-cgi/" not in r.request.url else r.abort())
    errors=[]
    p.on("pageerror",lambda e: errors.append((p.url,str(e))))
    p.on("response",lambda r: errors.append((r.url,r.status)) if r.status>=400 else None)
    p.set_default_timeout(20000)
    L=p.locator
    def focus(scope,field):
        L(scope+" .tool-edit").click()
        assert L(field).evaluate("e=>e===document.activeElement"),(scope,field)
    def widths():
        for w in [320,390,768,1366,390]:
            p.set_viewport_size({"width":w,"height":850})
            p.evaluate("document.fonts.ready.then(()=>true)")
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(p.url,w)
    try:
        p.set_viewport_size({"width":390,"height":850})
        p.goto(base+"/budjetti/?kohde=fuengirola")
        L("#loma-app").wait_for()
        assert L("#loma-numbers").is_hidden()
        focus("#loma-app","#loma-flight")
        L("#loma-flight").fill("250")
        assert "Tähän asti" in L("#loma-quick").text_content()
        L("#loma-stay").fill("-4")
        focus("#loma-app","#loma-stay")
        L("#loma-stay").fill("600")
        assert "850" in L("#loma-total").inner_text()
        focus("#loma-app","#loma-stay")
        L("#loma-nights").fill("0")
        assert L("#loma-majoitushaku").is_hidden() and L("#loma-get-stay").is_hidden()
        L("#loma-nights").fill("6")
        assert "100,00" in L("#loma-quote-reference").inner_text()
        widths()
        print("Budget OK",flush=True)
        p.goto(base+"/espanja-ilman-autoa/")
        L("#wk-rent").fill("-1")
        focus("#autottomuustesti","#wk-rent")
        L("#wk-rent").fill("400")
        focus("#autottomuustesti","#wk-rent")
        L("#air-quotes summary").first.click()
        L("#air-ride").fill("-1")
        L("#air-quotes summary").first.click()
        focus("#air-form","#air-ride")
        L("#air-ride").fill("60")
        L("#air-trip").select_option("different")
        L("#air-back-ticket").fill("-2")
        focus("#air-form","#air-back-ticket")
        L("#air-trip").select_option("one")
        assert L("#air-back-ticket").get_attribute("aria-invalid")!="true"
        widths()
        print("Transfers OK",flush=True)
        p.goto(base+"/lomaviikon-saa/")
        L("#wk-compare").wait_for()
        focus("#wk-compare","#wk-a-0")
        for key in ["a","b"]:
            L("#wk-"+key+"-city").select_option("alicante")
            L("#wk-"+key+"-0").fill("100")
            L("#wk-"+key+"-1").fill("330")
        assert L("#viikko-alicante .week-offer-context a").count()==2
        L("#viikko-alicante .week-offer-context a").last.click()
        assert p.url.endswith("#wk-b-1")
        L("#wk-b-city").select_option("malaga")
        assert L("#wk-review").is_visible()
        assert L("#wk-verdict").get_attribute("data-complete")=="false"
        L("#wk-review").click()
        assert L("#wk-verdict").get_attribute("data-complete")=="true"
        assert L("#viikko-malaga .week-offer-context a").count()==1
        widths()
        print("Weather OK",flush=True)
        p.goto(base+"/artikkelit/fuengirola-vai-torrevieja/")
        L("#end-n0").fill("0")
        focus("#end-app","#end-n0")
        L("#end-n0").fill("7")
        L("#end-stay1").fill("-1")
        focus("#end-app","#end-stay1")
        widths()
        print("Comparison OK",flush=True)
        assert not errors,errors[:5]
    finally:
        br.close()
        srv.shutdown()
