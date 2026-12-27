"""Winter planner regression. No real partner navigation or production events."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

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
    p.set_default_timeout(35000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p

budget="/budjetti/"
guide="/talvehtiminen-espanjassa/"

def layout(p):
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(p.url,w)
        bad=p.evaluate("""()=>[...document.querySelectorAll('.ws a,.ws table,#winter-summary,.wq-fields,.wq-line,.winter-receipt,.winter-missing,.winter-pay,.pay-grid>div,.winter-actions,.winter-detail,#winter-quick select,.stay-search button')].filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.textContent.slice(0,40)])""")
        assert not bad,(w,bad)
    p.set_viewport_size(dict(width=390,height=844))

def run(b):
    c,p=context(b,False)
    p.goto(base+budget)
    assert '5 200' in p.locator('#wq-trip').inner_text() and p.locator('#winter-quick').is_hidden()
    p.goto(base+guide)
    assert p.locator('.ws-stay a:visible').count()==2 and p.locator('#ws-continue').is_hidden()
    c.close()
    c,p=context(b)
    L=p.locator
    value=lambda key:L("#"+key).input_value()
    compact=lambda sel:''.join(L(sel).inner_text().split())
    def tap(sel):
        a=L(sel)
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        a.tap()
    p.goto(base+budget+"#talven-hinta")
    L("#winter-quick").wait_for()
    layout(p)
    assert compact('#wq-extra')=="3400€"
    L("#wq-rent").fill("-1")
    assert L("#winter-demo").is_disabled() and L(".winter-receipt").is_hidden()
    L("#wq-rent").fill("850")
    L("#wq-months").select_option("1")
    L("#wq-people").select_option("1")
    assert compact("#wq-trip")=="1530€"
    L("#wq-saved").fill("1800,50")
    assert compact("#wq-extra")=="270,5€" and "Säästö" in compact("#wq-label")
    L("#wq-saved").fill("600")
    L("#wq-months").select_option("3")
    L("#wq-people").select_option("2")
    tap("#winter-demo")
    L("#budget-result").wait_for()
    assert "3400€" in compact(".winter-delta") and "4640€" in compact(".winter-pay")
    assert value("insurance")=="300" and value("home-fixed")=="700"
    layout(p)
    L("#deposit").fill("850")
    L("#contingency").fill("10")
    assert L("#budget-result").is_hidden()
    tap("#budget-form button.result-hop")
    assert "3790€" in compact(".winter-pay") and "5490€" in compact(".winter-pay")
    assert "7820€" in compact(".winter-ledger")
    assert L("#budget-form .result-hop").is_hidden()
    p.emulate_media(media="print")
    assert L(".winter-pay").is_visible() and L("#winter-quick").is_hidden()
    p.emulate_media(media="screen")
    tap("#winter-summary button:text('Tallenna tähän selaimeen')")
    p.evaluate("""()=>{ const k="espanjaopas.winter.v1"; const plan=JSON.parse(localStorage.getItem(k)); delete plan.airport; delete plan['alt-airport']; delete plan.origin; localStorage.setItem(k,JSON.stringify(plan)); }""")
    p.goto(base+budget)
    tap("#winter-load")
    assert "3400€" in compact(".winter-delta")
    tap("#winter-delete")
    tap("#budget-form button[type=reset]")
    assert L("#budget-result").is_hidden() and not value("rent")
    p.goto(base+guide+"#talvikohteet")
    L("#ws-continue").wait_for()
    L("#ws-town0").select_option("fuengirola")
    assert L("#ws-output").is_hidden() and "kaksi eri" in L("#ws-error").inner_text()
    L("#ws-town0").select_option("san-pedro-del-pinatar")
    L("#ws-town1").select_option("guardamar-del-segura")
    layout(p)
    L("#ws-town0").select_option("torrevieja")
    L("#ws-town1").select_option("almeria")
    tap("#ws-form summary")
    L("#ws-start").select_option("12")
    L("#ws-rent0").fill("50,999")
    assert L("#ws-output").is_hidden()
    L("#ws-rent0").fill("825,50")
    L("#ws-local0").fill("50")
    L("#ws-transfer0").fill("90")
    L("#ws-rent1").fill("900")
    L("#ws-transfer1").fill("60")
    assert "43,5€" in compact(".ws-summary")
    layout(p)
    hits.clear()
    p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
    for a in L(".ws-stay a").all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(2100)
        a.tap()
    p.wait_for_timeout(400)
    assert len(set(hits))==2 and set(hits)<=set(seen),(hits,seen)
    tap("#ws-continue")
    p.wait_for_url("**/budjetti/#talvikulut")
    L("#wc-apply").wait_for()
    assert guide+"|internal|talvibudjetti" in hits,hits
    assert "825,5€/kk" in compact(".wc-rows") and "Eiannettu" in compact(".wc-rows")
    assert not any("825" in h or "900" in h for h in hits)
    assert p.evaluate("sessionStorage.getItem('espanjaopas.talvikohteet.v1')")==None
    tap("#wc-apply")
    assert value("rent")=="825,5" and value("alt-rent")=="900" and value("alt-transport")=="0"
    assert value("airport")=="90" and value("alt-airport")=="60" and value("stay-months")=="3"
    assert L("#winter-two").is_checked()
    tap("#budget-form button[type=submit]")
    assert "43,5€" in compact(".winter-verdict") and "2716,5€" in compact(".winter-ledger")
    assert L(".winter-missing").is_visible() and "Torrevieja" in compact(".winter-towns")
    layout(p)
    L("#stay-plan").select_option("1")
    assert value("stay-city")=="almeria"
    L("#stay-price").fill("800,25")
    assert "299,25€" in compact("#stay-difference")
    tap("#majoitushaku button[type=submit]")
    assert value("alt-rent")=="800,25" and value("rent")=="825,5"
    assert "Bon255,75€edullisempi" in compact(".winter-verdict")
    tap("#winter-summary button:text('Tallenna tähän selaimeen')")
    p.goto(base+budget)
    tap("#winter-load")
    assert "Almería" in compact(".winter-towns") and value("alt-airport")=="60"
    assert value("alt-rent")=="800,25"
    tap("#winter-delete")
    p.goto(base+guide)
    L("#ws-continue").wait_for()
    tap("#ws-continue")
    L("#wc-apply").wait_for()
    tap("#wc-apply")
    tap("#budget-form button[type=submit]")
    assert "indeksiin" in compact("#winter-summary")
    assert p.url.endswith("#budget-form")
    p.goto(base+guide)
    p.goto(base+budget+"#talvikulut")
    L("#talvikulut").wait_for()
    assert L("#wc-apply").is_hidden()
    assert not errors,errors
    c.close()
    print("PASS: quick costs, cash timing, pair handoff, privacy, two partner paths, A/B rental edits, saved plans, 7 widths, no JS")

with sync_playwright() as pw:
    print("Testing", "live" if live else "local", "WebKit" if webkit else "Chromium" if "--chrome" in sys.argv else "Firefox",flush=True)
    b=pw.chromium.launch(channel="msedge",headless=True) if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
