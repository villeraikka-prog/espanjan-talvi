"""Check the six GSC entry pages without sending events or visiting merchants."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,os,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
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

paths=['artikkelit/espanja-toukokuussa','artikkelit/alicanten-lentokentalta-torreviejaan','kohteet/los-alcazares','artikkelit/malagan-lentokentalta-fuengirolaan','kohteet/san-pedro-del-pinatar','kohteet/guardamar-del-segura']
with sync_playwright() as pw:
    br=(pw.webkit if webkit else pw.firefox).launch()
    c,p=context(br)
    for i,path in enumerate(paths):
        assert p.goto(base+"/"+path+"/",wait_until="domcontentloaded").status==200
        p.locator(".travel-answer").wait_for()
        assert p.locator('link[rel=canonical]').get_attribute("href")==base+"/"+path+"/"
        assert p.locator("main h1").count()==1
        links=p.locator(".travel-answer a")
        assert links.count()==2
        for w in [320,375,430,768,1024,1440]:
            p.set_viewport_size(dict(width=w,height=830))
            p.evaluate("document.fonts.ready")
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(path,w)
            assert p.evaluate("""[...document.querySelectorAll('.travel-answer>div')].every(row=>{
              const r=row.getBoundingClientRect();
              return r.height>=44 && r.left>=0 && r.right<=innerWidth && row.scrollWidth<=row.clientWidth+1
            })"""),(path,w)
            dark=path.startswith("kohteet/")
            assert p.locator(".travel-answer dd").first.evaluate("e=>getComputedStyle(e).color")==("rgb(255, 255, 255)" if dark else "rgb(24, 63, 59)")
            assert links.first.evaluate("e=>getComputedStyle(e).color")==("rgb(255, 220, 155)" if dark else "rgb(17, 94, 85)")
            if snap and w in (320,375,1440):
                p.screenshot(path=f"{snap}-{i}-{w}.jpg",quality=75)
        p.set_viewport_size(dict(width=375,height=790))
        for j in range(2):
            a=links.nth(j)
            target=a.get_attribute('href')
            a.tap() if webkit else a.press('Enter')
            p.locator(target).wait_for(state="visible",timeout=4500)
            assert p.url.endswith(target),(p.url,target)
        ads=p.locator('main a[rel~=sponsored]:visible')
        assert ads.count()>0
        p.evaluate("window.addEventListener('click',e=>e.preventDefault())")
        a=ads.first
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1200)
        hits.clear()
        a.press("Enter")
        p.wait_for_timeout(450)
        assert len(hits)==1 and path in hits[0],(path,hits)
        print(path,"OK",flush=True)
    assert not errors,errors[:5]
    br.close()
