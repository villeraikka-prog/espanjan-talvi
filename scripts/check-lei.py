"""Almería & Almerimar maps, calculators and partner events. No telemetry or partner visits."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv
snap=os.getenv("LEI_SNAP")
errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        if "|internal|" in req.post_data and not live:return route.fulfill(status=204)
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

def check(br,town,count):
    path=f"/kohteet/{town}/"
    c,p=context(br,False)
    assert p.goto(base+path+"#alue-3",wait_until='load').status==200
    assert p.locator('.lw article:visible').count()==3
    assert p.locator('[data-route] a:visible').count()==9
    assert p.locator('[data-calc]:visible').count()==0
    p.locator('.lw-offers summary').click()
    assert p.locator('a[rel~=sponsored]:visible').count()==count
    c.close()
    print(town,'No JS OK',flush=True)
    c,p=context(br)
    L=p.locator
    assert p.goto(base+path+"#alue-3",wait_until="load").status==200
    L('.lw-ready').wait_for()
    assert L('a[rel~=sponsored]').count()==count
    assert L('link[rel=canonical]').get_attribute('href')=='https://espanjaopas.fi'+path
    assert L('h1').count()==1
    assert L('.lw-map img').evaluate("e=>e.decode().then(()=>e.naturalWidth)")==1480
    assert L('.lw article:visible').get_attribute('id')=='alue-3'
    L('.lw-offers summary').tap()
    for w in [390,320,360,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),w
        assert p.evaluate("""[...document.querySelectorAll('.lw button,.lw-pin,.lei form input,.lw .mar-menor-walks a,.lw-air .lei-ad')].every(e=>{
           const b=e.getBoundingClientRect();
           return !b.width || (b.left>=-1 && b.right<=innerWidth+1 && (e.matches('.lw-pin') || b.height>=43.9));
        })"""),w
        if snap and w in [320,390,1440]:
            for sel in ['#aluekartta','#talvikulut','.lw-air form']:
                L(sel).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=f"{snap}-{town}-{w}-{sel[1:6]}.png")
    print(town,'six widths OK',flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    paths=set()
    for i,tab in enumerate(L('.lw-switch button').all(),1):
        tab.tap()
        assert L('.lw article:visible').get_attribute('id')=='alue-'+str(i)
        assert p.url.endswith('#alue-'+str(i))
        for row in L('.lw article:visible [data-route]').all():
            row.locator('button').tap()
            points=row.get_attribute('data-route')
            assert L('.lw-map polyline').first.get_attribute('points')==points
            assert row.locator('a').is_visible()
            assert L('[data-route] a:visible').count()==1
            paths.add(points)
    assert len(paths)==9
    L('.lw-pin').first.tap()
    assert L('#alue-1').is_visible()
    L('.lw-zoom').tap()
    assert L('.lw-pin:visible').count()==1
    assert L('.lw-frame').bounding_box()['width']>L('.lw-map').bounding_box()['width']
    for i,tab in enumerate(L('.lw-switch button').all(),1):
        tab.tap()
        for row in L('.lw article:visible [data-route]').all():
            row.locator("button").tap()
            if snap and i==1 and row.locator("button").inner_text().startswith(("Covirán","Kauppahalli")):
                L('#aluekartta').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=f"{snap}-{town}-close.png")
            assert L('.lw-map').evaluate("""map=>{
                const rect=map.getBoundingClientRect();
                return ['.lw-pin:not([hidden])','circle'].every(sel=>{
                    const b=map.querySelector(sel).getBoundingClientRect();
                    return b.left>=rect.left && b.right<=rect.right && b.top>=rect.top && b.bottom<=rect.bottom;
                })
            }"""),(town,i,row.inner_text())
    L('.lw-zoom').tap()
    assert L('.lw-pin:visible').count()==3
    L('.lw-switch button').first.press('Enter')
    assert L('#alue-1').is_visible()
    p.evaluate("location.hash='alue-2'")
    L('#alue-2').wait_for()
    stay=L('[data-calc=stay]')
    result=stay.locator('[role=status]')
    stay.locator('[data-example]').tap()
    assert '10,00' in result.inner_text() and 'esimerkki' in result.inner_text(),result.inner_text()
    stay.locator('button[type=reset]').tap()
    stay.locator('[data-example]').wait_for()
    for i,v in enumerate(['800,25','840','','50','10.25','','30','20']):
        if v:stay.locator('input').nth(i).fill(v)
    assert '10,00' in result.inner_text(),result.inner_text()
    stay.locator('input').nth(7).fill('30')
    assert 'yhtä' in result.inner_text()
    stay.locator('input').nth(2).fill('-1')
    assert 'Tarkista' in result.inner_text()
    stay.locator('input').nth(2).fill('0')
    assert 'aloittamasi' in result.inner_text()
    air=L('[data-calc=air]')
    result=air.locator('[role=status]')
    for i,v in enumerate(['250,50','170','20','160']):
        air.locator('input').nth(i).fill(v)
    assert '21,00' in result.inner_text() and 'Málaga' in result.inner_text(),result.inner_text()
    air.locator('select').select_option('1')
    assert '59,50' in result.inner_text() and 'Almería' in result.inner_text()
    air.locator('input').last.fill('100.50')
    assert 'yhtä' in result.inner_text()
    air.locator('input').last.fill('1..2')
    assert 'Tarkista' in result.inner_text()
    air.locator('button').tap()
    p.wait_for_function("document.querySelector('[data-calc=air] .lei-result').textContent.includes('Täytä')")
    print(town,'walks, hash, keyboard & calculators OK',flush=True)
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    for a in L('a[rel~=sponsored]').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1200)
        a.tap()
    p.wait_for_timeout(400)
    assert not errors,errors
    if live: assert not hits and not seen
    else: assert len(set(hits))==len(hits)==count and set(seen)==set(hits) and len(seen)==count,(len(hits),len(seen))
    L('.lw-air .lei-ad').first.press('Enter')
    p.wait_for_timeout(350)
    if live: assert not hits and not seen
    else: assert len(hits)==count+1 and len(seen)==count
    c.close()
    hits.clear()
    seen.clear()
    print(town,'PASS partner links, clicks and views',count,flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Firefox',flush=True)
    br=(pw.webkit if webkit else pw.firefox).launch(headless=True)
    try:
        check(br,'almeria',8)
        check(br,'almerimar',7)
        c,p=context(br)
        p.goto(base+'/artikkelit/almeria-vai-almerimar/',wait_until='load')
        p.locator('#lei-form').wait_for()
        assert p.locator('#lei-pick').is_visible()
        assert p.locator('a[href$="#aluekartta"]').count()>=2
        assert not errors,errors
        print("Comparison OK",flush=True)
        p.goto(base+"/artikkelit/costa-de-almeria-ilman-autoa/")
        p.locator("#majoitus-ja-matkat").wait_for()
        assert p.locator("#majoitus-ja-matkat a").count()==2
        for w in [320,390,768,1366]:
            p.set_viewport_size(dict(width=w,height=850))
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
        p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
        for key in ["vera","almerimar"]:
            link=p.locator('a[rel~=sponsored][href*="e-costa-de-almeria-ilman--'+key+'"]')
            assert key in link.get_attribute("href").split("url=")[1].lower()
            link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1250)
            link.click()
            p.wait_for_timeout(400)
            if live: assert not hits and not seen
            else: assert any("ilman--"+key in s for s in hits),hits
        assert not errors,errors
        print("Costa de Almería widths and new hotel events OK",flush=True)
        c.close()
    finally:br.close()
