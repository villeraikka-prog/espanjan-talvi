"""Easter dates and intercepted partner links."""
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
    from urllib.parse import parse_qs
    path='/artikkelit/paasiainen-espanjassa/'
    c,p=context(br)
    p.goto(base+path)
    L=p.locator
    form=L('#easter-check')
    form.wait_for()
    out=L('#easter-check output')
    f=L('#easter-check input')
    assert "7 matkapäivää" in out.inner_text()
    for w in [320,360,390,600,768,1024,1440]:
        p.set_viewport_size({'width':w,'height':920})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert L('.easter input,.easter-ads').evaluate_all("els=>els.every(e=>e.scrollWidth<=e.clientWidth+1)"),w
        if w in [390,1440] and os.getenv('EASTER_SHOTS'):
            L('#paivat').screenshot(path=os.environ['EASTER_SHOTS']+str(w)+'.jpg')
    p.set_viewport_size({'width':390,'height':844})
    for start,end,expected in [('03-28','03-28','1 matkapäivä.'),('03-19','03-20','Cartagenassa'),('03-01','04-04','8 matkapäivää'),('04-01','04-06','ulkopuolelle'),('03-24','03-23','ennen saapumista'),('03-24','03-25','Santa Cruz')]:
        f.first.fill('2027-'+start)
        f.last.fill('2027-'+end)
        assert expected in out.inner_text(),out.inner_text()
    p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
    links=L('.easter-ads a[rel~=sponsored]')
    assert links.count()==6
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
    assert len(hits)==len(set(hits))==6,hits
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(base+path)
    assert p.locator('#easter-check').is_hidden() and p.locator('#kaupungit section').count()==4 and p.locator('.easter-ads a').first.is_visible()
    c.close()
    print('Easter QA OK, 7 widths, 6 tracking pairs, static fallback')

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
