"""Local and live Murcia and Cádiz smoke tests. Intercept measurement and all partner navigation."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
import os,sys,json,subprocess
root=Path(__file__).resolve().parents[1]
class Site(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(root/"public"),**kwargs)
    def log_message(self,*args): pass
live="--live" in sys.argv
snap=os.environ.get("WALK_SNAP")
keys=json.loads(subprocess.check_output(["node","--input-type=module","-e",'import {events} from "./scripts/click-pages.mjs"; console.log(JSON.stringify(Object.keys(events)))']))
def test(br,base,city,width,js=True):
    path=f"/kohteet/{city}/"
    murcia=city=="murcia"
    expected=[k for k in keys if k.startswith(path+"|") and "|internal|" not in k]
    mobile=width<760
    c=br.new_context(has_touch=mobile,is_mobile=mobile,java_script_enabled=js,reduced_motion="reduce",viewport={"width":width,"height":864})
    p=c.new_page();p.set_default_timeout(24000);p.set_default_navigation_timeout(75000);errors=[];hits=[];seen=[]
    def intercept(route):
        req=route.request
        if '/mittaus/' in req.url:
            assert req.method=='POST' and 'referer' not in req.headers
            (hits if req.url.endswith('linkki') else seen).append(req.post_data)
            return route.fulfill(status=204)
        if req.url.startswith(base+'/') and not req.url.startswith(base+'/cdn-cgi/'):
            return route.continue_()
        return route.abort()
    c.route('**/*',intercept)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    a=p.goto(base+path,wait_until='domcontentloaded')
    assert a.status==200;print(city,width,"loaded",flush=True);p.wait_for_load_state("networkidle",timeout=55000)
    L=p.locator
    assert L("h1").count()==1 and 'nähtävyydet kartalla' in p.title()
    def size():
        assert not errors,errors
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(width,p.url)
    def shot(target,label):
        if snap and js and width in (320,390,768,1366):
            L(target).first.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.wait_for_timeout(145)
            p.screenshot(path=f"{snap}-{city}-{width}-{label}.png")
    size()
    assert L("main a[rel~=sponsored]").count()==len(expected)==(4 if murcia else 3)
    assert L(".cw-stops details").count()==5
    L(".profile-actions a[href='#"+city+"-paivassa']").click()
    L(".cw-img img").scroll_into_view_if_needed()
    L(".cw-img img").evaluate("e=>e.decode()")
    assert L(".cw-img img").evaluate("e=>e.naturalWidth===1480")
    shot("#kaupunkikartta","map")
    L('.cw-jump a[href="#maksuton-kaynti"]').click()
    assert p.url.endswith('#maksuton-kaynti')
    assert ('Santa Clara' if murcia else 'Teatro Romano') in L('.cw-free h3').inner_text()
    assert 'google.com/maps' in L('.cw-free a').last.get_attribute('href')
    if not murcia:
        assert L('.cw-pick a').first.get_attribute('href')=='https://torretavira.com/reservas'
    shot('#maksuton-kaynti','museum')
    size()
    if not js:
        assert L(".cw-stops details:visible").count()==5 and L(".cw-plans p:visible").count()==4
        assert L(".cw-directions a:visible").count()==(4 if murcia else 5)
        assert L(".night-cost").is_hidden() and L(".night-options article:visible").count()==3
        assert L(".cw-calc").is_hidden() and L(".cw-switch").is_hidden()
        L(".cw-stops summary").last.click()
        assert L(".cw-stops details").last.evaluate("e=>e.open")
        size()
        c.close();print("No JS OK",city,flush=True);return
    assert p.evaluate("""() => {
        const box=document.querySelector('.cw-frame').getBoundingClientRect();
        const pins=Array.from(document.querySelectorAll('.cw-pin'),p=>p.getBoundingClientRect());
        return pins.every((a,i)=>a.left>=box.left && a.right<=box.right && a.top>=box.top && a.bottom<=box.bottom &&
          a.width>=44 && a.height>=44 && pins.slice(i+1).every(b=>
          b.bottom<=a.top || b.top>=a.bottom || b.left>=a.right || b.right<=a.left))
    }"""),(city,width,"touch targets")
    steps=L(".cw-stops details")
    pins=L(".cw-pin")
    def activate(a):
        if mobile: a.tap()
        else: a.press("Space" if a.get_attribute("type")=="checkbox" else "Enter")
    for i in [1,2,4,0,3]:
        activate(pins.nth(i))
        assert L(".cw-stops details[open]").count()==1
        assert steps.nth(i).evaluate("e=>e.open") and pins.nth(i).get_attribute("aria-current")=="step"
        assert p.url.endswith(f"#{city}-piste-{i+1}")
    activate(steps.nth(3).locator("summary"))
    assert not L(".cw-stops details[open]").count()
    activate(steps.nth(3).locator("summary"))
    assert steps.nth(3).evaluate("e=>e.open")
    buttons=L(".cw-switch button")
    def check_route(full):
        assert buttons.nth(-1 if full else 0).get_attribute("aria-pressed")=="true"
        assert L(".cw-pin:visible").count()==L(".cw-stops details:visible").count()==(5 if full else 3)
        assert L(".cw-directions a:visible").count()==(2 if full else 1)
        assert ("Tavira" in L(".cw-directions a:visible").first.get_attribute("href"))==(not murcia and full)
        size()
    def total(n,price):
        assert L("#cw-total").text_content()==f"{n} × {price} € = {n*price} €",L("#cw-total").text_content()
    check_route(True)
    total(1,6 if murcia else 8)
    activate(buttons.first)
    check_route(False)
    assert p.url.endswith("#kaupunkikartta")
    total(1,0)
    assert not L('#cw-church').is_visible() and not L('#cw-extra').is_visible()
    shot("#kaupunkikartta","free")
    if murcia:
        activate(L('[data-route="museum"]'))
        assert p.url.endswith("#santa-clara-kierros")
        assert "Santa" in L(".cw-directions a:visible").first.get_attribute("href")
        assert L("#cw-extra").is_hidden() and L("#cw-church").is_hidden()
        assert L(".cw-plans a[href='#museoreitti']").is_visible()
        activate(pins.nth(1))
        assert "Santa Claran museoon" in steps.nth(1).inner_text()
        total(1,0)
        size()
    if not murcia:
        activate(L('[data-route="three"]'))
        assert L('.cw-pin:visible').count()==4 and L('#cw-church').is_hidden()
        assert 'Tavira' in L('.cw-directions a:visible').first.get_attribute("href")
        total(1,8)
    activate(L('[data-route="half"]'))
    assert L(".cw-pin:visible").count()==L(".cw-stops details:visible").count()==4
    assert L(".cw-directions a:visible").count()==2
    assert L("#cw-extra").is_visible()==murcia
    if murcia: activate(L("#cw-extra"))
    total(1,0)
    L("#cw-people").select_option("6")
    L("#cw-church").select_option("8" if murcia else "12")
    total(6,8 if murcia else 12)
    assert p.evaluate("""() => {
        const people=document.querySelector('#cw-people'), church=document.querySelector('#cw-church');
        const output=document.querySelector('#cw-total');
        for (const n of [1,2,3,4,5,6]) {
          people.value=n; people.dispatchEvent(new Event('change'));
          for (const price of Array.from(church.options,opt=>Number(opt.value))) {
            church.value=price; church.dispatchEvent(new Event('change'));
            if(output.textContent!==n+' × '+price+' € = '+n*price+' €') return false;
          }
        }
        return true;
    }""")
    if murcia:
        activate(L("#cw-extra"))
        assert "kuuden tunnin" in L("#cw-advice").text_content()
    activate(buttons.last)
    check_route(True)
    total(6,18 if murcia else 20)
    activate(L("#cw-extra"))
    total(6,12)
    activate(buttons.first)
    total(6,0)
    activate(buttons.last)
    total(6,12)
    L(".cw-calc a[href^='/budjetti/']").focus()
    assert L(".cw-calc a[href^='/budjetti/']").get_attribute("href")=="/budjetti/?kohde="+city+"#lomabudjetti"
    if murcia:
        activate(L("#cw-extra"))
        activate(L("#cw-evening"))
        total(6,12)
        activate(L("#cw-evening"))
        total(6,18)
        activate(L("#cw-extra"))
    shot("#paluuaika","return")
    if not murcia:
        assert "7 h 40 min" in L("#cw-fit").inner_text(), L(".cw-clock").inner_text()
        for departure,length in [("12:19",0),("12:20",2),("13:20",3),("14:20",4),("17:20",7)]:
            L("#cw-depart").fill(departure)
            assert L("#cw-use").is_visible()==bool(length)
            if length:
                assert str(length)+" tunnin" in L("#cw-use").inner_text()
        L("#cw-arrive").fill("")
        assert L("#cw-use").is_hidden()
        if L("#cw-arrive").evaluate("a=>a.type")=="text":
            L("#cw-arrive").fill("25:10")
            assert L("#cw-use").is_hidden()
            L("#cw-arrive").fill("10.00")
        else:
            L("#cw-arrive").fill("10:00")
        activate(L("#cw-use"))
        assert buttons.last.get_attribute("aria-pressed")=="true"
        assert "NaN" not in L("#paluuaika").inner_text()
        size()
    L("#cw-depart").fill("00:15")
    L("#cw-walk").fill("25")
    assert "edellisenä päivänä klo 23.30" in L("#cw-leave").inner_text()
    L("#cw-buffer").fill("-1")
    assert "240" in L("#cw-leave").inner_text()
    L("#cw-buffer").fill("20")
    shot("#paivan-liput","tickets")
    # Retain the selected admissions for both options. All other inputs are party prices.
    def amount(selector):
        return "".join(L(selector).inner_text().split()).replace("€","")
    if width in (320,390,1366):
        assert amount("#night-amount")=="–"
        for field,val in [("return","20,50"),("food","30"),("bags","8"),("room","90"),("extra","10")]:
            L("#trip-"+field).fill(val)
        assert amount("#day-amount")=="130,50" and amount("#night-amount")=="222,50"
        assert "92,00" in L("#night-diff").inner_text()
        if not murcia:
            L("#night-length").select_option("1")
            assert amount("#night-amount")=="–"
            L("#trip-room").fill("68")
            L("#trip-extra").fill("0")
            assert amount("#night-amount")=="190,50"
            L("#night-length").select_option("2")
            assert amount("#night-amount")=="222,50"
        if murcia:
            L("#trip-origin").select_option(index=1)
            assert L("#trip-return").input_value()=="" and amount("#day-amount")=="–"
            L("#trip-return").fill("38.20")
            assert amount("#day-amount")=="148,20"
            L("#trip-origin").select_option(index=0)
            assert L("#trip-return").input_value()=="20,50"
        L("#trip-extra").fill("-1")
        assert amount("#night-amount")=="–" and L("#trip-extra").get_attribute("aria-invalid")=="true"
        L("#trip-extra").fill("0")
        L("#trip-room").fill("8")
        assert "saman verran" in L("#night-diff").inner_text()
        L("#trip-room").fill("5")
        assert "vähemmän" in L("#night-diff").inner_text()
        L("#trip-room").fill("90")
        L("#trip-extra").fill("10")
        activate(buttons.first)
        assert amount("#day-amount")=="58,50"
        activate(buttons.last)
        assert amount("#day-amount")=="130,50"
        L(".night-rain summary").click()
        assert L(".night-rain p").first.is_visible()
        size()
        if snap:
            L(".night-cost").screenshot(path=f"{snap}-{city}-{width}-night.jpg")
        L(".night-link").click()
        assert p.url.endswith("#majoitusalueet")

    if width in (390,1366):
        activate(buttons.first)
        p.goto(base+path+"#"+city+"-piste-4",wait_until="networkidle")
        p.wait_for_function("document.querySelectorAll('.cw-stops details')[3].open")
        check_route(True)
        p.reload(wait_until="networkidle")
        p.wait_for_function("document.querySelectorAll('.cw-stops details')[3].open")
        # Never open an affiliate network. The browser requests are intercepted above.
        p.evaluate("for (let t of ['click','auxclick']) window.addEventListener(t,e=>e.preventDefault())")
        for a in L("main a[rel~=sponsored]").all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1250)
            if mobile:a.tap()
            else:a.press("Enter")
        p.wait_for_timeout(350)
        paid=[h for h in hits if '|internal|' not in h]
        if live:
            assert not hits and not seen, 'Production should exclude automated traffic'
        else:
            assert sorted(paid)==sorted(expected) and set(expected)==set(seen),(hits,seen,expected)
    size()
    print(city,width,"OK",sum("|internal|" not in k for k in hits),"opens",len(set(seen)),"offers viewed",flush=True)
    c.close()
with ThreadingHTTPServer(("127.0.0.1",0),Site) as srv,sync_playwright() as pw:
    Thread(target=srv.serve_forever,daemon=True).start()
    base="https://espanjaopas.fi" if live else "http://127.0.0.1:"+str(srv.server_port)
    br=pw.webkit.launch() if '--webkit' in sys.argv else pw.chromium.launch(channel='msedge',headless=True,args=['--disable-background-networking'])
    for width in ([390,1366] if "--short" in sys.argv else [320,390,1366,768,1024,360,430]):
        for city in ("cadiz","murcia"): test(br,base,city,width)
    for city in ("cadiz","murcia"): test(br,base,city,360,False)
    srv.shutdown()
    print("All checks passed on",base,flush=True)
    br.close()
