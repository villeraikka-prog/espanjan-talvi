"""Spring temperatures, pool prices, weekly budgets and partner events. No telemetry or partner visits."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
live="--live" in sys.argv
webkit="--webkit" in sys.argv
snap=os.getenv("SPRING_SNAP")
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

cases = [
    ('maalis','alicante',6,[1216,1731]), ('huhti','fuengirola',5,[1335,1691]),
    ('touko','torrevieja',6,[1325,1803]), ('kesa','benidorm',6,[1435,1859])
]

def check(br,slug,city,count,totals):
    url=base+'/artikkelit/espanja-'+slug+'kuussa/'
    c,p=context(br,False)
    p.goto(url,wait_until='load')
    assert p.locator('.sp-grid tbody tr:visible').count()==4
    assert p.locator('.sp-grid a').count()==3
    assert p.locator('.sp-controls:visible').count()==0
    assert p.locator('a[rel~=sponsored]:visible').count()==count
    c.close()
    c,p=context(br)
    L=p.locator
    assert p.goto(url+'#matka-aika',wait_until='load').status==200
    L('#mw-place').wait_for()
    assert L('[data-choices]').is_visible()
    assert L('link[rel=canonical]').get_attribute('href')==url and L('h1').count()==1
    assert L('#mw-place option').count()==24
    assert L('.sp-grid tbody tr').count()==4
    assert L('#mw-limit').input_value()=='20'
    assert L('[data-sp-answer]').evaluate("e=>getComputedStyle(e).color")=='rgb(255, 253, 248)'
    assert L('.sp-result').evaluate("e=>getComputedStyle(e).backgroundColor")=='rgb(17, 63, 59)'
    for w in [390,320,360,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=890))
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(slug,w)
        assert p.evaluate("""[...document.querySelectorAll('.sp-panel select,.sp-grid a,.sp-side nav a,.sp-panel summary,.week-edits a')].every(e=>{
           const b=e.getBoundingClientRect();
           return !b.width || (b.left>=-1 && b.right<=innerWidth+1 && b.height>=43.9 && e.scrollWidth<=e.clientWidth+1);
        })"""),(slug,w)
        assert p.evaluate("""[...document.querySelectorAll('.sp-grid tbody td,.sp-grid tbody th a')].every(e=>{
            const range=new Range();
            range.selectNodeContents(e);
            return range.getClientRects().length===1;
        })"""),(slug,w,'spring data must fit on one line')
        if snap and w in [320,390,1440] and slug in ('huhti','kesa'):
            for k in ['matka-aika','viikon-hinta']:
                L('#'+k).evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.screenshot(path=f"{snap}-{slug}-{w}-{k}.png")
    p.set_viewport_size(dict(width=390,height=844))
    def choose(key):
        L('#mw-place').select_option(key)
    choose('alicante')
    assert 'kesäkuussa' in L('[data-sp-answer]').inner_text()
    assert L('.sp-grid .sp-match').count()==1
    L('#mw-limit').select_option('18')
    assert 'toukokuussa' in L('[data-sp-answer]').inner_text()
    assert L('.sp-grid .sp-match').count()==2
    L('#spring-day').select_option('26')
    assert 'kesäkuussa' in L('[data-sp-answer]').inner_text()
    L('#mw-limit').select_option('20')
    choose('malaga')
    assert 'heinäkuussa' in L('[data-sp-answer]').inner_text()
    L('#mw-limit').select_option('24')
    assert 'yksikään' in L('[data-sp-answer]').inner_text()
    L('.sp-columns details summary').press('Enter')
    assert L('.mw-weather tbody tr:visible').count()==4
    choose('murcia')
    assert L('#mw-limit').is_disabled() and L('.mw-weather tbody tr:visible').count()==3
    assert L('.sp-grid .sp-sea').all_text_contents()==['–']*4
    choose('los-alcazares')
    assert 'laguunissa' in L('[data-sp-caveat]').inner_text()
    choose('torrevieja')
    L('#mw-limit').select_option('18')
    L('#spring-day').select_option('22')
    assert L('.sp-grid .sp-match').count()==2
    L('.sp-pool details:has(.sp-cost) summary').tap()
    L('#sp-basic').fill('620,50')
    L('#sp-heated').fill('710.50')
    out=L('.sp-cost output')
    assert '90,00' in out.inner_text() and '30,00' in out.inner_text()
    L('#sp-days').select_option('6')
    assert '15,00' in out.inner_text()
    L('#sp-heated').fill('600')
    assert '20,50' in out.inner_text() and 'edullisempi' in out.inner_text()
    L('#sp-heated').fill('620,50')
    assert 'yhtä' in out.inner_text()
    L('#sp-basic').fill('-1')
    assert 'Tarkista' in out.inner_text()
    L('.sp-cost button').tap()
    p.wait_for_function("document.querySelector('.sp-cost output').textContent.includes('Syötä')")
    p.set_viewport_size(dict(width=320,height=820))
    assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    if snap and slug=='huhti':
        L('.sp-pool').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        p.screenshot(path=f"{snap}-pool.png")
    print(slug,'temperature, pool, no JS and 6 widths OK',flush=True)
    links=[a.get_attribute('href') for a in L('.week-edits a').all()]
    assert len(links)==2
    def follow(href):
        page=c.new_page()
        page.goto(base+href,wait_until='load')
        return page
    if slug=='huhti':
        other=follow(L('[data-sp-calendar]').get_attribute('href'))
        other.locator('#year-city').wait_for()
        for key,value in [('city','torrevieja'),('heat','0'),('air','22'),('water','18')]:
            assert other.locator('#year-'+key).input_value()==value,key
        other.close()
        other=follow(L('[data-sp-budget]').get_attribute('href'))
        other.locator('#loma-app').wait_for()
        assert other.locator('#loma-city').input_value()=='torrevieja'
        assert other.locator('#matkahaut a[rel~=sponsored]:visible').count()>=1
        other.close()
    for href,total in zip(links,totals):
        other=follow(href)
        other.locator('#loma-app').wait_for()
        assert other.locator('#loma-city').input_value()==city
        assert other.locator('#loma-days').input_value()=='7'
        assert other.locator('#loma-sample').is_visible()
        assert str(total) in ''.join(other.locator('#loma-total').inner_text().split())
        other.close()
    print(slug,'budget handoff OK',flush=True)
    hits.clear()
    if slug=='maalis':
        for summary in L('.mar-pair summary').all():summary.tap()
        count+=5
    p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
    for a in L('a[rel~=sponsored]').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1150)
        a.tap()
    p.wait_for_timeout(400)
    assert len(set(hits))==len(hits)==count and set(hits)<=set(seen),(slug,len(hits),len(seen))
    assert not errors,errors
    c.close()
    hits.clear()
    seen.clear()
    print(slug,'PASS',count,'ad placements, click and visibility events',flush=True)

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Firefox',flush=True)
    br=(pw.webkit if webkit else pw.firefox).launch(headless=True)
    try:
        for case in cases:check(br,*case)
        c,p=context(br)
        for slug in ['tammi','helmi','syys']:
            p.goto(base+'/artikkelit/espanja-'+slug+'kuussa/',wait_until='load')
            p.locator('#mw-place').select_option('cadiz')
            assert p.locator('.mw-weather caption').inner_text()=='Cádiz'
        assert not errors,errors
        print('Other month guides OK',flush=True)
        c.close()
    finally:br.close()
