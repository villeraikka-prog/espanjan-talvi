"""Weather window and tracking. Never follow affiliate links."""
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
    p.set_default_timeout(40000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


def run(br):
    import os
    url=base+'/lomaviikon-saa/'
    c,p=context(br)
    p.goto(url)
    L=p.locator
    L('#wk-tool').wait_for()
    print("Tool ready",flush=True)
    def choose(key,n):L('#wk-'+key).select_option(str(n))
    def bars():return L('#wk-bars').inner_text()
    assert '18/24' in bars() and '21/25' in bars(),bars()
    choose('day',1)
    assert '16 %' in bars() and '72 %' in bars(),bars()
    choose('day',31)
    choose('month',2)
    assert L('#wk-day').input_value()=='28'
    choose('length',14)
    assert L('#wk-need').input_value()=='7'
    choose('month',12)
    choose('day',31)
    assert '13.1.' in L('#wk-title').inner_text()
    choose('high',20)
    assert not L('#wk-results').is_visible() and not L('#viikot').is_visible()
    choose('low',16)
    print('Dates OK',flush=True)
    L('#wk-rain').check()
    for ch in L('#wk-cities input').all():ch.uncheck()
    assert not L('#wk-results').is_visible() and not L('#viikot').is_visible()
    L('#wk-cities input').last.check()
    assert L('#wk-place').input_value()=='valencia' and L('#wk-bars li').count()==1
    choose('range',30)
    picked=L('#wk-best button span').first.inner_text()
    L('#wk-best button').first.tap()
    assert picked in L('#wk-title').inner_text()
    p.goto(url+'#kuu-5')
    p.reload()
    L('#wk-tool').wait_for()
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=864))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert p.evaluate("Array.from(document.querySelectorAll('#wk-tool select')).every(e=>e.getBoundingClientRect().right<=innerWidth+1)")
        if os.getenv('WK_SNAP') and w in [320,390,1440]:
            for key in ['lomasaavertailu','wk-results','viikot','wk-travel']:
                L('#'+key).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=os.environ['WK_SNAP']+str(w)+key+'.png')
    print("Filters, ranking, dates and seven widths OK",flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ads=L('main [rel~=sponsored]').all()
    assert len(ads)==7
    for a in ads:
        assert 'Mainoslinkki' in a.inner_text()
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1400)
        a.tap()
    p.wait_for_timeout(500)
    assert len(hits)==len(set(hits))==7 and set(hits)<=set(seen),(hits,set(hits)-set(seen))
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator('#wk-tool').is_hidden() and p.locator('#toukokuu tbody tr:visible').count()==4
    assert not errors,errors
    c.close()
    print("7 partner events and fallback OK",flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
