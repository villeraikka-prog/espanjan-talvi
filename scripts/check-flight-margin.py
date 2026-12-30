"""Airport return journeys and tracking. Never follow affiliate links."""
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
        if '|internal|stage-calculator' in (req.post_data or ''):return route.fulfill(status=204)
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
    from urllib.parse import parse_qs
    c,p=context(br)
    L=p.locator
    paths=["/artikkelit/alicanten-lentokentalta-benidormiin/","/artikkelit/alicanten-lentokentalta-calpiin/","/artikkelit/alicanten-lentokentalta-keskustaan/","/artikkelit/alicanten-lentokentalta-torreviejaan/","/artikkelit/malagan-lentokentalta-keskustaan/","/artikkelit/malagan-lentokentalta-marbellaan/","/artikkelit/malagan-lentokentalta-fuengirolaan/"]
    for path in ['/','/budjetti/']+paths:
        p.set_viewport_size({'width':390,'height':844})
        p.goto(base+path)
        airport=path in paths
        selector='#paluulento' if airport else '.flight-routes'
        L(selector).wait_for()
        if airport:
            L('#flight-time').fill('06:00')
            L('#flight-lead').fill('120')
            L('#flight-arrival').fill('04:20')
            assert '20 min tavoiteajan jälkeen' in L('#flight-result').inner_text()
            assert L('#flight-options').is_visible()
            L('#flight-arrival').fill('03:35')
            assert '25 min' in L('#flight-result').inner_text()
            assert L('#flight-options').is_hidden()
            L('#flight-time').fill('01:30')
            L('#flight-arrival').fill('23:20')
            assert 'Tarkista päivä' in L('#flight-result').inner_text()
            L('#flight-previous').check()
            assert '10 min' in L('#flight-result').inner_text()
            L('#air-time').fill('21:00')
            L('#air-depart').fill('21:03')
            assert L('#connection-action').is_visible()
        else:
            assert set(L('.flight-routes a').evaluate_all("aa=>aa.map(a=>a.pathname)"))==set(paths)
        for w in [320,360,390,430,768,1024,1440]:
            p.set_viewport_size({'width':w,'height':844})
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(path,w)
            assert L(selector).evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(path,w)
            if os.environ.get('SNAP') and w in [390,1440] and path in ['/',paths[1]]:
                L(selector).screenshot(path=os.environ['SNAP']+('calp' if airport else 'home')+str(w)+'.jpg')
        if L('#paluukyyti').count():
            L('#ride-ticket').fill('8,50')
            L('#ride-onward').fill('3')
            L('#ride-quote').fill('29')
            assert '20,00' in L('#ride-total').inner_text()
            assert '9,00' in L('#ride-delta').inner_text()
            p.set_viewport_size({'width':390,'height':844})
            p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
            a=L('#paluukyyti a[rel~=sponsored]')
            q=parse_qs(urlsplit(a.get_attribute('href')).query)
            assert q['trs']==['617588'] and q['u'][0].endswith('-airport')
            a.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1450)
            a.tap()
            p.wait_for_timeout(300)
            k=path+'|Kiwitaxi|'+q['sub_id'][0]
            assert hits.count(k)==1 and seen.count(k)==1,(k,hits,seen)
        print(path,'OK',flush=True)
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(base+paths[1])
    assert p.locator('#paluulento').is_hidden() and p.locator('#paluukyyti a[rel~=sponsored]').first.is_visible()
    c.close()
    print('Flight margin, quotes, tracking and static fallback OK',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
