"""Airport maps, connections and group prices. Intercept all measurement, never visit partner sites."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys,os

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        if '|internal|stage-' in (req.post_data or ''):return route.fulfill(status=204)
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

tor="/artikkelit/alicanten-lentokentalta-torreviejaan/"
fue="/artikkelit/malagan-lentokentalta-fuengirolaan/"

def layout(p):
    for w in (320,360,390,430,768,1024,1440):
        p.set_viewport_size({"width":w,"height":864})
        assert p.evaluate("document.documentElement.scrollWidth <= window.innerWidth"),(p.url,w)
        assert p.evaluate("""()=>{
          const pins=[...document.querySelectorAll('.mile-map a')].map(a=>a.getBoundingClientRect());
          const map=document.querySelector('.mile-map').getBoundingClientRect();
          return pins.every((a,i)=>a.width>=44&&a.height>=44&&a.left>=map.left&&a.right<=map.right&&
            pins.slice(i+1).every(b=>a.right<=b.left||b.right<=a.left||a.bottom<=b.top||b.bottom<=a.top));
        }"""),(p.url,w,"pin dimensions")
    p.set_viewport_size({"width":390,"height":844})

def run(b):
    c,p=context(b,False)
    for path,panels,n in [(tor,"[data-area]",6),(fue,"[data-station]",4)]:
        p.goto(base+path)
        assert p.locator(".mile-layout "+panels+":visible").count()==n
        assert p.locator(".mile-map a").count()==n
    c.close()
    c,p=context(b)
    L=p.locator
    def compact(sel):return ''.join(L(sel).inner_text().split())
    def tap(sel):
        a=L(sel)
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        a.tap()
        p.wait_for_timeout(150)
    def bags():
        tap(".ride-bags summary")
        L("[data-bags]").select_option("3")
        L("[data-seats]").select_option("2")
        L("[data-pram]").check()
        assert "lastenistuimet" in L("#choice-text").inner_text()
        assert all(t in L("[data-request]").inner_text() for t in ("4 personas","3 maletas grandes","2 sillas infantiles","un carrito de bebé"))
    def connection():
        L("#air-time").fill("23:40")
        L("#air-depart").fill("00:35")
        L("#air-delay").select_option("45")
        assert "seuraava päivä" in L("#air-ready").inner_text() and L("#connection-action").is_hidden()
        L("#air-next").check()
        assert "tiukka" in L("#choice-title").inner_text() or "vaihtoaikaa" in L("#choice-title").inner_text()
        assert "10 min" in L("#air-ready").inner_text() and L("#connection-action").is_visible()
        L("#air-delay").select_option("60")
        assert "5 min ennen" in L("#air-ready").inner_text() and L("#connection-action").is_visible()
        L("#air-delay").select_option("30")
        assert L("#connection-action").is_hidden()
    def choice(rail):
        area="Fuengirola" if rail else "Keskusta"
        prefix="#ride-" if rail else "#fare-"
        assert area in L("#choice-area").inner_text()
        assert "lähtöaika" in L("#choice-title").inner_text()
        L(prefix+"onward").fill("0")
        L("#air-time").fill("21:30")
        L("#air-depart").fill("22:30")
        assert "15 min" in L("#choice-text").inner_text()
        if not rail:assert "taksaan" in L("#choice-text").inner_text()
        L(prefix+"quote").fill("4")
        assert "edullisempi" in L("#choice-title").inner_text()
        L("#air-depart").fill("22:29")
        assert "edullisempi" in L("#choice-title").inner_text()
        L(prefix+"quote").fill("55")
        assert "vaihtoaikaa" in L("#choice-title").inner_text()
        L("#air-backup summary").click()
        L("#air-later").fill("23:10")
        assert "myöhempi" in L("#choice-title").inner_text()
        L("#flight-time").fill("07:00")
        L("#flight-lead").fill("120")
        L("#flight-arrival").fill("05:05")
        assert "aikaisempi" in L("#choice-text").inner_text()
        layout(p)
        if os.getenv("D_SNAP"):
            for w in [320,390,1366]:
                p.set_viewport_size({"width":w,"height":920})
                panel=L("#kyytivalinta")
                panel.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.wait_for_timeout(200)
                p.screenshot(path=os.getenv("D_SNAP")+str(w)+str(rail)+".png")
        p.goto(base+(fue if rail else tor))
        L(prefix+"people").wait_for()
    def ads(sel,n):
        hits.clear()
        p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
        assert L(sel).count()==n
        for a in L(sel).all():
            assert "sponsored" in a.get_attribute("rel").split() and a.get_attribute("referrerpolicy")=="no-referrer"
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1200)
            a.tap()
        p.wait_for_timeout(350)
        assert (not hits and not seen if live else len(set(hits))==n and set(hits)<=set(seen)),(hits,seen)
    p.goto(base+tor)
    L("#fare-inputs").wait_for()
    layout(p)
    choice(False)
    assert "46,00€" in compact("#fare-limit")
    L("#fare-people").select_option("4")
    assert "32,00€" in compact("#fare-limit")
    L("#fare-onward").fill("32")
    assert "yhtä paljon" in L("#fare-verdict").inner_text()
    L("#fare-onward").fill("32,01")
    assert "0,01€edullisempi" in compact("#fare-verdict")
    L("#fare-quote").fill("110")
    assert "Kenttätaksi" in compact("#fare-verdict") and "44,00€" in compact("#fare-limit")
    for area in ["playa-del-cura","los-locos","punta-prima","orihuela-costa","la-mata"]:
        tap('.mile-map a[href="#kyyti-'+area+'"]')
        assert L("#kyyti-"+area).is_visible()
        assert L("[data-ride]:visible").count()==2
        assert L("#fare-quote").input_value()==""
    assert L("#fare-onward").input_value()=="" and "32,00€" in compact("#fare-limit")
    L("#fare-quote").fill("25")
    assert "3,00€enemmän" in compact("#fare-limit")
    L("#fare-quote").fill("25,001")
    assert L("#fare-error").is_visible() and L("#fare-limit").is_hidden()
    L("#fare-quote").fill("28")
    assert "saman verran" in L("#fare-limit").inner_text()
    L("#fare-group").check()
    assert L("#fare-ticket").input_value()=="" and L("#fare-limit").is_hidden()
    L("#fare-ticket").fill("20")
    assert "8,00€" in compact("#fare-limit")
    bags()
    tap("#fare-back summary")
    L("#fare-depart").fill("00:10")
    L("#fare-minutes").fill("12")
    assert "edellisenä päivänä klo 23.43" in L("#fare-start").inner_text()
    connection()
    ads("[data-ride]:visible",2)
    p.goto(base+fue)
    L("#ride-form").wait_for()
    layout(p)
    choice(True)
    assert L("#ride-ticket").input_value()=="2,70"
    L("#ride-quote").fill("45")
    assert "39,60€" in compact("#ride-limit")
    L("#ride-onward").fill("39.60")
    assert "saman verran" in L("#ride-delta").inner_text()
    for area,fare in [("boliches","2,70"),("torreblanca","2,05"),("carvajal","2,05")]:
        tap('.mile-map a[href="#juna-'+area+'"]')
        assert L("#juna-"+area).is_visible() and L("#ride-ticket").input_value()==fare
        assert L("#ride-quote").input_value()==L("#ride-onward").input_value()==""
    tap('[data-party=ride] [data-size="4"]')
    tap("#rail-child")
    assert L("#ride-ticket").input_value()=="4,10"
    L("#ride-onward").fill("10")
    assert "14,10€" in compact("#ride-total")
    bags()
    tap("#ride-early summary")
    L("#ride-time").fill("00:10")
    L("#ride-walk").fill("12")
    L("#ride-margin").fill("15")
    assert "edellisenä päivänä klo 23.43" in L("#ride-start").inner_text()
    tap('.mile-map a[href="#juna-centro"]')
    assert L("#ride-ticket").input_value()==L("#ride-time").input_value()==L("#ride-walk").input_value()==""
    tap("#rail-child")
    assert L("#ride-ticket").input_value()=="5,40"
    layout(p)
    connection()
    ads('a[href*="eo_fue_agp_back"],a[href*="agp_c1_ilta"]',2)
    p.goto(base+"/kohteet/fuengirola/#fue-torreblanca")
    tap('a[href$="#juna-torreblanca"]')
    L("#ride-form").wait_for()
    assert L("#juna-torreblanca").is_visible() and L("#ride-ticket").input_value()=="2,05"
    p.goto(base+"/kohteet/denia/")
    ads('a[href*="sub_id=eo_denia"],a[href*="sub_id=eo_den_paluu"]',2)
    assert not errors,errors
    c.close()
    print("PASS: 10 map options, 7 widths, no JS, fares, family, luggage, overnight, link tracking, deep link")

with sync_playwright() as pw:
    print("Testing", "live" if live else "local", "WebKit" if webkit else "Firefox",flush=True)
    b=(pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
