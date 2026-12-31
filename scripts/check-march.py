"""March weather, hotel quotes and tracking. Never follow affiliate links."""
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
    path='/artikkelit/espanja-maaliskuussa/'
    c,p=context(br,False)
    p.goto(base+path)
    assert p.locator('#maaliskuun-lampotilat tbody tr:visible').count()==4
    assert p.locator('.mar-pair fieldset:visible').count()==0
    assert p.locator('.mar-pair summary:visible').count()==2
    c.close()
    c,p=context(br)
    L=p.locator
    p.goto(base+path)
    L('#mar-help').wait_for()
    assert L('h1').count()==1 and '87/174' in L('#maaliskuun-lampotilat table').inner_text()
    for w in [1440,1024,820,768,430,390,360,320]:
        p.set_viewport_size(dict(width=w,height=880))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('.mar th,.mar td,.mar article,.mar label')].every(e=>e.scrollWidth<=e.clientWidth+1 && e.getBoundingClientRect().right<=innerWidth+1)"),w
        if w in [320,1440] and '--chrome' in sys.argv and not live:
            for name in ['lampotilat','hinta']:
                L('#maaliskuun-'+name).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path='../../outputs/mc'+name+str(w)+'.png')
    print('Layout OK',flush=True)
    # A closed offer must never accrue time, even across a rapid reopen.
    assert not any('eo-mar-' in key or 'eo_march_' in key for key in seen)
    toggle=L('.mar-pair summary').first
    toggle.tap()
    first=L('.mar-pair [rel~=sponsored]').first
    first.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
    # Time both toggles inside the browser, independent of Playwright transport delay.
    toggle.evaluate("""s=>new Promise(resolve=>setTimeout(()=>{
      s.parentElement.open=false;
      s.parentElement.open=true;
      resolve();
    },350))""")
    p.wait_for_timeout(1200)
    assert sum('eo-mar-alicante' in key for key in seen)==1,seen
    L('.mar-pair summary').last.tap()
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    hits.clear()
    for a in L('a[rel~=sponsored]:not(.wm a)').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        a.tap()
    p.wait_for_timeout(500)
    assert len(seen)==len(set(seen))
    commercial=[k for k in hits if "|internal|" not in k]
    assert len(set(commercial))==len(commercial)==11 and set(commercial)<=set(seen),(hits,set(commercial)-set(seen))
    print('Partner events OK',flush=True)
    for city in ['alicante','malaga']:
        if city=='malaga':
            p.goto(base+path)
            L('#mar-help').wait_for()
        card=L('[data-march='+city+']')
        fields=card.locator('input')
        fields.first.fill('-1')
        assert card.locator('[data-next]').is_hidden()
        L('#mar-help button').tap()
        for field,v in zip(fields.all(),['420,25','600','40,50','70','10']):field.fill(v)
        assert '1383,75' in ''.join(card.locator('output').inner_text().split())
        card.locator('[data-next]').tap()
        L('#loma-app').wait_for()
        assert L('#loma-city').input_value()==city
        assert '1383,75' in ''.join(L('#loma-total').inner_text().split())
        assert not p.evaluate("sessionStorage.getItem('eo:march')")
        assert path+'|internal|maaliskuu-'+city in hits
        p.reload()
        L('#loma-app').wait_for()
        assert 'ei saatu' in L('#loma-plan-note').text_content()
    assert not errors,errors
    c.close()
    print('PASS 8 widths, both budget transfers, validation, 11 ads, 2 internal, no JS')

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
