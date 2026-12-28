"""Costa Blanca comparison and tracking. Never follow affiliate links."""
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
    p.set_default_timeout(15000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


def run(br):
    path='/artikkelit/costa-blanca/'
    c,p=context(br,False)
    p.goto(base+path)
    assert p.locator('[data-cb]:visible').count()==8
    c.close()
    c,p=context(br)
    L=p.locator
    p.goto(base+path+'#kohdevertailu')
    L('.cb-ready').wait_for()
    places=L('[data-place]')
    assert L('[data-cb]:visible').count()==2
    assert places.nth(1).locator('option[value=alicante]').is_disabled()
    places.last.select_option('orihuela-costa')
    assert L('[data-cb]:visible').count()==3
    L('#cb-month').select_option('5')
    assert '21,8' in L('[data-cb=alicante] [data-water]').inner_text()
    topic=L('#cb-topic')
    for w in [1440,1024,810,768,430,390,360,320]:
        p.set_viewport_size(dict(width=w,height=870))
        for mode in ['0','1','2','3','4','5']:
            topic.select_option(mode)
            assert L('[data-topic="'+mode+'"]:visible').count()==3
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.cb-line article, .cb-tools')].every(e=>e.scrollWidth<=e.clientWidth+1)"),(w,mode)
            if w in [320,1440] and mode=='0' and '--chrome' in sys.argv and not live:
                L('#kohdevertailu').evaluate("e=>e.scrollIntoView({behavior:'instant'})")
                p.screenshot(path='../../outputs/dcb'+str(w)+'.png')
    first=L('[data-cb=alicante]')
    assert '1500' in ''.join(first.locator('output').inner_text().split())
    stay=first.locator('[data-cost=stay]')
    stay.fill('500,25')
    assert '129,75' in L('#cb-note').inner_text()
    places.first.select_option('denia')
    assert 'yhtä paljon' in L('#cb-note').inner_text()
    places.first.select_option('alicante')
    assert stay.input_value()=='500,25' and '370,25' in L('#cb-summary').inner_text()
    stay.fill('-3')
    assert stay.get_attribute('aria-invalid')=='true' and 'Tarkista' in first.locator('output').inner_text()
    L('#cb-money button').tap()
    assert stay.input_value()=='630'
    topic.select_option('0')
    places.last.select_option('')
    assert L('[data-cb]:visible').count()==2
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    def check(a):
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1300)
        a.tap()
    check(L('.cb-flight a[rel=sponsored]'))
    for i,city in enumerate(places.first.locator('option').evaluate_all("os=>os.map(o=>o.value)")):
        if i==1: places.first.select_option('benidorm')
        places.nth(1 if i==1 else 0).select_option(city)
        card=L('[data-cb="'+city+'"]')
        card.locator('summary').tap()
        for a in card.locator('a[rel=sponsored]').all():check(a)
    p.wait_for_timeout(450)
    assert len(set(hits))==len(hits)==17 and set(hits)<=set(seen),(len(hits),len(seen),set(hits)-set(seen))
    card.locator('nav a').first.tap()
    L('#kartta-'+city).wait_for()
    assert not errors,errors
    c.close()
    print('PASS 8 destinations, 8 widths, 6 topics, offers, map, no JS, 17 placements')

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
