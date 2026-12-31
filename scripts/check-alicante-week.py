"""Check Alicante itineraries, stays and transport without sending events or visiting merchants."""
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
    url=base+"/kohteet/alicante/#tekemista"
    c,p=context(br)
    p.goto(url)
    L=p.locator
    p.set_default_timeout(12000)
    accept=True
    p.on("dialog",lambda d:d.accept() if accept else d.dismiss())
    for w,n in [(320,3),(390,5),(768,7),(1366,3)]:
        p.set_viewport_size({"width":w,"height":850})
        L(f"[data-length='{n}']").click()
        rows=L(".alc-week li:visible")
        assert rows.count()==n and "Lähtöaamu" in rows.last.inner_text()
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if snap and w in (390,1366):L(".alc-week").screenshot(path=snap+str(w)+".jpg")
        L("#alc-duration").click()
        assert L("#alc-nights").input_value()==str(n-1)
        assert L("#alc-nights").is_visible()
        L("#alc-A-0").fill("100")
        L("#alc-B-0").fill("110")
        L("#alc-A-2").fill("40")
        txt=L("#alc-answer").inner_text()
        assert ("säästää" in txt and ("yhtä paljon" in txt if n==5 else "halvempi" in txt)),txt
        assert L("#aluehaut a[rel~=sponsored][target=_blank]").count()==2
    accept=False
    L("[data-length='7']").click()
    L("#alc-duration").click()
    assert L("#alc-nights").input_value()=="2"
    assert L("#alc-A-0").input_value()=="100"
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator(".alc-week li:visible").count()==7
    assert not errors,errors
    br.close()
    print("Alicante week OK",br.browser_type.name,"live" if live else "local")
