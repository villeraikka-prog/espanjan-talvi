"""Swimming season and tracking. Never follow affiliate links."""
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
    c,p=context(br)
    L=p.locator
    url=base+'/meriveden-lampotila-espanjassa/'
    p.goto(url+'#rannat')
    L('#sw-a').wait_for()
    def choose(key,v):L('#sw-'+key).select_option(str(v))
    def visible():return L('#sw-cards article:visible')
    assert visible().count()==2
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=864))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert p.evaluate("Array.from(document.querySelectorAll('#sw-year strong')).every(x=>x.scrollWidth<=x.clientWidth+1)"),w
        if os.getenv('SNAP') and w in [390,1440]:
            L('#rannat').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.screenshot(path=os.environ['SNAP']+str(w)+'.jpg')
    print('Seven widths OK',flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    L('#sw-year button').nth(4).tap()
    assert L('#sea-month').input_value()=='5' and 'Toukokuu' in visible().first.inner_text()
    L('#sea-month').select_option('8')
    assert L('#sw-year button').nth(7).get_attribute('aria-pressed')=='true'
    assert 'molemmat' in L('#sw-summary').inner_text()
    L('#sw-year button').nth(8).tap()
    assert 'vain Postiguet' in L('#sw-summary').inner_text()
    choose('min',27)
    assert 'ei ole' in L('#sw-shared').inner_text()
    choose('min',22)
    p.goto(url+'#rannat-javea-xabia')
    p.wait_for_function("document.querySelector('#sw-summary').textContent.includes('Jávean')")
    assert L('#sw-cards a[rel=sponsored]:visible').count()==1
    assert L('#sw-b option:disabled').get_attribute('value')=='4'
    choose('b',0)
    if os.getenv('SNAP'):
        L('#sw-cards').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        p.screenshot(path=os.environ['SNAP']+'cards.jpg')
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    for idx in [1,2,3,4,5,6,0]:
        if idx==0:choose('b',1)
        choose('a',idx)
        assert L('#sw-cards article:visible').first.locator('h3').inner_text().startswith(L('#sw-a option:checked').inner_text().split(' · ')[1])
        a=visible().first.locator('a[rel=sponsored]')
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        a.tap()
    p.wait_for_timeout(600)
    assert len(set(hits))==7 and set(hits)<=set(seen),(hits,seen)
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator('#sw-cards article:visible').count()==7 and p.locator('#kalenteri tbody tr').count()==24
    c.close()
    print('Seven links, month sync, same town, empty season, navigation and no-JS OK',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
