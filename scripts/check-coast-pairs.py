"""Costa Blanca and Costa del Sol and intercepted partner links."""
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


def run(br,slug):
    import os
    from urllib.parse import parse_qs
    path='/artikkelit/'+slug+'/'
    hits.clear()
    seen.clear()
    c,p=context(br)
    p.goto(base+path)
    L=p.locator
    form=L('#pair-tool')
    form.wait_for()
    out=L('#pair-tool output')
    rail=slug.startswith('malaga')
    for w in [320,360,390,600,768,1024,1440]:
        p.set_viewport_size({'width':w,'height':920})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert L('.coast input,.pair-ads,.coast select').evaluate_all("els=>els.every(e=>e.scrollWidth<=e.clientWidth+1)"),w
        if w in [390,1440] and os.getenv('PAIR_SHOTS'):
            form.screenshot(path=os.environ['PAIR_SHOTS']+slug[:3]+str(w)+'.jpg')
    p.set_viewport_size({'width':390,'height':844})
    if rail:
        assert 'Fuengirolassa säästät 3 t 16 min' in out.inner_text(),out.inner_text()
        L('.pair-days select').first.select_option('m')
        assert 'Málagassa säästät 44 min' in out.inner_text()
        L('.pair-days select').nth(1).select_option('free')
        L('#minutes').select_option('75')
        assert 'Málagassa säästät 3 t 14 min' in out.inner_text()
    else:
        f=L('#pair-tool input')
        assert 'Benidorm on 5' in out.inner_text()
        f.nth(6).fill('75')
        assert 'Sama hinta' in out.inner_text()
        f.nth(1).fill('110,50')
        assert 'Torrevieja on 3,50' in out.inner_text()
        f.first.fill('0')
        assert 'Tarkista' in out.inner_text()
    L('#pair-tool button').tap()
    p.wait_for_timeout(250)
    assert ('3 t 16 min' if rail else 'Benidorm on 5') in out.inner_text()
    p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
    links=L('.pair-ads a[rel~=sponsored]')
    assert links.count()==4
    for a in links.all():
        q=parse_qs(urlsplit(a.get_attribute('href')).query)
        k=path+('|Expedia|'+q['sid'][0] if 'sid' in q else '|Interhome|'+q['r'][0])
        a.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        a.tap()
        for attempt in range(50):
            p.wait_for_timeout(100)
            if k in hits and k in seen:break
        assert hits.count(k)==1 and seen.count(k)==1,(k,hits,seen)
    assert len(set(hits))==len(hits)==4,hits
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(base+path)
    assert p.locator('#pair-tool').is_hidden() and p.locator('#alueet section').count()==2 and p.locator('.pair-ads a').first.is_visible()
    c.close()
    print(slug,'OK, 7 widths, 4 tracking pairs, static fallback')

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try:
        for slug in ["benidorm-vai-torrevieja","malaga-vai-fuengirola"]:run(b,slug)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
