"""Indexed entry paths and pages under review, without real telemetry."""
from pathlib import Path
import mimetypes,sys
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/"public"
live="--live" in sys.argv
base="https://espanjaopas.fi" if live else "https://localhost"
paths=["/elinkustannukset/","/artikkelit/hiihtoloma-espanjassa/","/artikkelit/costa-calida-ilman-autoa/","/artikkelit/fuengirola-vai-benidorm/","/artikkelit/espanja-huhtikuussa/","/artikkelit/espanja-kesakuussa/","/artikkelit/malagan-lentokentalta-keskustaan/","/artikkelit/malagan-lentokentalta-marbellaan/","/artikkelit/alicanten-lentokentalta-calpiin/","/artikkelit/alicanten-lentokentalta-benidormiin/","/artikkelit/alicanten-lentokentalta-keskustaan/","/artikkelit/autonvuokraus-espanjassa/","/artikkelit/villajoyosa/","/lomaviikon-saa/","/artikkelit/altea/","/artikkelit/benidorm-vai-torrevieja/"]+["/artikkelit/","/espanjan-halvimmat-lomakohteet/"]
def route(r):
    url=r.request.url
    if not url.startswith(base+"/") or "/mittaus/" in url or "/cdn-cgi/" in url:return r.abort()
    if live:return r.continue_()
    f=(root/url[len(base)+1:].split("?")[0]).resolve()
    if f.is_dir():f=f/"index.html"
    assert root in f.parents and f.is_file(),f
    r.fulfill(body=f.read_bytes(),content_type="application/javascript" if f.suffix in (".js",".mjs") else mimetypes.guess_type(f.name)[0])
with sync_playwright() as pw:
    b=pw.webkit.launch() if "--webkit" in sys.argv else pw.firefox.launch()
    c=b.new_context(reduced_motion="reduce")
    c.route("**/*",route)
    errors=[]
    p=c.new_page()
    p.on("pageerror",lambda e: errors.append(str(e)))
    p.on("response",lambda r:errors.append(r.url) if r.status>=400 else None)
    for path in paths:
        assert p.goto(base+path,timeout=50000).status==200,path
        assert p.locator("main h1").count()==1
        assert p.locator("link[rel=canonical]").get_attribute("href")=="https://espanjaopas.fi"+path
        for width in [320,390,1280]:
            p.set_viewport_size({"width":width,"height":820})
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(path,width)
        assert not errors,errors
    print(len(paths),"pages, mobile and desktop, PASS",flush=True)
    c.close()
    b.close()
