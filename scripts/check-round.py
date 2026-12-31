"""Check airport round trips, pricing and budget without sending events or visiting merchants."""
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
    for rail,slug in enumerate(["alicanten-lentokentalta-torreviejaan","malagan-lentokentalta-fuengirolaan"]):
        c,p=context(br)
        L=p.locator
        url=base+"/artikkelit/"+slug+"/"
        p.goto(url)
        p.set_default_timeout(35000)
        L("#rt-box").wait_for()
        prefix="#ride-" if rail else "#fare-"
        def fill(key,value):L("#"+key).fill(value)
        def compact(id):return "".join(L("#rt-"+id).inner_text().split())
        L(prefix+"onward").fill("12")
        L(prefix+"ticket").fill("7")
        L(prefix+"quote").fill("52")
        L(prefix+"onward").fill("")
        fill("rt-direct","65")
        assert "117,00€" in compact("head"),compact("list")
        L(prefix+"onward").fill("12")
        fill("rt-first","0")
        fill("rt-direct","65")
        assert "40,00€" in compact("head"),compact("list")
        fill("air-time","23:40")
        fill("air-depart","00:55")
        L("#air-next").check()
        fill("flight-time","07:00")
        fill("flight-lead","120")
        fill("flight-arrival","05:05")
        assert "91,00€" in compact("head") and compact("list").count("Eiehdi")==2,compact("list")
        assert "30min" in compact("time")
        for w in [320,390,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=880))
            L("#rt-box").evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.wait_for_timeout(160)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
            if snap and w in [390,1440]:
                L("#rt-box").screenshot(path=snap+str(rail)+"-"+str(w)+".jpg")
        fill("flight-time","01:30")
        fill("flight-arrival","23:15")
        assert "saapumispäivä" in compact("time")
        L("#flight-previous").check()
        assert "15min" in compact("time")
        L("#rt-same").uncheck()
        fill("rt-tickets","16,25")
        assert "42,25€" in compact("head")
        fill("rt-direct","-1")
        assert L("#rt-send").is_hidden()
        fill("rt-direct","65")
        L("#rt-box details summary").click()
        fill("rt-car","34,75")
        assert "34,75€" in compact("head")
        L(prefix+"people").select_option("3")
        assert all(not L("#rt-"+key).input_value() for key in ["tickets","first","direct","car"])
        L(prefix+"ticket").fill("7")
        L(prefix+"onward").fill("12")
        fill("rt-direct","65")
        L(prefix+"quote").fill("50")
        if rail:
            fill("rt-car","100")
            L("#rt-pick").select_option("4")
        else:L("#rt-pick").select_option("1")
        L("#rt-search").click()
        ad=L("#paluuhaku a[rel~=sponsored]" if rail else "#area-rides a[href*='eo_alc_from_torrevieja']")
        if rail:
            assert L("#suora-kyyti a[rel~=sponsored]").get_attribute("target")=="_blank"
        assert ad.get_attribute("target")=="_blank"
        ad.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1400)
        with p.expect_popup() as popup:
            ad.press("Enter")
        popup.value.close()
        p.wait_for_timeout(200)
        name="eo_fue_agp_back" if rail else "eo_alc_from_torrevieja"
        assert any(t.endswith("|"+name) for t in hits) and any(t.endswith("|"+name) for t in seen),(hits,seen)
        L("#rt-kids").select_option("1")
        L("#rt-budget").click()
        L("#loma-app").wait_for()
        assert L("#loma-children").input_value()=="1" and L("#loma-adults").input_value()=="2"
        assert L("#loma-car" if rail else "#loma-transfer").input_value()==("100,00" if rail else "98,00"),L("#loma-plan-note").inner_text()
        for stage in ["round","roundsearch","roundbudget"]:
            assert hits.count("/artikkelit/"+slug+"/|internal|stage-"+stage)==1,hits
        assert not errors,errors
        c.close()
        c,p=context(br,False)
        p.goto(url)
        assert p.locator("#meno-paluu").is_visible() and p.locator("#rt-box").is_hidden()
        assert p.locator("#meno-paluu a[href*=kuljetusvertailu]").is_visible()
        c.close()
        print("OK",slug,flush=True)
    br.close()
