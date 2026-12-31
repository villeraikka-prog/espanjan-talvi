"""Check Alicante receipts and budget import without sending events or visiting merchants."""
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
    url=base+"/budjetti/#lomakori"
    c,p=context(br)
    L=p.locator
    p.goto(url)
    p.set_default_timeout(16000)
    buttons=L("[data-basket]")
    buttons.first.wait_for()
    def cents(v):
        return round(float("".join(v.split()).replace("€","").replace(",","."))*100)
    for w in [320,390,768,1024,1440]:
        p.set_viewport_size({"width":w,"height":850})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        if snap and w in [390,1440]: L("#lomakori").screenshot(path=snap+str(w)+".jpg")
    p.set_viewport_size({"width":375,"height":800})
    for i,total in enumerate([120420,206900,273100]):
        row=L(".basket-grid article").nth(i)
        row.locator("summary").click()
        assert sum(map(cents,row.locator("dd").all_text_contents()))==total
        assert cents(row.locator("strong").inner_text())==total
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if i:p.once("dialog",lambda d:d.accept())
        buttons.nth(i).click()
        assert L("#loma-city").input_value()=="alicante"
        assert L("#loma-plan-note a").get_attribute("href")=="#matkahaut"
        assert L("#loma-flights a[rel~=sponsored]:visible").count()>0
        assert L("#loma-majoitushaku a[rel~=sponsored]:visible").count()>0
        assert cents(L("#loma-total").inner_text())==total,L("#loma-total").inner_text()
        assert L("#loma-children").input_value()==("2" if i==1 else "0")
        assert cents(L("#loma-paid").input_value())==0
        assert L("#matkahaut a[data-place=alicante][rel~=sponsored]:not([hidden])").count()>=2
        L("#loma-stay").fill("100,25")
        assert cents(L("#loma-total").inner_text())==total-[54000,84000,145000][i]+10025
    c.close()
    c,p=context(br)
    p.goto(url)
    p.locator("#loma-flight").fill("321")
    p.once("dialog",lambda d:d.dismiss())
    p.locator("[data-basket]").first.click()
    assert p.locator("#loma-flight").input_value()=="321"
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator(".basket-grid article").count()==3
    assert not p.locator("[data-basket]").first.is_visible()
    assert not errors,errors
    print("Basket OK",br.browser_type.name,"live" if live else "local")
    br.close()
