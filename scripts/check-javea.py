from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright

class Site(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(Path(__file__).resolve().parents[1]/"public"),**kwargs)
    def log_message(self,*args): pass

with ThreadingHTTPServer(("127.0.0.1",0),Site) as server,sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    base="http://127.0.0.1:"+str(server.server_port)
    br=pw.chromium.launch(channel='chrome',headless=True)
    c=br.new_context(has_touch=True,is_mobile=True,reduced_motion='reduce',viewport={'width':390,'height':844})
    p=c.new_page();p.set_default_timeout(10000);errors=[];hits=[];seen=[]
    def handle(route):
        req=route.request
        if '/mittaus/' in req.url:
            (hits if req.url.endswith('linkki') else seen).append(req.post_data)
            return route.fulfill(status=204)
        return route.continue_() if req.url.startswith(base+'/') else route.abort()
    c.route('**/*',handle)
    p.on('pageerror',lambda e: errors.append(str(e)))
    path='/kohteet/javea-xabia/'

    L=p.locator
    assert p.goto(base+path,wait_until='domcontentloaded').status==200
    L('#ja-form').wait_for()
    assert L('a[rel=sponsored]').count()==8
    for w in [390,320,360,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=844))
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth"),w
    print('widths OK',flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    result=L('#ja-form output')
    assert '59,00' in result.inner_text()
    L('#ja-n').select_option('4');L('#ja-end').fill('12,50');L('#ja-ride').fill('100')
    assert '130,50' in result.inner_text() and '30,50' in result.inner_text() and 'halvempi' in result.inner_text()
    L('#ja-ride').fill('130.50');assert 'yhtä' in result.inner_text()
    L('#ja-ride').fill('-1');assert 'Tarkista' in result.inner_text()
    L('#ja-form button').tap();p.wait_for_function("document.querySelector('#ja-form output').textContent.includes('59,00')",timeout=3000)
    print('calc OK',flush=True)
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    for a in L('a[rel=sponsored]').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})");p.wait_for_timeout(1250);a.tap()
    p.wait_for_timeout(400)

    assert not errors and len(set(hits))==len(hits)==8 and set(seen)==set(hits) and len(seen)==8
    L('.ja-ad').first.press('Enter');p.wait_for_timeout(300)
    assert len(hits)==9 and len(seen)==8
    for prop,v in [('globalPrivacyControl','true'),('doNotTrack',"'1'")]:
        pp=c.new_page()
        pp.add_init_script(f'Object.defineProperty(navigator,"{prop}",{{get:()=>{v}}})')
        pp.goto(base+path,wait_until='domcontentloaded')
        pp.evaluate("window.addEventListener('click',e=>e.preventDefault())")
        pp.locator('.ja-ad').first.tap();pp.wait_for_timeout(1250)
        assert len(hits)==9 and len(seen)==8
        pp.close()
    print('PASS clicks, views, touch, keyboard, GPC, DNT',flush=True)
    c.close();br.close();server.shutdown()
