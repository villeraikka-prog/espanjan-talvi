"""Stay maps and tracking. Never follow affiliate links."""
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
        if '|internal|stage-' in (req.post_data or ''):return route.fulfill(status=204)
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
    from urllib.parse import parse_qs,urlsplit
    c,p=context(br)
    L=p.locator
    cities=['malaga','benidorm','torrevieja']
    for slug in cities:
        url=base+'/kohteet/'+slug+'/#majoituskartta'
        p.goto(url)
        L('#sm-target').wait_for()
        p.wait_for_function("document.querySelector('.sm-map img').naturalWidth>0")
        assert L('.sm-pin').count()==3
        for w in [320,360,390,430,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=880))
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),(slug,w)
            assert p.evaluate("Array.from(document.querySelectorAll('.sm-row:has(a)')).filter(x=>x.offsetWidth).every(x=>x.scrollWidth<=x.clientWidth+1)"),(slug,w)
            if os.getenv('SNAP') and w in [320,390,1440]:
                L('#majoituskartta').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=os.environ['SNAP']+slug+str(w)+'.jpg')
        for i in range(3):
            L('#sm-target').select_option(str(i))
            if os.getenv('SNAP') and i==1:
                p.set_viewport_size(dict(width=320,height=880))
                L('#majoituskartta').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=os.environ['SNAP']+slug+'second.jpg')
            assert L('.sm-goal:visible').count()==L('.sm-result:visible').count()==1
            rows=L('.sm-result:visible .sm-row')
            km=[float(x.inner_text().split()[0].replace(',','.')) for x in rows.locator('strong').all()]
            assert rows.nth(km.index(min(km))).locator('a').first.get_attribute('aria-current')=='true',km
            p.set_viewport_size(dict(width=320,height=880))
            for j in range(3):
                pin=L('.sm-pin').nth(j)
                pin.tap()
                row=rows.nth(j)
                assert pin.get_attribute('aria-current')=='true'
                assert row.locator('a').first.get_attribute('aria-current')=='true'
                assert L('.sm-detail').get_attribute('href')==pin.get_attribute('href')
                q=parse_qs(urlsplit(row.locator('a').last.get_attribute('href')).query)
                assert q['travelmode']==['walking'] and q['origin']!=q['destination']
            rows.nth(0).locator('a').first.press('Enter')
            assert L('.sm-pin').first.get_attribute('aria-current')=='true'
        p.set_viewport_size(dict(width=390,height=844))
        if os.getenv('SNAP'):
            L('.sm-info').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.screenshot(path=os.environ['SNAP']+slug+'row.jpg')
        L('.sm-nav a').last.tap()
        p.wait_for_url(url.split('#')[0]+'#stay-pair-title')
        p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
        for a in L('.stay-pair a[rel=sponsored]').all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1450)
            a.tap()
        p.wait_for_timeout(400)
        print(slug,'OK',flush=True)
    assert len(set(hits))==6 and set(hits)<=set(seen),(hits,seen)
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    for slug in cities:
        p.goto(base+'/kohteet/'+slug+'/')
        assert p.locator('.sm-result:visible .sm-row').count()==3 and p.locator('#sm-target').is_hidden()
    c.close()
    print("Three maps, seven widths, 27 routes, six ads and no-JS OK",flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
