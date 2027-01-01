"""Holiday budget, accommodation limits and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

stages=[];errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        if '|internal|stage-' in (req.post_data or ''):
            stages.append(req.post_data)
            return route.fulfill(status=204)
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


def run(br):
    c,p=context(br)
    L=p.locator
    p.on('dialog',lambda d:d.accept())
    p.goto(base+'/budjetti/')
    L('#loma-app').wait_for()
    assert L('#majoitushaku').count()==1 and L('#majoitushaku').evaluate("e=>e.tagName")=="FORM"
    assert p.evaluate("()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return new Set(ids).size===ids.length}")
    def val(k):return ''.join(L('#loma-'+k).inner_text().split())
    def fill(k,v):L('#loma-'+k).fill(v)
    L("#matkakori>summary").tap()
    def basket(k):return L("#kori-"+k)
    rows=L("#kori-results>div")
    def compact(row):return ''.join(row.inner_text().split())
    assert "125,86€" in compact(rows.first)
    for width in [320,390,768,1366]:
        p.set_viewport_size(dict(width=width,height=930))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        assert L("#matkakori").evaluate("e=>[e,...e.querySelectorAll('div,button')].every(x=>x.scrollWidth<=x.clientWidth+1)")
        if "--basket-shots" in sys.argv and width in [320,1366]:
            L("#matkakori").screenshot(path="../../outputs/cbasket"+str(width)+".jpg")
    p.set_viewport_size(dict(width=390,height=844))
    basket("malaga").fill("270")
    assert "113,86€" in compact(rows.nth(1)) and "125,86€" in compact(rows.first)
    basket("case").select_option(index=3)
    assert basket("limit").input_value()=="3000"
    basket("limit").fill("2 800")
    basket("case").select_option(index=2)
    assert "203,73€" in compact(rows.nth(1)),compact(rows.nth(1))
    basket("mode").select_option(index=1)
    assert rows.count()==0
    basket("car").fill("180,50")
    assert "177,25€" in compact(rows.first)
    basket("nights").fill("90")
    assert rows.count()==0
    basket("case").select_option(index=3)
    assert "29"==basket("nights").input_value()
    basket("limit").fill("100")
    assert "Puuttuu" in compact(rows.last) and L("#kori-results button").count()==0
    basket("limit").fill("3000")
    for i,city in enumerate(["alicante","fuengirola","torrevieja"]):
        rows.nth(i).locator("button").tap()
        assert L("#loma-city").input_value()==city and L("#loma-stay").input_value()==""
        assert L("#loma-offers [rel~=sponsored]").count()>0
        assert compact(rows.nth(i).locator("b")).removeprefix("Enintään") in val("target"),val("target")
    assert "1352,00€" in val("target"),val("target")
    L("[data-holiday=reset]").tap()
    L("#matkakori>summary").tap()
    for kind,price in [('solo','910'),('family','2400'),('pair','1500')]:
        L('[data-holiday="'+kind+'"]').tap()
        assert val('total')==price+',00€',val('total')
    fill('limit','1500')
    assert '30,00€' in val('daily') and '105,00€' in val('ceiling'),val('ceiling')
    fill('paid','0')
    fill('before','0')
    assert '1080,00€' not in val('done')
    L('#loma-prepay').tap()
    assert val('done')=='1080,00€' and val('local')=='420,00€'
    fill('nights','7')
    fill('limit','1499,99')
    assert '89,99€' in val('ceiling')
    fill('nights','91')
    assert not L('#loma-cap').is_visible()
    fill('nights','0')
    assert '/yö' not in val('ceiling')
    fill('nights','')
    fill('limit','800')
    assert '70,00€' in val('ceiling') and not L('#loma-find').is_visible()
    fill('limit','1500')
    fill('paid','')
    fill('stay','')
    assert '630,00€' in val('ceiling') and 'Alustava' not in val('ceiling')
    fill('shop','')
    assert 'Alustava' in val('ceiling')
    fill('shop','15')
    fill('stay','630')
    L('#loma-city').select_option('alicante')
    # Other expenses 870. The old stay amount must not reduce the cap.
    fill('nights','7')
    fill('limit','1510')
    def room(key):return L('#room-'+key)
    def rate():return ''.join(room('rate').inner_text().split())
    assert '91,42€' in rate(),rate()
    room('fees').fill('60')
    room('reserve').fill('90')
    assert '70,00€' in rate()
    room('units').select_option('2')
    assert '35,00€' in rate()
    room('price').fill('35,01')
    assert '0,14' in room('note').inner_text()
    assert '550,14' in room('cost').inner_text()
    room('price').fill('-1')
    assert room('apply').is_hidden()
    room('mode').select_option('all')
    assert not room('price').input_value()
    room('price').fill('490')
    assert 'täsmälleen' in room('note').inner_text()
    room('apply').tap()
    assert L('#loma-stay').input_value()=='550,00'
    assert val('total')=='1420,00€'
    assert '35,00€' in rate()
    fill('nights','0')
    assert room('apply').is_hidden()
    fill('nights','7')
    fill('limit','950')
    assert 'eiriitä' in rate()
    fill('limit','1510')
    room('search').tap()
    assert p.url.endswith('#loma-majoitushaku')
    assert '35,00€' in val('target'),val('target')
    assert all(v in val('target') for v in ['550,00€','2huonetta','60,00€','90,00€']),val('target')
    assert '35,00€' in val('ceiling')
    for key in ['room-quote','room-search']:
        assert stages.count('/budjetti/|internal|stage-'+key)==(0 if live else 1),stages
    L('[data-holiday="pair"]').tap()
    assert not room('price').input_value()
    fill('limit','1500')
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=850))
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
        if '--chrome' in sys.argv and not live and w in (320,1440):
            for key in ['loma-title','loma-app','loma-cap','loma-majoitushaku']:
                L('#'+key).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path='../../outputs/b'+str(w)+key+'.png')
    p.set_viewport_size(dict(width=390,height=844))
    L('#loma-find').tap()
    L('#loma-majoitushaku').wait_for()
    assert '630,00€' in val('target') and 'Alicante' in val('target')
    assert p.url.endswith('#loma-majoitushaku')
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ads=L('#loma-offers [rel~=sponsored]').all()
    assert ads
    hits.clear()
    for a in ads:
        assert 'Mainoslinkki' in a.inner_text()
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        a.tap()
    p.wait_for_timeout(500)
    assert (not hits and not seen if live else len(hits)==len(ads) and set(hits)<=set(seen)),hits
    L('[data-quote=stay]').tap()
    fill('stay','690')
    assert '630,00€' in val('target') and '60,00€' in val('balance')
    assert 'ylittäärajan60,00€' in val('target'),val('target')
    L('[data-holiday=reset]').tap()
    assert not L('#loma-target').is_visible()
    p.goto(base+"/budjetti/?kori=2#matkakori")
    basket("app").wait_for()
    assert basket("children").input_value()=="2" and basket("limit").input_value()=="2800"
    assert "203,73€" in compact(rows.nth(1))
    assert not errors,errors
    c.close()
    print('Budget, mobile, stay cap and partner events OK',len(ads))

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
