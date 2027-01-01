"""Calendar entry points. Block analytics and external requests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

errors=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:return route.fulfill(status=204)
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
    c,p=context(br,False)
    p.goto(base+'/artikkelit/')
    assert p.locator('.spring-grid a:visible').count()==4
    c.close()
    c,p=context(br)
    L=p.locator
    def layout(selector,label):
        block=L(selector)
        block.wait_for()
        for w in [320,360,390,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=850))
            assert block.evaluate("""e=>document.documentElement.scrollWidth<=innerWidth+1 &&
                [...e.querySelectorAll('a')].every(a=>a.scrollWidth<=a.clientWidth+1 && a.getBoundingClientRect().right<=innerWidth+1)"""),(label,w)
            if w in (320,1440) and '--snap' in sys.argv:
                block.scroll_into_view_if_needed()
                block.screenshot(path='../../outputs/'+label+str(w)+'.png')
    p.goto(base+'/artikkelit/')
    layout('.spring-path','spr')
    for term,target in [('huhtikuun sää','espanja-huhtikuussa'),('säätyökalu','lomaviikon-saa'),('kesäkuu merivesi','espanja-kesakuussa'),('kevätloma','espanja-maaliskuussa')]:
        L('#guide-query').fill(term)
        L('#guide-hits a[href*="'+target+'"]').first.wait_for()
    L('#guide-query').fill('')
    L('.spring-route').click()
    p.wait_for_function("document.querySelector('#season-title').textContent.includes('15.4.')")
    assert L('#season-low').input_value()=='22'
    p.goto(base+'/')
    L('#comparison-weeks .week-links').wait_for()
    for m in range(1,13):
        L('#comparison-month').select_option(str(m),force=True)
        for i,k in enumerate(['alku','loppu']):
            assert L('#comparison-weeks a').nth(i).get_attribute('href')==f'/lomaviikon-saa/#kuu-{m}-{k}'
    L('#comparison-month').select_option('4',force=True)
    layout('#comparison-weeks .week-links','homeweeks')
    L('#comparison-weeks a').nth(1).click()
    p.wait_for_function("document.querySelector('#wk-day').value==='24'")
    assert L('#wk-month').input_value()=='4'
    p.goto(base+'/artikkelit/milloin-espanjaan/#saakalenteri?kk=6')
    layout('#year-detail .week-links','annualweeks')
    assert L('#year-detail .week-links a').first.get_attribute('href').endswith('#kuu-6-alku')
    L('#year-detail .week-links a').first.click()
    p.wait_for_function("document.querySelector('#wk-day').value==='1'")
    assert L('#wk-month').input_value()=='6'
    assert not errors,errors
    c.close()
    print('PASS search, static links, 12 months, three presets, six widths')

with sync_playwright() as pw:
    b=pw.webkit.launch() if webkit else pw.chromium.launch(channel="msedge")
    try: run(b)
    finally:b.close()
