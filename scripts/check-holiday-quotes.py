"""Check holiday quotes and savings without sending events or visiting merchants."""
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
    c,p=context(br)
    L=p.locator
    p.on("dialog",lambda d:d.accept())
    p.goto(base+"/budjetti/#lomabudjetti")
    p.set_default_timeout(8000)
    L("#loma-app").wait_for()
    def fmt(k):return "".join(L("#loma-"+k).inner_text().split())
    def save(name):
        L("#loma-store summary").click()
        L("#loma-label").fill(name)
        L("#loma-keep").click()
    for w in [320,375,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=810))
        p.evaluate("document.querySelector('#lomabudjetti').scrollIntoView({behavior:'instant'})")
        p.wait_for_timeout(120)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
        if snap and w in [375,1440]:p.screenshot(path=f"{snap}-{w}.jpg")
    p.set_viewport_size(dict(width=375,height=810))
    for k,n in dict(solo=910,weekend=840,month=3200,beach=2400,family=2400,pair=1500).items():
        L(f"[data-holiday={k}]").click()
        assert fmt("total")==str(n)+",00€",(k,fmt("total"))
        if k=="month":save("Kuukausi")
    L("#loma-city").select_option("alicante")
    for kind in ["flight","stay"]:assert L("#loma-get-"+kind).is_visible(),kind
    assert L("#loma-offers [rel~=sponsored]").count()>=1
    L("#loma-flight").fill("300,25")
    L("#loma-stay").fill("450")
    assert fmt("total")=="1170,25€"
    assert L("#loma-paid").input_value()=="750,25"
    save("Alicante <test>")
    L("#loma-stay").fill("500.15")
    save("Alicante B")
    p.reload()
    L("#loma-library article").first.wait_for()
    assert L("#loma-library article").count()==3
    assert "+50,15" in fmt("library") and "Eivastaavaamatkaa" in fmt("library"),fmt("library")
    if snap:L("#loma-library").screenshot(path=snap+"-list.jpg")
    L("#loma-library article").nth(1).locator("button").first.click()
    assert fmt("total")=="1170,25€"
    assert L("#loma-city").input_value()=="alicante"
    L("#loma-paid").fill("25")
    L("#loma-flight").fill("200")
    assert L("#loma-paid").input_value()=="25"
    for i in range(3):L("#loma-library article").first.locator("button").last.click()
    assert L("#omat-tarjoukset").is_hidden()
    p.evaluate("()=>{Storage.prototype.setItem=()=>{throw Error('disabled')}}")
    save("Estetty")
    assert "ei onnistunut" in L("#loma-feedback").inner_text()
    assert not errors,errors
    assert not any("1170" in x or "<test>" in x for x in hits+seen)
    print(base if live else "local", "webkit" if webkit else "firefox","OK")
    br.close()
