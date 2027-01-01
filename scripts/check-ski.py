"""Family holiday paths, hotel quotes and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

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
    p.set_default_timeout(15000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p

ski="/artikkelit/hiihtoloma-espanjassa/"
feb="/artikkelit/espanja-helmikuussa/"
def check_page(p):
    for w in (320,375,390,430,768,1024,1440):
        p.set_viewport_size({"width":w,"height":864})
        assert p.evaluate("document.documentElement.scrollWidth <= window.innerWidth"),(p.url,w)
        assert not p.evaluate("""()=>[...document.querySelectorAll('.ski-pair,.ski-tally,.ski-pair a,.ski-hotels-list article,.ski-quotes .ski-ads a,.guide-actions a')].filter(e=>e.clientWidth>0 && e.scrollWidth>e.clientWidth+1).map(e=>e.outerHTML.slice(0,90))"""),(p.url,w)
    p.set_viewport_size({"width":390,"height":844})

def run(b):
    c,p=context(b,False)
    p.goto(base+ski)
    assert p.locator('.ski-hotels-list article').count()==4
    assert p.locator('.ski-quotes [rel=sponsored]:visible').count()==3
    assert not p.locator('#ski-quotes').is_visible()
    assert p.locator('.snow td a:visible').count()==6
    c.close()
    c,p=context(b)
    L=p.locator
    p.goto(base+feb)
    for w in [320,390,768,1440]:
        p.set_viewport_size(dict(width=w,height=850))
        assert L('.snow table').evaluate("e=>e.scrollWidth<=e.clientWidth+1 && e.getBoundingClientRect().right<=innerWidth")
        if '--snap' in sys.argv and w in [320,1440]:
            L('.snow').scroll_into_view_if_needed()
            L('.snow').screenshot(path='../../outputs/snow'+str(w)+'.png')
    links=L('.snow td a').evaluate_all("aa=>aa.map(a=>a.href)")
    assert L('.snow td b').all_text_contents()==['15/25','14/25','17/25','14/25','21/25','18/24']
    for i,link in enumerate(links):
        p.goto(link)
        n=8+i//2
        city='alicante' if i%2 else 'malaga'
        p.wait_for_function('''([n,city])=>document.querySelector('#season-mode')?.value==='ski'
          && document.querySelector('#season-city').value===city
          && document.querySelectorAll('#season-tool button[data-month]')[n-8]?.getAttribute('aria-pressed')==='true' ''',arg=[n,city])
        assert L('#season-ski a').get_attribute('href')==ski+'#loma-'+str(n)
        assert L('#season-search').get_attribute('href')=='#viikko-'+city
    L('#season-ski a').click()
    L('#ski-quotes').wait_for()
    assert L('.ski-weeks button').last.get_attribute('aria-pressed')=='true'
    assert L('#ski-weather').get_attribute('href').endswith('-10')
    L('[data-fare=stay]').first.fill('1234')
    L('.ski-weeks button').first.click()
    assert L('[data-fare=stay]').first.input_value()!='1234'
    assert '22 al 28 de febrero' in L('#ski-message').inner_text()
    L('.ski-weeks button').last.click()
    assert L('[data-fare=stay]').first.input_value()=='1234'
    for path in ['/kohteet/fuengirola/','/artikkelit/malagan-lentokentalta-fuengirolaan/',feb]:
        p.goto(base+path)
        assert L('a[data-next=ski-pools]').get_attribute('href')==ski+'#allas'
        check_page(p)
    L('.guide-actions a[href="#lomaviikko"]').tap()
    p.wait_for_url('**/#lomaviikko')
    L('a[data-next=ski-pools]').tap()
    p.wait_for_url('**/hiihtoloma-espanjassa/#allas')
    L('#ski-compare').wait_for()
    assert (not hits if live else feb+'|internal|ski-pools' in hits),hits
    assert L('[rel~=sponsored]').count()==12
    assert L('.ski-hotels-list summary').count()==4
    L('.ski-hotels-list summary').nth(2).tap()
    assert L('.ski-hotels-list details').nth(2).get_attribute('open') is not None
    L('.ski-weeks button').last.tap()
    assert '8 al 14 de marzo' in L('#ski-message').inner_text()
    assert L('.ski-climate .selected[data-month="3"]').count()==3
    check_page(p)
    assert not L('#ski-alt').is_visible()
    def compact(sel):return ''.join(L(sel).first.inner_text().split())
    assert compact('[data-total]')=='2938,00€',compact('[data-total]')
    L('#ski-compare').tap()
    assert L('#ski-alt').is_visible()
    assert not L('#ski-alt a').is_visible()
    check_page(p)
    for sel,v in [('stay','1 020,50'),('transfer','35.75'),('other','12')]:
        L('#ski-alt [data-fare='+sel+']').fill(v)
    assert compact('#ski-alt [data-total]')=='2906,25€'
    assert '31,75' in compact('#ski-difference')
    for bad in ['100000','-4','1.200,50','abc']:
        L('#ski-alt [data-fare=other]').fill(bad)
        assert not L('#ski-alt a').is_visible() and L('#ski-error').inner_text()
    L('#ski-alt [data-fare=other]').fill('43,75')
    assert 'yhtä paljon' in L('#ski-difference').inner_text()
    L('#ski-alt [data-fare=other]').fill('12')
    L('#ski-compare').tap()
    assert not L('#ski-alt').is_visible()
    L('#ski-compare').tap()
    assert '31,75' in compact('#ski-difference')
    hits.clear()
    # Prevent the native navigation after the site's document listener has run.
    p.evaluate("""window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})""")
    for a in L('.ski-quotes a[rel~=sponsored]').all():
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1200)
        a.tap()
    p.wait_for_timeout(350)
    assert (not hits and not seen if live else len(set(hits))==3 and set(hits)<=set(seen)),(hits,seen)
    L('#ski-alt .ski-action').tap()
    p.wait_for_url('**/budjetti/**')
    L('#loma-app').wait_for()
    assert '1020' not in p.url and '35.75' not in p.url
    assert L('#loma-city').input_value()=='fuengirola'
    assert L('#loma-children').input_value()=='2'
    assert compact('#loma-total')=='2906,25€',compact('#loma-total')
    assert L('#loma-other').input_value()=='12,00'
    assert (not hits if live else ski+'|internal|ski-budget-B' in hits),hits
    assert p.evaluate("sessionStorage.getItem('eo:fuengirola:week:1')") is None
    p.reload()
    L('#loma-app').wait_for()
    assert compact('#loma-total')=='2938,00€'
    assert 'alkuperäisen' in L('#loma-plan-note').inner_text()
    assert not errors,errors
    c.close()
    print('PASS: 4 guides, 7 widths, scripts off, 2 quotes, 3 sponsored links, internal events, handoff & fallback')

with sync_playwright() as pw:
    print('Testing', 'live' if live else 'local', 'WebKit' if webkit else 'Edge' if '--edge' in sys.argv else 'Firefox',flush=True)
    b=pw.chromium.launch(channel="msedge") if "--edge" in sys.argv else (pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
