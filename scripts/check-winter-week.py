"""Winter weeks, hotel quotes and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
live="--live" in sys.argv
base="https://espanjaopas.fi" if live else "https://localhost"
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
    p.set_default_timeout(15000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


def run(br):
    for i,month in enumerate(["tammi","helmi"]):
        path="/artikkelit/espanja-"+month+"kuussa/"
        c,p=context(br,False)
        p.goto(base+path)
        assert p.locator(".sun-pair td:visible").count()==6
        assert p.locator('#sun-edit').is_hidden()
        assert p.locator('#viikon-hinta table').is_visible()
        c.close()
        c,p=context(br)
        L=p.locator
        p.goto(base+path)
        L('#sun-edit').wait_for()
        assert L('link[rel=canonical]').get_attribute('href')=='https://espanjaopas.fi'+path
        for w in (320,360,390,430,768,1024,1440):
            p.set_viewport_size(dict(width=w,height=850))
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(month,w)
            bad=p.evaluate("""()=>[...document.querySelectorAll('.sun-pair th,.sun-pair td,.sun-cols article,.sun-week label,.sun-week a')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+1).map(e=>[e.textContent.slice(0,40),e.clientWidth,e.scrollWidth])""")
            assert not bad,(month,w,bad)
        p.set_viewport_size(dict(width=360,height=844))
        if '--chrome' in sys.argv and not live:
            for sel in ['sun-pair','sun-week']:
                L('.'+sel).screenshot(path='../../outputs/'+month+sel+'.png')
        hits.clear()
        p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
        ads=L('.week-prices [rel~=sponsored]')
        assert ads.count()==3
        for a in ads.all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1450)
            a.tap()
        p.wait_for_timeout(350)
        paid=[h for h in hits if '|internal|' not in h]
        assert (not hits and not seen if live else len(set(paid))==3 and set(paid)<=set(seen)),(hits,seen)
        card=L('.sun-cols article').nth(i)
        def price(j,v):card.locator('input').nth(j).fill(v)
        price(0,'-1')
        assert card.locator('a').is_hidden()
        L('#sun-edit button').tap()
        for j,v in enumerate(['420,25','600','40,50','70','10']):price(j,v)
        assert '1383,75' in ''.join(card.locator('output').inner_text().split())
        card.locator('a').tap()
        L('#loma-app').wait_for()
        assert L('#loma-children').input_value()==str(2*i)
        assert L('#loma-meal').input_value()=='40,50'
        assert '1383,75' in ''.join(L('#loma-total').inner_text().split())
        assert not p.evaluate("sessionStorage.getItem('eo:winter-week')")
        assert (not hits if live else path+"|internal|talviviikko-"+str(i) in hits),hits
        L('.trip-tools').wait_for(state="attached")
        p.reload()
        L('#loma-app').wait_for()
        assert 'ei saatu' in L('#loma-plan-note').text_content()
        assert not errors,errors
        c.close()
        print('PASS',month,'7 widths, weather, budget, 3 placements, storage, no JS',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
