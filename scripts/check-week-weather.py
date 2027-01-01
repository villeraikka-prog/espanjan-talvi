"""Weather window and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

stages=[];errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        assert req.method=='POST' and 'referer' not in req.headers
        if '|internal|' in req.post_data:
            if req.post_data.startswith('/artikkelit/espanja-') and req.post_data.endswith('|internal|stage-winter'):
                return route.fulfill(status=204)
            if req.post_data.endswith('|internal|stage-visit') and not req.post_data.startswith('/lomaviikon-saa/'):return route.fulfill(status=204)
            assert req.post_data in {'/lomaviikon-saa/|internal|stage-'+k for k in ['visit','preferences','calculator','compared','prices','plan','budget']},req.post_data
            stages.append(req.post_data.split('-')[-1])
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


def destination_weeks(br):
    c,p=context(br)
    for city,month,width in [("alicante",3,320),("malaga",4,390),("valencia",6,1366)]:
        p.set_viewport_size(dict(width=width,height=840))
        p.goto(base+"/kohteet/"+city+"/")
        link=p.locator(f'a[href="/lomaviikon-saa/#viikot-{month}-{city}-0"]')
        if not link.is_visible():
            p.locator("details:has(#vuodenajat) > summary").click()
        assert link.is_visible(),city
        link.click()
        p.locator("#season-tool").wait_for()
        p.wait_for_function(f'document.querySelector("#season-mode").value==="{month}" && document.querySelector("#season-city").value==="{city}"')
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    assert not errors,errors
    c.close()
    hits.clear()
    seen.clear()
    stages.clear()
    print("Three destination links open the intended month and city",flush=True)

def bridges(br):
    import os
    c,p=context(br)
    L=p.locator
    url=base+'/lomaviikon-saa/'
    months=[(2,'helmikuussa',18,22),(1,'tammikuussa',18,25),(3,'maaliskuussa',20,25),(4,'huhtikuussa',22,24),(5,'toukokuussa',25,25),(6,'kesakuussa',30,24),(9,'syyskuussa',28,24)]
    for m,slug,low,last in (months[:1] if '--sample' in sys.argv else months):
        path='/artikkelit/espanja-'+slug+'/'
        assert p.goto(base+path).status==200
        assert L('link[rel=canonical]').get_attribute('href')=='https://espanjaopas.fi'+path
        assert L('.mw-weeks').count()==1
        L('a[href="#viikkosaa"]').first.click()
        p.wait_for_function("()=>document.querySelector('#mw-question').getBoundingClientRect().top<400")
        assert L('#mw-question').bounding_box()['y']>=45
        L('.mw-weeks summary').click()
        expected=L('.mw-weeks tbody tr').evaluate_all("rows=>Object.fromEntries(rows.map(r=>[r.cells[0].textContent,[...r.querySelectorAll('b')].map(b=>b.textContent)]))")
        assert len(expected)==4
        for width in ([320,390,768,1440] if m==2 else [390]):
            p.set_viewport_size(dict(width=width,height=850))
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(m,width)
            assert L('.mw-weeks table').evaluate("e=>e.getBoundingClientRect().right<=innerWidth"),(m,width)
            if os.getenv('BM_SNAP') and m==2 and width in (320,1440):
                L('.mw-weeks').screenshot(path=os.environ['BM_SNAP']+str(width)+'.jpg')
        links=L('.mw-weeks details div a').evaluate_all("aa=>aa.map(a=>a.href)")
        assert len(links)==2
        for i,link in enumerate(links):
            p.goto(link)
            L('#wk-tool').wait_for()
            try:
                p.wait_for_function("day=>document.getElementById('wk-day').value==day",arg=last if i else 1,timeout=30000)
            except Exception:
                print(link,p.url,L('#wk-day').input_value(),L('#wk-month').input_value(),errors,flush=True)
                raise
            assert int(L('#wk-low').input_value())==low and int(L('#wk-month').input_value())==m
            assert L('#wk-guide a').get_attribute('href')==path
            result=L('#wk-bars li').evaluate_all("rows=>Object.fromEntries(rows.map(r=>[r.querySelector('a').textContent,r.querySelector('span').textContent.split(' ')[0]]))")
            if m==5 and i==0:
                assert expected['Alicante']==['3/24','18/24']
                expected['Alicante'][0]='4/25'  # standalone week includes an extra year
            assert result=={k:v[i] for k,v in expected.items()},result
        assert L('#wk-dates').inner_text().find(L('#wk-title').inner_text().split(' · ')[0])>=0
        print('Matched both weeks and all stations',slug,flush=True)
    L('#wk-length').select_option('14')
    L('#wk-last').evaluate("b=>b.scrollIntoView({block:'center',behavior:'instant'})")
    L('#wk-last').click()
    assert L('#wk-day').input_value()==('15' if '--sample' in sys.argv else '17'),L('#wk-title').inner_text()
    L('#wk-first').evaluate("b=>b.scrollIntoView({block:'center',behavior:'instant'})")
    L('#wk-first').click()
    assert L('#wk-day').input_value()=='1'
    assert not errors,errors
    c.close()
    hits.clear();seen.clear()

def run(br):
    if '--months' in sys.argv:
        bridges(br)
        if '--only' in sys.argv:return
    import os
    url=base+'/lomaviikon-saa/'
    c,p=context(br)
    p.goto(url)
    L=p.locator
    L('#wk-tool').wait_for()
    print("Tool ready",flush=True)
    def choose(key,n):L('#wk-'+key).select_option(str(n))
    def bars():return L('#wk-bars').inner_text()
    assert '18/24' in bars() and '21/25' in bars(),bars()
    choose('day',1)
    assert '16 %' in bars() and '72 %' in bars(),bars()
    choose('day',31)
    choose('month',2)
    assert L('#wk-day').input_value()=='28'
    choose('length',14)
    assert L('#wk-need').input_value()=='7'
    choose('month',12)
    choose('day',31)
    assert '13.1.' in L('#wk-title').inner_text()
    choose('high',20)
    assert not L('#wk-results').is_visible() and not L('#viikot').is_visible()
    choose('low',16)
    print('Dates OK',flush=True)
    L('#wk-rain').check()
    for ch in L('#wk-cities input').all():ch.uncheck()
    assert not L('#wk-results').is_visible() and not L('#viikot').is_visible()
    L('#wk-cities input').last.check()
    assert L('#wk-place').input_value()=='valencia' and L('#wk-bars li').count()==1
    choose('range',30)
    picked=L('#wk-best button span').first.inner_text()
    L('#wk-best button').first.tap()
    assert picked in L('#wk-title').inner_text()
    p.goto(url+'#kuu-5')
    p.reload()
    L('#wk-tool').wait_for()
    stages.clear()
    # Real pointer input, since programmatic select changes are not trusted clicks.
    L('#wk-rain').tap()
    L('#wk-rain').tap()
    def result():return ''.join(L('#wk-verdict').inner_text().split())
    choose('b-month',2)
    choose('b-day',28)
    choose('b-city','malaga')
    L('#wk-same').click()
    assert L('#wk-b-day').input_value()==L('#wk-day').input_value()
    L('#wk-later').click()
    L('#wk-example').click()
    assert '150,00€' in result() and 'esimerkki' in result(),result()
    p.once('dialog',lambda d:d.accept())
    L('#wk-reset').click()
    for key,n in [('a-0','100'),('a-1','210,20'),('b-0','160'),('b-1','150.20')]:
        L('#wk-'+key).fill(n)
    assert 'yhtäpaljon' in result(),result()
    L('#wk-b-2').fill('-1')
    assert 'Tarkista' in result()
    L('#wk-b-2').fill('12,50')
    assert '12,50€' in result(),result()
    L('#wk-b-search').click()
    assert p.url.endswith('#viikko-malaga')
    p.wait_for_timeout(450)
    for stage in ['preferences','calculator','compared','prices']:assert stages.count(stage)==(0 if live else 1),stages
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=864))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),w
        assert p.evaluate("Array.from(document.querySelectorAll('#wk-tool select')).every(e=>e.getBoundingClientRect().right<=innerWidth+1)")
        if os.getenv('WK_SNAP') and w in [320,390,1440]:
            for key in ['viikon-hinta','wk-verdict']:
                L('#'+key).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=os.environ['WK_SNAP']+str(w)+key+'.png')
    print("Filters, ranking, dates and seven widths OK",flush=True)
    p.set_viewport_size(dict(width=390,height=844))
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    if L('#wk-more').is_visible():
        if L('#wk-more').get_attribute('aria-expanded')=='true': L('#wk-more').click()
        assert 1<=L('#wk-cards article:visible').count()<=2
        L('#wk-more').click()
        assert L('#wk-cards article:visible').count()==4
    ads=L('main [rel~=sponsored]').all()
    assert len(ads)==10
    for a in ads:
        assert 'Mainoslinkki' in a.inner_text()
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1400)
        a.tap()
    p.wait_for_timeout(500)
    assert len(hits)==len(set(hits))==(0 if live else 10) and set(hits)<=set(seen),(hits,set(hits)-set(seen))
    # Browser-trusted keyboard and middle-click opens, including repeats.
    p.evaluate("window.addEventListener('auxclick',e=>e.preventDefault())")
    ads[0].focus()
    p.keyboard.press('Enter')
    ads[0].click(button='middle')
    p.wait_for_timeout(450)
    assert (not hits if live else len(hits)==12 and hits[-2:]==[hits[0]]*2),hits
    ads[0].evaluate('a=>a.click()')
    p.wait_for_timeout(150)
    assert len(hits)==(0 if live else 12)
    assert not errors,errors
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator('#wk-tool').is_hidden() and p.locator('#toukokuu tbody tr:visible').count()==4
    assert not errors,errors
    c.close()
    print("10 partner events and fallback OK",flush=True)

def planner(br):
    c,p=context(br)
    L=p.locator
    p.set_default_timeout(12000)
    p.goto(base+'/lomaviikon-saa/#kuu-3-loppu')
    L('#plan-cards button').first.wait_for()
    for width in [320,390,1366]:
        p.set_viewport_size(dict(width=width,height=850))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth"),width
        assert L('#plan-cards article').count()==3
    L('#plan-sea').select_option('26')
    assert 'alle toiveesi' in L('#plan-summary').inner_text()
    for name in ['malaga','valencia','alicante']:
        L('#wk-cities input[value='+name+']').uncheck()
    assert not L('#plan-cards article').count()
    L('#wk-cities input[value=alicante]').check()
    L('#plan-delay').select_option('14')
    L('#plan-cards button').first.click()
    assert sorted([L('#wk-month').input_value(),L('#wk-b-month').input_value()])==['3','4']
    assert L('#wk-a-city').input_value()==L('#wk-b-city').input_value()=='alicante'
    L('#wk-length').select_option('8')
    L('#plan-adults').select_option('3')
    L('#plan-children').select_option('2')
    L('[data-plan-budget]').first.click()
    p.wait_for_url('**/budjetti/**')
    L('#loma-app').wait_for()
    assert L('#loma-custom').input_value()=='8'
    assert L('#loma-adults').input_value()=='3' and L('#loma-children').input_value()=='2'
    assert stages.count('plan')==stages.count('budget')==(0 if live else 1),stages
    assert not errors,errors
    c.close()
    print("Planner, 320/390/1366, date rollover, sea filter, party, transfer and anonymous stages OK",flush=True)
    stages.clear()
    hits.clear()
    seen.clear()

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--chrome' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--chrome" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try:
        destination_weeks(b)
        if "--destinations" not in sys.argv:
            planner(b)
            if "--planner" not in sys.argv: run(b)
    except Exception:
        import traceback
        traceback.print_exc()
        raise
    finally:b.close()
