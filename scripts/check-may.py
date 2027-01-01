"""May beaches, weekly temperatures and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

flags=[];errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        if req.headers.get('x-guide-open')=='1':flags.append(req.headers.get('x-offer-seen'))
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
    path='/artikkelit/espanja-toukokuussa/'
    c,p=context(br,False)
    p.goto(base+path)
    assert p.locator('#rantakausi tbody tr:visible').count()==3
    assert '/kohteet/alicante/' in p.locator('[data-may-city=alicante]').get_attribute('href')
    c.close()
    c,p=context(br)
    L=p.locator
    p.goto(base+path)
    assert L('h1').count()==1
    assert L('a[href="#rantakausi"]').count()>=1
    for w in [1440,1024,768,430,390,360,320]:
        p.set_viewport_size(dict(width=w,height=850))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('#rantakausi table, .may-trip-choices li')].every(e=>e.getBoundingClientRect().right<=innerWidth && e.scrollWidth<=e.clientWidth+1)"),w
        assert p.evaluate("[...document.querySelectorAll('#rantakausi tr > *')].every(e=>e.scrollWidth<=e.clientWidth+1)"),w
        if w in [320,1440] and '--chrome' in sys.argv and not live:
            L('#rantakausi').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            L('#viikkosaa').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            L('#viikkosaa').screenshot(path='../../outputs/evidence'+str(w)+'.png')
            L('#rantakausi').screenshot(path='../../outputs/cmay'+str(w)+'.png')
    L('#rantakausi summary').tap()
    assert L('#rantakausi details p').first.is_visible()
    L('#mw-limit').select_option('18')
    for city in ['malaga','alicante','torrevieja']:
        L('[data-may-city='+city+']').tap()
        assert L('#mw-place').input_value()==city and L('#mw-limit').input_value()=='18'
        assert L('[data-sp-city]').inner_text().split(' ')[0] in L('[data-may-city='+city+']').inner_text()
    L('#lammitetty-allas summary').last.tap()
    L('#sp-basic').fill('500')
    L('#sp-heated').fill('590')
    assert '30' in L('.sp-cost output').inner_text()
    hits.clear()
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    for a in L('a[rel~=sponsored]').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        a.tap()
    p.wait_for_timeout(500)
    if live:
        assert not flags and not hits and not seen  # production suppresses automated QA
    else:
        assert flags==['1'],flags
        assert len(set(hits))==len(hits)==6 and set(hits)<=set(seen),(hits,seen)
    p.goto(base+'/artikkelit/espanja-kesakuussa/')
    L('a[href$="toukokuussa/#rantakausi"]').tap()
    p.wait_for_url('**/espanja-toukokuussa/#rantakausi')
    weeks=L('.may-evidence nav a').evaluate_all("aa=>aa.map(a=>a.href)")
    assert len(weeks)==3
    for i,link in enumerate(weeks):
        p.goto(link)
        p.wait_for_function("""i=>document.querySelector('#season-mode')?.value==='5'
            && document.querySelector('#season-city').value==='alicante'
            && document.querySelectorAll('button[data-month]')[i]?.getAttribute('aria-pressed')==='true'""",arg=i)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    assert not errors,errors
    c.close()
    print('PASS 7 widths, coast selection, June, pool, no JS, six placements')

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
