"""Airport guides, fare tool and shared weather links. No production analytics or partner visits."""
from pathlib import Path
from urllib.parse import urlsplit
import mimetypes
from playwright.sync_api import sync_playwright
import os,sys,json,subprocess
root=Path(__file__).resolve().parents[1]
base="https://espanjaopas.fi"
live="--live" in sys.argv
firefox="--firefox" in sys.argv
snap=os.environ.get("AIR_SNAP")
keys=json.loads(subprocess.check_output(["node","--input-type=module","-e",'import {events} from "./scripts/click-pages.mjs"; console.log(JSON.stringify(Object.keys(events)))']))
routes=json.loads(subprocess.check_output(["node","--input-type=module","-e",'import {routes} from "./public/assets/airport-routes.mjs"; console.log(JSON.stringify(routes))']))
widths=[320,360,390,768,1024,1366]

def test(br,base,js=True):
    errors=[];hits=[];seen=[]
    c=br.new_context(has_touch=True,is_mobile=not firefox,java_script_enabled=js,reduced_motion="reduce",viewport={"width":390,"height":864})
    p=c.new_page()
    p.set_default_timeout(60000)
    p.set_default_navigation_timeout(100000)
    cache={}
    def intercept(route):
        req=route.request
        if '/mittaus/' in req.url:
            if '|internal|stage-calculator' in (req.post_data or ''):return route.fulfill(status=204)
            assert req.method=='POST' and 'referer' not in req.headers
            (hits if req.url.endswith('linkki') else seen).append(req.post_data)
            return route.fulfill(status=204)
        if req.url.startswith(base+'/') and not req.url.startswith(base+'/cdn-cgi/'):
            if live:return route.continue_()
            path=urlsplit(req.url).path
            if path not in cache:
                f=(root/'public'/path.strip('/')).resolve()
                if f.is_dir():f=f/'index.html'
                assert root/'public' in f.parents and f.is_file(),f
                mime='application/javascript' if f.suffix in ('.js','.mjs') else mimetypes.guess_type(f.name)[0]
                cache[path]=(f.read_bytes(),mime or 'application/octet-stream')
            data,mime=cache[path]
            return route.fulfill(body=data,content_type=mime)
        return route.abort()
    c.route('**/*',intercept)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    L=p.locator
    def load(path):
        print("Checking",path,flush=True)
        a=p.goto(base+path,wait_until="domcontentloaded" if js else "load")
        assert a.status==200,path
        assert L("h1").count()==1
        assert not errors,errors
    def resize(w):
        p.set_viewport_size({"width":w,"height":864})
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(w,p.url)
        assert not errors,errors
    def layouts():
        for w in widths:
            resize(w)
            assert L('.arr:visible').evaluate("e=>e.getBoundingClientRect().right<=innerWidth+1")
        resize(390)
    def shot(target,label):
        if not snap:return
        L(target).first.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        p.wait_for_timeout(120)
        p.screenshot(path=snap+"-"+label+".png")
    def offer(link,key):
        assert key in keys,key
        assert "sponsored" in link.get_attribute("rel").split()
        assert "sub_id="+key.split("|")[-1] in link.get_attribute("href")
        assert "Mainoslinkki" in link.inner_text()
        p.evaluate("for (let t of ['click','auxclick']) window.addEventListener(t,e=>e.preventDefault())")
        link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1270)
        if p.viewport_size['width']<600:link.tap()
        else:link.press("Enter")
        p.wait_for_timeout(250)
        assert hits[-1:]==[key] and key in seen,(key,hits,seen)
    load('/artikkelit/#lentokentat')
    assert L('.arr-port:visible a').count()==5,L('.arr-port:visible a').count()
    assert L('.arr-port:visible a').last.get_attribute("href")=="/kohteet/javea-xabia/#lentokentalta"
    layouts()
    if js:shot(".arr","directory")
    L('.arr-options label span').last.tap()
    assert L('.arr-port:visible a').count()==3
    assert 'reitti=malaga' in L('.arr-next .profile-link:visible').get_attribute('href')
    layouts()
    resize(1366)
    if js:shot(".arr","malaga")
    L('.arr-options input').last.press('ArrowLeft')
    assert L('.arr-port:visible a').count()==5
    print("Directory, touch and keyboard OK, JS:",js,flush=True)
    if not js:
        load('/artikkelit/alicanten-lentokentalta-calpiin/')
        L('.arr-other summary').click()
        assert L('.arr-other a:visible').count()==4
        c.close()
        return
    for city,n in [('malaga',3),('alicante',5)]:
        load('/kohteet/'+city+'/#kenttareitit')
        assert L('#kenttareitit li').count()==n
        layouts()
    for city,(port,_,slug,*rest) in routes.items():
        path='/artikkelit/'+slug+'/'
        load(path)
        L('.arr-other summary').tap()
        assert L('.arr-other a:visible').count()==(4 if port=='ALC' else 2)
        assert path not in L('.arr-other').inner_html()
        L('#air-time').fill("23:40")
        L('#air-depart').fill("00:35")
        ready=L('#air-ready')
        assert 'seuraava päivä' in ready.inner_text(),ready.inner_text()
        L('#air-next').check()
        assert "10 min" in ready.inner_text()
        L('#air-delay').select_option("60")
        assert "5 min ennen" in ready.inner_text()
        L('#air-delay').select_option("45")
        L('.air-clock details:not(#air-backup) summary').click()
        L('#air-runtime').fill("42")
        L('#air-walk').fill("15")
        assert "01.32" in ready.inner_text(),ready.inner_text()
        if city!='torrevieja':
            L('#ride-early summary').click()
            L('#ride-time').fill("00:10")
            L('#ride-walk').fill('12')
            assert 'edellisenä päivänä klo 23.43' in L('#ride-start').inner_text()
        layouts()
        if city in ('malaga','alicante'):
            shot('#ehdinko',city+'-clock')
            if city=='malaga': resize(1366)
            key=next(k for k in keys if k.startswith(path+"|Kiwitaxi|"))
            offer(L("main a[rel~=sponsored]").filter(has_text='Kiwitaxi').first,key)
        print(city,"routes, clocks and widths OK",flush=True)
    load('/espanja-ilman-autoa/?reitti=fuengirola#kuljetusvertailu')
    assert L('#air-place').input_value()=='fuengirola'
    assert L('.arr-options input:checked').input_value()=='AGP'
    L('#air-ticket').fill("3,50")
    L('#air-trip').select_option("same")
    assert "14,00" in L('#air-results').inner_text()
    L('#air-trip').select_option("different")
    L('#air-back-ticket').fill('4')
    assert "15,00" in L('#air-results').inner_text()
    L('#air-back-ticket').fill('-1')
    assert L('#air-back-ticket').get_attribute("aria-invalid")=="true"
    L('#air-reset').click()
    for city,(port,*_) in routes.items():
        if L('#air-port').input_value()!=port:L('#air-port').select_option(port)
        L('#air-place').select_option(city)
        assert L('.arr-options input:checked').input_value()==port
        assert L('#air-guide').get_attribute('href')=='/artikkelit/'+routes[city][2]+'/'
        ad=L('.air-offers [data-ride]:visible')
        if city in ('alicante','malaga'):assert not ad.count()
        else:
            assert ad.get_attribute('data-ride')==city
            if city=='fuengirola':
                offer(ad.locator("a"),"/espanja-ilman-autoa/|Kiwitaxi|eo_door_fuengirola")
        layouts()
    print("7 fares, returns, invalid prices, link tracking and offer visibility OK",flush=True)
    calendar='/artikkelit/milloin-espanjaan/'
    load(calendar+'#saakalenteri?kohde=aguilas&air=20&auto=ei&kk=7')
    assert L('#year-city').input_value()=='aguilas' and L('#year-air').input_value()=='20'
    assert L('#year-car').is_checked()
    assert L('#year-grid button').nth(6).get_attribute('aria-pressed')=='true'
    p.evaluate("Object.defineProperty(navigator,'clipboard',{value:{writeText:s=>window.shared=s}})")
    L('#year-grid button').nth(4).click()
    L('#year-share').click()
    url=p.evaluate("window.shared")
    assert url.startswith(base+calendar+'#saakalenteri?kohde=aguilas') and 'kk=5' in url,url
    p.goto(url)
    p.reload(wait_until='domcontentloaded')
    assert L('#year-grid button').nth(4).get_attribute('aria-pressed')=='true'
    for w in widths:resize(w)
    # The comparison also records a stage visit, separately from commercial clicks.
    assert sorted(hits)==sorted([
        "/artikkelit/alicanten-lentokentalta-keskustaan/|Kiwitaxi|alc_c6_keskusta",
        "/artikkelit/malagan-lentokentalta-keskustaan/|Kiwitaxi|agp_c1_keskusta",
        "/espanja-ilman-autoa/|internal|stage-visit",
        "/espanja-ilman-autoa/|Kiwitaxi|eo_door_fuengirola",
    ]),hits
    print("Calendar fragment preserves destination, preferences and month OK",flush=True)
    c.close()
with sync_playwright() as pw:
    print("Testing","live" if live else "local files",flush=True)
    br=pw.firefox.launch(headless=True) if firefox else pw.chromium.launch(
        channel='chrome',headless=True,args=['--disable-background-networking','--disable-gpu'])
    try:
        test(br,base,False)
        test(br,base)
    except Exception as exc:
        print("QA failed",repr(exc),flush=True)
        raise
    print("All checks passed on",base if live else "local files",flush=True)
    br.close()
