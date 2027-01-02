"""Check airport round trips, pricing and budget without sending events or visiting merchants."""
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv
snap=os.getenv("ENTRY_SNAP")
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

with sync_playwright() as pw:
    br=pw.chromium.launch(channel="msedge") if "--edge" in sys.argv else pw.chromium.launch(channel="chrome",args=["--disable-background-networking"]) if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch()
    for rail,slug in enumerate(["alicanten-lentokentalta-torreviejaan","malagan-lentokentalta-fuengirolaan"]):
        c,p=context(br)
        L=p.locator
        url=base+"/artikkelit/"+slug+"/"
        p.goto(url)
        p.set_default_timeout(35000)
        L("#rt-box").wait_for()
        prefix="#ride-" if rail else "#fare-"
        def fill(key,value):L("#"+key).fill(value)
        def compact(id):return "".join(L("#rt-"+id).inner_text().split())
        L("#door-tool").wait_for()
        # Simulate both clipboard outcomes without modifying the user's clipboard.
        p.evaluate("""()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{
            writeText:async text=>{if(window.deny)throw Error('disabled');window.saved=text}
        }})""")
        initial=L("#door-area").input_value()
        options=L("#door-area option").all_text_contents()
        assert len(options)==(4 if rail else 6)
        for ix,stop in enumerate(options):
            L("#door-area").select_option(str(ix))
            L("#way-copy").tap()
            p.wait_for_function("() => document.querySelector('#way-status').textContent.includes('kopioitu')")
            saved=p.evaluate("window.saved")
            assert stop in saved and ('Málaga Centro Alameda' if rail else 'Calle del Mar 40') in saved, saved
            assert ('Jää pois asemalla '+stop if rail else ['Calle del Marin','Playa del Curan','08 La Mataan','Los Locosiin','Punta Primaan','La Zeniaan'][ix]) in saved,saved
            assert saved.endswith(L('#c1-asemat nav a[aria-current=true]' if rail else '#maaranpaa nav a[aria-current=true]').get_attribute('href'))
            assert 'tp.media' not in saved and 'kiwitaxi' not in saved
        p.evaluate('window.deny=true')
        L('#way-copy').tap()
        L('#way-manual').wait_for()
        assert L('#way-manual').input_value()==saved
        L('#door-area').select_option('0' if initial!='0' else '1')
        assert L('#way-manual').is_hidden() and not L('#way-status').text_content()
        L('#door-area').select_option(initial)
        for width in [320,360,390,430,768,1024,1440]:
            p.set_viewport_size(dict(width=width,height=890))
            assert L('#matkaohje').evaluate('e=>e.scrollWidth<=e.clientWidth+1 && e.querySelector("button").offsetHeight>=44')
            assert L("#matkaohje nav a").evaluate_all("aa=>aa.every(a=>a.scrollWidth<=a.clientWidth+1)")
            if snap and width in [320,1440]:
                L('#matkaohje').screenshot(path=snap+f'way-{rail}-{width}.png')
        p.set_viewport_size(dict(width=390,height=844))
        def money(key):return "".join(L("#door-"+key).inner_text().split())
        start=L("#door-area").input_value()
        assert L('.guide-actions a[href="#meno-paluu"]').count()>=1
        if not rail:
            for v in L('#door-area option').evaluate_all('oo=>oo.map(o=>o.value)'):
                L('#door-area').select_option(v)
                for selector,way in [('#ride-to-airport','from'),('#ride-from-airport','to')]:
                    ad=L(selector)
                    assert ad.count()==1 and ad.is_visible()
                    query=parse_qs(urlsplit(ad.get_attribute('href')).query)
                    zone=ad.get_attribute('data-ride')
                    expected='alc_torrevieja_kyyti' if (way,zone)==('to','torrevieja') else 'eo_alc_'+way+'_'+zone
                    assert query['sub_id']==[expected] and query['trs']==['617588']
                    town=ad.get_attribute('data-place').lower().replace(' ','-')
                    assert query['u'][0].endswith('/'+(town+'-alicante-airport' if way=='from' else 'alicante-airport-'+town))
            L('#door-area').select_option(start)
        L("#door-people").select_option("4")
        L("#door-cost").fill("12,50")
        assert L(prefix+"people").input_value()=="4"
        assert L(prefix+"onward").input_value()=="12,50"
        assert ("23,30€" if rail else "40,50€") in money("total"),money("total")
        L("#door-cost").fill("-1")
        assert L("#door-cost").get_attribute("aria-invalid")=="true"
        L("#door-walk").click()
        assert L(prefix+"onward").input_value()=="0"
        L("#door-area").select_option("0" if rail else "2")
        assert L("#door-cost").input_value()==""
        L("#door-cost").fill("8")
        assert ("16,20€" if rail else "36,00€") in money("total"),money("total")
        if not rail:
            assert L("#area-rides [data-ride=lamata]:visible").count()>=2
            L(".rt-local summary").click()
            L("[data-local='16']").click()
            assert L("#rt-first").input_value()=="16,00"
            L("#rt-extra").check()
            assert L("#rt-first").input_value()=="17,60"
            L("#rt-first").fill("9")
            L("#rt-extra").uncheck()
            assert L("#rt-first").input_value()=="9"
            L(".rt-local summary").click()
        for w in [320,390,768,1366]:
            p.set_viewport_size(dict(width=w,height=880))
            assert L(".door-price").evaluate("e=>e.scrollWidth<=e.clientWidth+1") and p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
            if snap and w!=768:
                L(".door-price").screenshot(path=snap+"door-"+str(rail)+"-"+str(w)+".jpg")
        L("#door-area").select_option(start)
        L("#door-people").select_option("2")
        L(prefix+"onward").fill("12")
        assert L("#door-cost").input_value()=="12"
        L(prefix+"ticket").fill("7")
        L(prefix+"quote").fill("52")
        L(prefix+"onward").fill("")
        fill("rt-direct","65")
        assert "117,00€" in compact("head"),compact("list")
        L(prefix+"onward").fill("12")
        fill("rt-first","0")
        fill("rt-direct","65")
        assert "40,00€" in compact("head"),compact("list")
        assert '40,00€' in compact('title')
        assert L('#rt-legs a').first.get_attribute('href')==('#liput' if rail else '#bussilla')
        L('#rt-pick').select_option('3')
        assert '117,00€' in compact('title') and '77,00€' in compact('difference')
        assert 'undefined' not in compact('warning')
        assert L('#rt-legs a').first.get_attribute('href')==('#suora-kyyti' if rail else '#ride-from-airport')
        L('#rt-pick').select_option('1')
        fill("air-time","23:40")
        fill("air-depart","00:55")
        L("#air-next").check()
        fill("flight-time","07:00")
        fill("flight-lead","120")
        fill("flight-arrival","05:05")
        assert "91,00€" in compact("head") and compact("list").count("Eiehdi")==2,compact("list")
        assert "30min" in compact("time")
        assert "Liput14,00€+matkaasemalta12,00€" in compact("legs")
        assert "91,00€" in compact("title") and "45,50€" in compact("title")
        assert L("#rt-legs a").last.get_attribute("href")==("#paluuhaku" if rail else "#ride-to-airport")
        if snap:
            for w in [320,1440]:
                p.set_viewport_size(dict(width=w,height=880))
                L("#rt-plan").screenshot(path=snap+"plan"+str(rail)+"-"+str(w)+".png")
        for w in [320,390,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=880))
            L("#rt-box").evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.wait_for_timeout(160)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
            if snap and w in [390,1440]:
                L("#rt-box").screenshot(path=snap+str(rail)+"-"+str(w)+".jpg")
        fill("flight-time","01:30")
        fill("flight-arrival","23:15")
        assert "saapumispäivä" in compact("time")
        L("#flight-previous").check()
        assert "15min" in compact("time")
        L("#rt-same").uncheck()
        fill("rt-tickets","16,25")
        assert "42,25€" in compact("head")
        fill("rt-direct","-1")
        assert L("#rt-send").is_hidden()
        fill("rt-direct","65")
        L("#rt-box details:not(.rt-local) summary").click()
        fill("rt-car","34,75")
        assert "34,75€" in compact("head")
        L(prefix+"people").select_option("3")
        assert all(not L("#rt-"+key).input_value() for key in ["tickets","first","direct","car"])
        L(prefix+"ticket").fill("7")
        L(prefix+"onward").fill("12")
        fill("rt-direct","65")
        L(prefix+"quote").fill("50")
        if rail:
            fill("rt-car","100")
            L("#rt-pick").select_option("4")
        else:L("#rt-pick").select_option("1")
        if rail: assert L('#rt-legs a').get_attribute('href')=='#muut-kyydit'
        L("#rt-search").click()
        assert p.url.endswith('#paluuhaku' if rail else '#ride-to-airport')
        ad=L("#paluuhaku a[rel~=sponsored]" if rail else "#area-rides a[href*='eo_alc_from_torrevieja']")
        if rail:
            assert L("#suora-kyyti a[rel~=sponsored]").get_attribute("target")=="_blank"
        assert ad.get_attribute("target")=="_blank"
        ad.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1400)
        with p.expect_popup() as popup:
            ad.press("Enter")
        popup.value.close()
        p.wait_for_timeout(200)
        name="eo_fue_agp_back" if rail else "eo_alc_from_torrevieja"
        assert (not hits and not seen if live else any(t.endswith("|"+name) for t in hits) and any(t.endswith("|"+name) for t in seen)),(hits,seen)
        L("#rt-kids").select_option("1")
        L("#rt-budget").click()
        L("#loma-app").wait_for()
        assert L("#loma-children").input_value()=="1" and L("#loma-adults").input_value()=="2"
        assert L("#loma-car" if rail else "#loma-transfer").input_value()==("100,00" if rail else "98,00"),L("#loma-plan-note").inner_text()
        for stage in ["round","roundsearch","roundbudget"]:
            assert hits.count("/artikkelit/"+slug+"/|internal|stage-"+stage)==(0 if live else 1),hits
        assert not errors,errors
        c.close()
        c,p=context(br,False)
        p.goto(url)
        assert p.locator("#meno-paluu").is_visible() and p.locator("#rt-box").is_hidden()
        assert p.locator("#meno-paluu a[href*=kuljetusvertailu]").is_visible()
        c.close()
        print("OK",slug,flush=True)
    br.close()
