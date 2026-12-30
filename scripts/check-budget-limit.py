"""Holiday budget, accommodation limits and tracking. Never follow affiliate links."""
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
    c,p=context(br)
    L=p.locator
    p.on('dialog',lambda d:d.accept())
    p.goto(base+'/budjetti/')
    L('#loma-app').wait_for()
    assert L('#majoitushaku').count()==1 and L('#majoitushaku').evaluate("e=>e.tagName")=="FORM"
    assert p.evaluate("()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return new Set(ids).size===ids.length}")
    def val(k):return ''.join(L('#loma-'+k).inner_text().split())
    def fill(k,v):L('#loma-'+k).fill(v)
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
    assert len(hits)==len(ads) and set(hits)<=set(seen),hits
    L('[data-quote=stay]').tap()
    fill('stay','690')
    assert '630,00€' in val('target') and '60,00€' in val('balance')
    L('[data-holiday=reset]').tap()
    assert not L('#loma-target').is_visible()
    assert not errors,errors
    c.close()
    print('Budget, mobile, stay cap and partner events OK',len(ads))

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
