"""Area finder and tracking. Never follow affiliate links."""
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
    c,p=context(br)
    L=p.locator
    for city in ['javea-xabia','alicante','almeria','almerimar','fuengirola']:
        p.set_viewport_size({'width':390,'height':844})
        p.goto(base+'/kohteet/'+city+'/#majoitusalueet')
        L('[data-fit]').wait_for()
        p.wait_for_timeout(350)
        assert L('.stay-fit').evaluate('e=>e.getBoundingClientRect().top<innerHeight && e.getBoundingClientRect().bottom>0'),city
        assert L('#aluehaut a[rel~=sponsored]').count()>=1,city
        p.evaluate("""() => {
          const inputs=[...document.querySelectorAll('[data-fit] input')];
          for(let mask=1;mask<2**inputs.length;mask++){
            inputs.forEach((g,i)=>g.checked=!!(mask&(1<<i)));
            inputs[0].dispatchEvent(new Event('change',{bubbles:true}));
            const cards=[...document.querySelectorAll('[data-fit-score]:not([hidden])')];
            if(cards.length<2||cards.some(c=>!document.querySelector(c.querySelector('a').hash)))throw Error(mask);
          }
        }""")
        L('.fit-top button').click()
        assert L('.fit-results').is_hidden()
        for w in [320,360,390,430,768,1024,1440]:
            p.set_viewport_size({'width':w,'height':860})
            if w==320:
                L('.fit-goals label').nth(1).tap()
                L('.fit-goals label').nth(2).tap()
            assert L('.fit-results').is_visible()
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(city,w)
            assert L('.stay-fit').evaluate("e=>e.scrollWidth<=e.clientWidth+1"),(city,w)
            if os.environ.get('SNAP') and w in [390,1440] and city=='javea-xabia':
                L('.stay-fit').screenshot(path=os.environ['SNAP']+str(w)+'.jpg')
        if city=='javea-xabia':
            assert L('.fit-cards strong').first.inner_text()=='Arenal'
        for link in L('.fit-cards a:visible').all():
            target=link.get_attribute('href')
            link.click()
            p.wait_for_timeout(240)
            assert L(target).is_visible(),(city,target)
        L('.fit-next a').first.click()
        p.wait_for_timeout(240)
        assert L('#aluehaut').evaluate('e=>e.getBoundingClientRect().top<innerHeight'),city
        print(city,'OK',flush=True)
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(base+'/kohteet/javea-xabia/')
    assert p.locator('[data-fit]').is_hidden() and p.locator('#aluehaut a[rel~=sponsored]').first.is_visible()
    c.close()
    print('No JS fallback OK',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
