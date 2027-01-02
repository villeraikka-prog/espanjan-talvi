"""City itineraries regression. No real partner navigation or production events."""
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
    p.set_default_timeout(35000)
    p.set_default_navigation_timeout(85000)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    return c,p


from urllib.parse import parse_qs

def params(a):
    return parse_qs(urlsplit(a.get_attribute('href')).query)

with sync_playwright() as pw:
    br=(pw.webkit if webkit else pw.firefox).launch()
    for city,count,ads in [('alicante',4,6),('malaga',4,8),('fuengirola',3,10)]:
        for width,js in [(320,True),(1366,True),(390,False)]:
            c,p=context(br,js)
            p.set_viewport_size(dict(width=width,height=850))
            L=p.locator
            assert p.goto(base+'/kohteet/'+city+'/',wait_until='load').status==200
            assert L('h1').count()==1
            assert L('main a[rel~=sponsored]').count()>=ads-(4 if not js and city=='fuengirola' else 0)
            assert L('.profile-actions a').first.get_attribute('href')==('#fuengirola-kartta' if city=='fuengirola' else '#paivaohjelma')
            assert L('.outing-plan:visible').count()==(1 if js else count)
            for i in range(count):
                card=L('#retki-'+str(i))
                if js:L('.outing-pick').nth(1).locator('button').nth(i).click()
                for length in ([0,1] if js else [1]):
                    if js:L('.outing-pick').first.locator('button').nth(length).click()
                    assert card.is_visible()
                    route=params(card.locator('.outing-map:visible'))
                    links=card.locator('.station-walk:visible a')
                    back=params(links.last)
                    assert back['origin']==route['destination']
                    assert back['travelmode']==['walking']
                    if links.count()==2:assert params(links.first)['destination']==route['origin']
                    if city=='fuengirola' and i==1:assert ('Los Boliches' if not length else 'Fuengirola') in back['destination'][0]
                    for a in card.locator('.outing-stay:visible a').all():
                        assert L(a.get_attribute('href')).count()==1
                    assert not errors,errors
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(city,width)
                if i==1 and js and width==320 and '--snap' in sys.argv:
                    card.screenshot(path='../../outputs/'+city+'-e.png')
            print(city,width,'OK',flush=True)
            c.close()
    br.close()
