"""Weather window and tracking. Never follow affiliate links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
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
    p.set_default_timeout(40000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


with sync_playwright() as pw:
    br=pw.webkit.launch() if webkit else pw.firefox.launch()
    for month,slug in [(10,'lokakuussa'),(11,'marraskuussa')]:
        url=base+'/artikkelit/espanja-'+slug+'/'
        c,p=context(br,False)
        p.goto(url)
        assert p.locator('[data-view]:visible').count()==2
        c.close()
        c,p=context(br)
        L=p.locator
        p.goto(url)
        L('.au-toggle button').first.wait_for()
        assert L('link[rel=canonical]').get_attribute('href')==url
        for width in [320,390,768,1440]:
            p.set_viewport_size({'width':width,'height':844})
            p.evaluate('document.fonts.ready.then(()=>true)')
            p.wait_for_function('document.documentElement.scrollWidth<=innerWidth',timeout=3000)
            if '--photos' in sys.argv and width in [320,1440]:
                L('.au-box').screenshot(path=f'../../outputs/au{month}-{width}.jpg')
        p.set_viewport_size({'width':390,'height':844})
        p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
        hits.clear()
        for a in L('[rel~=sponsored]').all():a.click()
        p.wait_for_timeout(500)
        assert len(set(hits))==4,hits
        q=c.new_page()
        for i in [1,0]:
            L('.au-toggle button').nth(i).click()
            assert L('[data-view]:visible').get_attribute('data-view')==str(i)
            links=L('.au-weeks a:visible').all()
            assert len(links)==2
            for a in links:
                q.goto(base+a.get_attribute('href'))
                _,m,d,t,*rain=a.get_attribute('href').split('#')[-1].split('-')
                q.wait_for_function("([m,d,t,r])=>['month','day','low'].every((k,i)=>document.getElementById('wk-'+k).value===[m,d,t][i])&&document.getElementById('wk-rain').checked===r",arg=[m,d,t,bool(rain)],timeout=8000)
        c.close()
        assert not errors,errors
        print(slug,'OK')
    br.close()
