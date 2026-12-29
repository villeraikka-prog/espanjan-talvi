"""Coastal guides and tracking. Never follow affiliate links."""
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
    for slug in ['altea','villajoyosa']:
        url=base+'/artikkelit/'+slug+'/'
        p.goto(url)
        assert L('h1').count()==1 and L('link[rel=canonical]').get_attribute('href')==url
        assert L('main figure img').count()==2
        for w in [320,360,390,430,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=864))
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(slug,w)
            if os.getenv('SNAP') and w in [390,1440]:
                p.screenshot(path=os.environ['SNAP']+slug+str(w)+'.jpg')
        p.set_viewport_size(dict(width=390,height=844))
        L('.cb-plan summary').last.tap()
        assert L('.cb-plan details[open]').count()==2
        L('a[href="#reitti"]').tap()
        p.wait_for_url(url+'#reitti')
        assert L('#reitti li a').count()==3
        L('.cb-side img').scroll_into_view_if_needed()
        p.wait_for_function("Array.from(document.querySelectorAll('main figure img')).every(x=>x.naturalWidth>0)")
        if os.getenv('SNAP'):p.screenshot(path=os.environ['SNAP']+slug+'body.jpg')
        p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
        for a in L('main a[rel~=sponsored]').all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1450)
            a.tap()
        print(slug,'OK',flush=True)
    p.wait_for_timeout(500)
    assert len(set(hits))==4 and set(hits)<=set(seen),(hits,seen)
    p.goto(base+'/kohteet/')
    for term,slug in [('Altea','altea'),('Villajoyosa','villajoyosa'),('La Vila Joiosa','villajoyosa')]:
        L('#destination-search').fill(term)
        L('#directory-suggestion a[href="/artikkelit/'+slug+'/"]').wait_for(timeout=5000)
    L('#destination-region-filter').select_option('costa-del-sol')
    assert L('#directory-suggestion a').count()==0
    assert not errors,errors
    c.close()
    print('Directory, navigation, four ad placements and seven widths OK',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
