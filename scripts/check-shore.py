"""Check Shore choices, booking handoff and private events without sending events or visiting merchants."""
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
    url=base+"/artikkelit/espanja-toukokuussa/#rantavalinta"
    c,p=context(br)
    L=p.locator
    p.goto(url)
    p.set_default_timeout(12000)
    L("#shore-mode").wait_for()
    if snap:
        L('a[href="#rantavalinta"]').first.click()
        p.wait_for_timeout(500)
        p.screenshot(path=snap+"screen.jpg")
    for w in [320,390,768,1024,1440]:
        p.set_viewport_size({"width":w,"height":850})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if snap and w in (320,390,1440):L("#rantavalinta").screenshot(path=snap+str(w)+".jpg")
    p.set_viewport_size({"width":390,"height":850})
    for city in ["malaga","torrevieja","valencia","alicante"]:
        L("#shore-city").select_option(city)
        for mode in ["sun","pool","heat","swim"]:
            L("#shore-mode").select_option(mode)
            assert city in L("#shore-offer").get_attribute("href")
            assert ("toukokuu riittää" if mode in ("sun","pool") else "kumpikaan" if mode=="swim" and city=="malaga" else "kesäkuu") in L("#shore-result").inner_text()
    L("#shore-flex").click()
    L("#shore-kids").click()
    assert "ikärajat" in L("#shore-family").inner_text()
    assert L("#shore-guide").get_attribute("href")=="#lammitetty-allas"
    L("#shore-offer").click()
    p.wait_for_url("**/budjetti/?kohde=alicante#matkahaut")
    assert L("#loma-city").input_value()=="alicante"
    assert L("#matkahaut a[rel~=sponsored]:visible").count()>=1
    p.go_back()
    L("#shore-controls").wait_for()
    assert sum(x.endswith("|stage-shorechoice") for x in hits)==1,hits
    assert sum(x.endswith("|stage-shoresearch") for x in hits)==1,hits
    # Exercise trusted keyboard, repeated and middle-button opens. Intercept
    # navigation after the site listener; the context blocks all external URLs.
    p.evaluate("for(const t of ['click','auxclick'])window.addEventListener(t,e=>e.preventDefault())")
    ad=L('main a[rel~=sponsored]').first
    hits.clear()
    ad.press("Enter")
    ad.click(modifiers=["Control"])
    ad.click(button="middle")
    p.wait_for_timeout(450)
    assert len(hits)==3 and len(set(hits))==1 and "|internal|" not in hits[0],hits
    c.close()
    hits.clear()
    c,p=context(br)
    p.add_init_script("Object.defineProperty(navigator,'globalPrivacyControl',{value:true})")
    p.goto(url)
    p.locator("#shore-kids").click()
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    p.locator("main a[rel~=sponsored]").first.press("Enter")
    p.wait_for_timeout(300)
    assert not hits,hits
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator("[data-shore]:visible").count()==4
    assert not errors,errors
    print("Shore OK",br.browser_type.name,"live" if live else "local")
    br.close()
