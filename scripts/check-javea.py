"""Jávea map, fare comparison and partner events. No telemetry or partner visits."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
origin="https://espanjaopas.fi"
base=origin if "--live" in sys.argv else "https://localhost"
path="/kohteet/javea-xabia/"
live="--live" in sys.argv
webkit="--webkit" in sys.argv
snap=os.getenv("JAVEA_SNAP")
flags=[];stages=[];errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        if 'x-guide-view' in req.headers:flags.append(int(req.headers['x-guide-view']))
        if '|internal|stage-' in (req.post_data or ''):
            stages.append(req.post_data)
            return route.fulfill(status=204)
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

def choices(br):
    c,p=context(br)
    L=p.locator
    assert p.goto(base+path,wait_until="load").status==200
    L('#ja-form').wait_for()
    assert L('link[rel=canonical]').get_attribute('href')==origin+path
    assert 'kartta' in p.title()
    for w in [320,390,768,1440]:
        p.set_viewport_size({"width":w,"height":850})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert L('.jx-options img').evaluate_all("imgs=>imgs.length===3&&imgs.every(i=>i.naturalWidth===720)")
        if snap and w in (390,1440):L('.jx-options').screenshot(path=snap+str(w)+'.jpg')
        for n,title in [(1,'Vanhakaupunki'),(3,'Arenal'),(2,'Satama')]:
            L('.jx-options a[href="#alue-%s"]'%n).click()
            assert L('#alue-%s'%n).is_visible() and L('#jx-advice').inner_text().startswith(title)
    L('.fit-goals label').first.click()
    L('.jx-options a[href="#aluehaut"]').click()
    L('#aluehaut a[rel~=sponsored]').first.evaluate("a=>a.scrollIntoView({block:'center'})")
    p.wait_for_timeout(1750)
    L('#rantamatkat input[name=near]').press('7')
    p.wait_for_timeout(250)
    if not live:assert path+'|internal|stage-calculator' in stages
    L('#ja-ride').fill('87')
    L('#ja-end').fill('11')
    p.wait_for_timeout(350)
    for field,v in zip(['near','far','days','rides'],['780','700','4','20']):
        L('#rantamatkat input[name='+field+']').fill(v)
    out=L('#rantamatkat output')
    assert 'yhtä' in out.inner_text()
    ride=L('[name=rides]')
    ride.fill('19,50')
    assert 'Kauempana säästät 2,00' in out.inner_text()
    ride.fill('21.25')
    assert 'vieressä säästät 5,00' in out.inner_text()
    for width in [320,390,768,1440]:
        p.set_viewport_size({"width":width,"height":850})
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        if snap and width in (320,1440):L('#rantamatkat').screenshot(path=snap+str(width)+'.png')
    ride.fill('')
    assert '20,00' in out.inner_text()
    L('[name=days]').fill('0')
    assert '1–999' in out.inner_text()
    L('#rantamatkat button').click()
    p.wait_for_function("document.querySelector('#rantamatkat output').value.includes('Anna molemmat')")
    if live:assert not stages and not flags and not hits and not seen
    else:assert sorted(stages)==sorted(path+'|internal|stage-'+k for k in ['visit','area','preferences','calculator','prices']),stages
    if not live:assert sum(flags)==3 and any(f&2 for f in flags) and any(f&1 for f in flags),flags
    assert not errors,errors
    c.close()
    hits.clear();seen.clear();stages.clear();flags.clear()
    print('PASS 320–1440, photos, map selection, stay guidance, stages and view flags',flush=True)

def check(br):
    choices(br)
    if '--quick' in sys.argv:return
    c,p=context(br,False)
    assert p.goto(base+path+"#pysakki-saladar",wait_until='load').status==200
    assert p.locator('[data-jm-panel]:visible').count()==12
    assert p.locator('.jm-walk a:visible').count()==44
    assert p.locator('a[rel~=sponsored]:visible').count()==10
    c.close()
    print('No JS: 12 places, 44 walks and all partners OK',flush=True)
    c,p=context(br)
    L=p.locator
    assert p.goto(base+path+"#javea-kartta",wait_until="load").status==200
    L('.jm-on').wait_for()
    L('#ja-form').wait_for()
    assert L('a[rel~=sponsored]').count()==10
    assert L('link[rel=canonical]').get_attribute('href')==origin+path
    assert L('h1').count()==1
    assert L('.jm-chart img').evaluate("e=>e.decode().then(()=>e.naturalWidth)") ==1280
    active=L('[data-jm-panel]:visible')
    select=L('#jm-stop')
    def selected(key):
        assert active.count()==1 and active.get_attribute('id')==key,(key,active.all_text_contents())
        assert L('[data-jm-pin][aria-current]:visible').get_attribute('data-jm-pin')==key
        if key.startswith("pysakki-"):assert select.input_value()==key
    selected('alue-3')
    for w in [390,320,360,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        for mode,n in [('areas',4),('stops',8)]:
            control=L(f'[data-jm-mode="{mode}"]')
            control.tap() if w<600 else control.click()
            assert control.get_attribute('aria-pressed')=='true'
            assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),w
            assert L('[data-jm-pin]:visible').count()==n
            assert L('.jm-chart').evaluate("""e=>{
              const chart=e.getBoundingClientRect();
              const pins=[...e.querySelectorAll('a')].map(a=>a.getBoundingClientRect()).filter(b=>b.width);
              return pins.every((a,i)=>a.width>=43.9 && a.height>=43.9 && a.left>=chart.left && a.right<=chart.right &&
                a.top>=chart.top && a.bottom<=chart.bottom && pins.slice(i+1).every(b=>
                  a.right<=b.left || b.right<=a.left || a.bottom<=b.top || b.bottom<=a.top));
            }"""),(w,mode)
            if snap and w in [320,390,1440]:
                L('.jm').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=f"{snap}-{w}-{mode}.png")
    print('Six widths and marker hit areas OK',flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    for mode in ('areas','stops'):
        L(f'[data-jm-mode="{mode}"]').press('Enter')
        for pin in L('[data-jm-pin]:visible').all():
            key=pin.get_attribute("data-jm-pin")
            pin.evaluate("a=>a.closest('.jm-chart').scrollIntoView({block:'center',behavior:'instant'})")
            pin.tap()
            p.wait_for_function("id=>document.getElementById(id).hidden===false",arg=key,timeout=3500)
            selected(key)
            assert L('#jx-advice').inner_text() not in ('','undefined')
            assert p.url.endswith('#'+key)
            assert active.locator(".jm-walk a").count()==(3 if mode=='areas' else 4)
    select.select_option('pysakki-delfines')
    selected('pysakki-delfines')
    assert "La Grava" in active.locator('li').first.inner_text()
    p.reload(wait_until='load')
    selected('pysakki-delfines')
    L('[data-jm-mode=areas]').press("Enter")
    L('[data-jm-pin=alue-1]').press("Enter")
    selected('alue-1')
    active.locator('.jm-link').first.tap()
    selected('pysakki-silvasol')
    p.go_back()
    p.wait_for_function("document.querySelector('[data-jm-pin][aria-current]').dataset.jmPin==='alue-1'")
    selected('alue-1')
    L('#kavelymatkat a[href="#javea-bussiasema"]').click()
    selected('javea-bussiasema')
    assert '2,9 km' in active.inner_text()
    print('Map, touch, keyboard, links, reload and browser back OK',flush=True)
    result=L('#ja-form output')
    assert '59,00' in result.inner_text()
    L('#ja-n').select_option('4');L('#ja-end').fill('12,50');L('#ja-ride').fill('100')
    assert '130,50' in result.inner_text() and '30,50' in result.inner_text() and 'halvempi' in result.inner_text()
    L('#ja-ride').fill('130.50');assert 'yhtä' in result.inner_text()
    L('#ja-ride').fill('-1');assert 'Tarkista' in result.inner_text()
    L('#ja-form button').tap();p.wait_for_function("document.querySelector('#ja-form output').textContent.includes('59,00')",timeout=3000)
    L('#jr-copy').tap()
    assert L('#jr-alc-outCost').input_value()=='59,00'
    for k,v in [('alc-flight','450'),('alc-backCost','59'),('vlc-flight','390'),('vlc-outCost','90'),('vlc-backCost','88')]:
        L('#jr-'+k).fill(v)
    assert 'yhtä' in L('#jr-result').inner_text()
    L('#jr-vlc-back').select_option(index=1)
    assert L('#jr-result').is_hidden()
    L('#jr-vlc-backCost').fill('-1')
    assert L('#jr-vlc .jr-send').is_hidden()
    L('#jr-vlc-backCost').fill('85,50')
    assert '2,50' in L('#jr-result').inner_text()
    if snap:
        L('.jr').screenshot(path=snap+'-round.png')
    L('#jr-vlc .jr-send').tap()
    L('#loma-app').wait_for(state='visible',timeout=12000)
    assert L('#loma-route').get_attribute('href').endswith('#javea-menopaluu')
    assert L('#loma-transfer').input_value()=='175,50'
    assert L('#loma-flight').input_value()=='390,00'
    assert not p.evaluate("sessionStorage.getItem('espanjaopas.javea.v1')")
    assert not hits if live else hits==[path+'|internal|javea-budget-vlc'],hits
    L('.trip-tools').wait_for(state='attached')
    p.goto(base+path)
    L('#jr-controls').wait_for()
    hits.clear()
    seen.clear()
    print('calc OK',flush=True)
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    for a in L('a[rel=sponsored]').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})");p.wait_for_timeout(1250);a.tap()
    p.wait_for_timeout(400)

    assert not errors,errors
    assert (not hits and not seen) if live else len(set(hits))==len(hits)==10 and set(seen)==set(hits) and len(seen)==10,(errors,hits,seen)
    L('.ja-ad').first.press('Enter');p.wait_for_timeout(300)
    assert (not hits and not seen) if live else len(hits)==11 and len(seen)==10
    if '--chrome' in sys.argv and not live:
        p.evaluate("window.addEventListener('auxclick',e=>e.preventDefault())")
        L('.ja-ad').first.click(button='middle')
        p.wait_for_timeout(400)
        assert len(hits)==12
        hits.pop()
    for prop,v in [('globalPrivacyControl','true'),('doNotTrack',"'1'")]:
        pp=c.new_page()
        pp.add_init_script(f'Object.defineProperty(navigator,"{prop}",{{get:()=>{v}}})')
        pp.goto(base+path,wait_until='domcontentloaded')
        pp.locator('.trip-tools').wait_for(state='attached')
        pp.evaluate("window.addEventListener('click',e=>e.preventDefault())")
        pp.locator('.ja-ad').first.tap();pp.wait_for_timeout(1250)
        assert (not hits and not seen) if live else len(hits)==11 and len(seen)==10
        pp.close()
    assert not errors,errors
    print('PASS clicks, views, touch, keyboard, GPC, DNT',flush=True)
    c.close()

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    br=pw.chromium.launch(channel='msedge') if '--chrome' in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try:check(br)
    finally:br.close()
