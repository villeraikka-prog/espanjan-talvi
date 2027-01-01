"""Check all airport journeys without sending analytics or following partner links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys
root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
snap=os.getenv("DP_SNAP")
errors=[];hits=[]
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        if req.url.endswith("linkki"):hits.append(req.post_data)
        return route.fulfill(status=204)
    if not req.url.startswith(base+'/') or '/cdn-cgi/' in req.url:return route.abort()
    if live:return route.continue_()
    resource=urlsplit(req.url).path
    f=root/resource.strip('/')
    if f.is_dir():f=f/'index.html'
    typ='application/javascript' if f.suffix in ('.js','.mjs') else mimetypes.guess_type(f.name)[0]
    return route.fulfill(body=f.read_bytes(),content_type=typ or 'application/octet-stream')

def check(p,slug):
    hits.clear()
    url='/artikkelit/'+slug+'/'
    assert p.goto(base+url,wait_until="domcontentloaded").status==200
    L=p.locator
    assert L('link[rel=canonical]').get_attribute("href")=="https://espanjaopas.fi"+url
    if L('.ap-more').count():L('.ap-more summary').first.click()
    L('.ap-pocket summary').click()
    assert L('.ap-pocket strong[lang=es]:visible').count()==2
    assert L('.ap-pocket nav a').first.get_attribute('href')==L('#air-schedule').get_attribute('href')
    assert L('.ap-pocket nav a[href^="#"]').evaluate_all("aa=>aa.every(a=>document.getElementById(a.hash.slice(1)))")
    for w in [320,390,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(slug,w)
        if snap and 'fuengirolaan' in slug and w!=320:L('.ap-pocket').screenshot(path=snap+str(w)+'.jpg')
    p.set_viewport_size(dict(width=390,height=880))
    L('.ap-pocket a[href="#ehdinko"]').click()
    L('#air-time').fill("21:00")
    L('#air-depart').fill("22:00")
    L('#air-backup summary').click()
    L('#air-later').fill("23:00")
    def data():return L('#air-cases td').all_text_contents()
    assert data()==['15 min','1 h 15 min','Myöhässä','45 min','Myöhässä','15 min'],data()
    L('#air-later').fill("00:15")
    assert L('#air-later').get_attribute("aria-invalid")=='true'
    L('#air-tomorrow').check()
    assert data()[1]=='2 h 30 min' and '(+1)' in L('#air-other').inner_text(),data()
    p.set_viewport_size(dict(width=320,height=875))
    assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),slug
    if snap and 'torreviejaan' in slug:L('#air-backup').screenshot(path=snap+'backup.jpg')
    L('#air-depart').fill("21:43")
    assert L('#connection-action').is_visible()
    a=L('#air-backup a').last
    dest=a.get_attribute('href')
    assert L(dest).is_visible(),dest
    a.click()
    assert p.url.endswith(dest),p.url
    ads=L(dest+' a[rel~=sponsored]:visible')
    if not ads.count():ads=L('main a[rel~=sponsored][href*="kiwitaxi"]:visible')
    ad=ads.first
    assert 'kiwitaxi' in ad.get_attribute('href').lower()
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ad.click()
    p.wait_for_function("()=>true")
    p.wait_for_timeout(350)
    assert hits.count(url+"|internal|stage-calculator")== (0 if live else 1),hits
    assert len([s for s in hits if s.startswith(url+'|Kiwitaxi|')])==(0 if live else 1),hits
    assert not errors,errors
    print('PASS',slug,flush=True)

with sync_playwright() as pw:
    firefox='--firefox' in sys.argv
    br=(pw.firefox if firefox else pw.webkit).launch(headless=True)
    c=br.new_context(has_touch=True,is_mobile=not firefox,reduced_motion="reduce",viewport={'width':390,'height':844})
    c.route("**/*",handle)
    p=c.new_page()
    p.set_default_timeout(90000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    folders=sorted(root.glob('artikkelit/*lentokentalta*'),key=lambda f:('fuengirolaan' not in f.name,'torreviejaan' not in f.name,f.name))
    assert len(folders)==7
    try:
        for folder in folders[:2] if '--sample' in sys.argv else folders:check(p,folder.name)
        p.goto(base+'/espanja-ilman-autoa/?reitti=torrevieja#kuljetusvertailu',wait_until='domcontentloaded')
        L=p.locator
        L('details:has(> .air-timing) > summary').click()
        L('#air-time').fill("21:00")
        L('#air-depart').fill("22:00")
        L('#air-backup summary').click()
        L('#air-later').fill("00:05")
        L('#air-tomorrow').check()
        assert L('#air-cases').is_visible()
        L('#air-place').select_option("benidorm")
        assert not L('#air-later').input_value() and not L('#air-tomorrow').is_checked()
        assert not L('#air-cases').is_visible()
        L('#air-backup a').click()
        assert L('#air-quotes').evaluate("e=>e.open")
        assert not errors,errors
        print("PASS comparison route change and quote link",flush=True)
    finally:br.close()
