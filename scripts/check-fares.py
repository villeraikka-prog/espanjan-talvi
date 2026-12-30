"""Travel quotes and tracking. Never follow affiliate links."""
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
    c,p=context(br)
    p.on('dialog',lambda dialog:dialog.accept())
    L=p.locator
    def result():
        return ''.join(L('#fare-result').inner_text().split())
    p.goto(base+'/budjetti/#pakettimatka')
    L('#fare-demo').click()
    assert '1280,00€' in result() and '1320,00€' in result() and '680,00€' in result(),result()
    assert L('#fare-links a[rel~=sponsored]').count()==2
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size({'width':w,'height':860})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
        assert L('#fare-app').evaluate("e=>e.scrollWidth<=e.clientWidth+1"),w
        if os.environ.get('SNAP') and w in [390,1440]:
            L('#fare-cities').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.screenshot(path=os.environ['SNAP']+'pack'+str(w)+'.jpg')
    p.set_viewport_size({'width':390,'height':844})
    L('#fare-B-stay').fill('680')
    assert 'yhtäpaljon' in result()
    L('#fare-B-stay').fill('679,99')
    assert '0,01€halvempi' in result()
    L('#fare-save').click()
    L('#fare-normal').click()
    assert L('#fare-A-flight').is_visible()
    L('#fare-package').click()
    assert L('#fare-B-stay').input_value()=='679,99'
    L('#fare-A-stay').fill('600')
    assert 'Ilmaisella' in result()
    L('#fare-A-stay').fill('500')
    assert 'ilmanmajoitustakin' in result()
    L('#fare-clear').click()
    L('#fare-load').click()
    assert L('#fare-A-stay').input_value()=='1280'
    L('#fare-delete').click()
    L('#fare-actions button').first.click()
    assert L('#loma-stay').input_value()=='1280,00'
    assert L('#loma-flight').input_value()=='0,00'
    L('.loma-jumps a[href="#tarjousvertailu"]').click()
    assert L('#fare-A-flight').is_visible()
    L('.loma-jumps a[href="#pakettimatka"]').click()
    assert L('#pakettimatka').is_visible()
    p.goto(base+'/budjetti/#tarjousvertailu')
    p.reload()
    L('#fare-demo').wait_for()
    L('#fare-demo').click()
    assert '1080,00€' in result() and '1100,00€' in result() and '470,00€' in result(),result()
    assert L('#fare-links a[rel~=sponsored]').count()==4
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size({'width':w,'height':860})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
        assert L('#fare-app').evaluate("e=>e.scrollWidth<=e.clientWidth+1"),w
        if os.environ.get('SNAP') and w in [390,1440]:
            L('.fare-grid').screenshot(path=os.environ['SNAP']+str(w)+'.jpg')
    p.set_viewport_size({'width':390,'height':844})
    L('#fare-time summary').click()
    L('#fare-A-hours').fill('11,5')
    L('#fare-B-hours').fill('9')
    assert '8,00€' in result(),result()
    L('#fare-A-flex').fill('20,00')
    assert 'yhtäpaljon' in result(),result()
    L('#fare-A-flex').fill('20,01')
    assert '0,01€halvempi' in result()
    L('#fare-A-flex').fill('-1')
    assert not L('#fare-actions button').count()
    L('#fare-A-flex').fill('0')
    L('#fare-pay summary').click()
    L('#fare-A-paid').fill('100')
    L('#fare-A-due').fill('981')
    assert L('#fare-A-due').get_attribute('aria-invalid')=='true'
    L('#fare-A-due').fill('800')
    assert '180,00€' in result()
    L('#fare-save').click()
    assert 'tallennettu' in L('#fare-message').inner_text()
    p.reload()
    L('#fare-load').click()
    assert L('#fare-A-due').input_value()=='800'
    L('#fare-B-city').select_option('fuengirola')
    assert L('#fare-links a[rel~=sponsored]').count()==2
    p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
    for brand in ['Interhome','Expedia']:
        a=L('#fare-links a[rel~=sponsored]').filter(has_text=brand)
        a.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1450)
        a.tap()
        p.wait_for_timeout(300)
        k='/budjetti/|'+brand+'|tarjous'
        assert hits.count(k)==1 and seen.count(k)==1,(k,hits,seen)
    L('#fare-delete').click()
    L('#fare-actions button').first.click()
    assert L('#loma-city').input_value()=='fuengirola'
    assert L('#loma-flight').input_value()=='400,00'
    assert L('#loma-transfer').input_value()=='50,00'
    assert '1080,00' in ''.join(L('#loma-total').inner_text().split())
    assert '180,00' in L('#loma-local').inner_text()
    L('#fare-clear').click()
    L('#fare-load').click()
    assert not L('#fare-A-flight').input_value()
    assert not errors,errors
    print('Fares, payments, storage, handoff, links and seven widths OK',flush=True)
    c.close()

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
