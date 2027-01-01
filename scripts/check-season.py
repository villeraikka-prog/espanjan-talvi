"""Check spring quotes and privacy without sending events or visiting merchants."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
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
    c,p=context(br)
    L=p.locator
    p.set_default_timeout(12000)
    def inspect(selector,name):
        item=L(selector).first
        item.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        p.wait_for_timeout(240)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),name
        if snap:p.screenshot(path=snap+name+".jpg")
    p.goto(base+"/artikkelit/espanja-toukokuussa/")
    L(".mw-weeks a[href$='#kevat-5']").click()
    L("#season-tool").wait_for()
    S=lambda n:L("#season-"+n)
    for m in [3,4,6,5]:
        p.goto(base+"/lomaviikon-saa/#kevat-"+str(m))
        L('[data-month="'+str(m)+'"][aria-pressed=true]').wait_for()
    for w in [320,390,768,1280]:
        p.set_viewport_size(dict(width=w,height=880))
        inspect("#kevat","spring"+str(w))
        assert L("#season-tool .season-data").evaluate_all("""cards=>cards.length===6&&cards.every(b=>
          b.querySelector("i").getBoundingClientRect().width>60 &&
          b.querySelector("strong").getBoundingClientRect().bottom<=b.querySelector("span").getBoundingClientRect().top+1)"""),w
    S("city").select_option("murcia")
    assert "Sisämaassa" in L("#season-tool .season-data").first.inner_text()
    S("city").select_option("alicante")
    S("slot").select_option("last")
    S("low").select_option("25")
    assert "18/24" in L("[data-month='5']").inner_text()
    S("adults").select_option("3")
    S("children").select_option("1")
    S("flight").fill("365,50")
    S("stay").fill("600")
    L("[data-month='4']").click()
    assert S("flight").input_value()==""
    S("flight").fill("400")
    S("stay").fill("499")
    L("[data-month='5']").click()
    assert "66,50" in S("total").inner_text(),S("total").inner_text()
    S("stay").fill("-1")
    assert S("budget").is_hidden()
    S("stay").fill("600")
    S("search").click()
    assert p.url.endswith("#viikko-alicante")
    assert L("#viikko-alicante a[rel~=sponsored]").count()>=3
    S("return").click()
    p.set_viewport_size(dict(width=375,height=810))
    inspect(".season-price","quote")
    S("budget").click()
    L("#loma-app").wait_for()
    assert L("#loma-flight").input_value()=="365,50" and L("#loma-stay").input_value()=="600,00"
    assert L("#loma-nights").input_value()=="6" and L("#loma-adults").input_value()=="3"
    assert "25.5.–31.5." in L("#loma-plan-note").inner_text()
    for stage in ["season","seasonquote","seasoncompare","seasonsearch","seasonbudget"]:
        assert hits.count("/lomaviikon-saa/|internal|stage-"+stage)==(0 if live else 1),hits
    for m,slug,city in [(1,"tammikuussa","malaga"),(2,"helmikuussa","malaga"),(3,"maaliskuussa","alicante"),(4,"huhtikuussa","malaga"),(5,"toukokuussa","alicante"),(6,"kesakuussa","valencia")]:
        p.goto(base+"/artikkelit/espanja-"+slug+"/")
        links=L(".may-evidence nav a" if m==5 else ".mw-window>a")
        assert links.count()==3
        expected=["4/25","9/25","18/24"] if m==5 else links.locator("b").all_text_contents()
        if m==2:
            for width in [320,390,1366]:
                p.set_viewport_size(dict(width=width,height=870))
                inspect("#viikkosaa","feb"+str(width))
            p.set_viewport_size(dict(width=390,height=844))
        links.nth(1).click()
        S("tool").wait_for()
        assert S("mode").input_value()==str(m) and S("city").input_value()==city
        assert S("tool").locator("button:visible .season-data b").all_text_contents()==[v+" vuotta" for v in expected]
        assert "15." in S("title").inner_text()
        if m==2:
            inspect("#kevat","febtool")
            S("flight").fill("450")
            S("stay").fill("690")
            S("mode").select_option("all")
            assert S("stay").input_value()=="690"
            S("mode").select_option("ski")
            assert S("flight").input_value()==""
            S("tool").locator("button:visible").nth(2).click()
            assert "8.3.–14.3." in S("title").inner_text()
            S("children").select_option("2")
            S("flight").fill("735,50")
            S("stay").fill("590")
            S("search").click()
            assert L("#viikko-malaga a[rel~=sponsored]").first.is_visible()
            assert "6 yötä" in S("return").inner_text() and "2 lasta" in S("return").inner_text()
            S("return").click()
            S("budget").click()
            L("#loma-app").wait_for()
            assert "8.3.–14.3." in L("#loma-plan-note").inner_text()
            assert L("#loma-flight").input_value()=="735,50"
    assert not errors,errors
    c,p=context(br,False)
    p.goto(base+"/lomaviikon-saa/#kevat")
    assert p.locator("#season-static .season-data").count()==6
    br.close()
    print("Spring comparison, budget, internal events and fallback OK")
