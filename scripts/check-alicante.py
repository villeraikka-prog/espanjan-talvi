"""Local and live Alicante smoke test. Intercept measurement and all partner navigation."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import os,sys,json,subprocess
root=Path.cwd()
class Site(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(root/"public"),**kwargs)
    def log_message(self,*args): pass
live="--live" in sys.argv
path="/kohteet/alicante/"
snap=os.environ.get("ALC_SNAP")
expected=json.loads(subprocess.check_output(["node","--input-type=module","-e",'import {events} from "./scripts/click-pages.mjs"; console.log(JSON.stringify(Object.keys(events).filter(k=>k.startsWith("/kohteet/alicante/|"))))']))
stages={k for k in expected if "|internal|" in k}
expected=[k for k in expected if k not in stages]
assert len(expected)==6
def test(br,base,width,js=True):
    mobile=width<760
    c=br.new_context(has_touch=mobile,is_mobile=mobile,java_script_enabled=js,reduced_motion="reduce",viewport={"width":width,"height":864})
    p=c.new_page();p.set_default_timeout(24000);p.set_default_navigation_timeout(75000);errors=[];hits=[];seen=[]
    def intercept(route):
        req=route.request
        if '/mittaus/' in req.url:
            assert req.method=='POST' and 'referer' not in req.headers
            if "|internal|" in (req.post_data or ""):
                assert req.post_data in stages
                return route.fulfill(status=204)
            (hits if req.url.endswith('linkki') else seen).append(req.post_data)
            return route.fulfill(status=204)
        if req.url.startswith(base+'/') and not req.url.startswith(base+'/cdn-cgi/'):
            return route.continue_()
        return route.abort()
    c.route('**/*',intercept)
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    a=p.goto(base+path,wait_until='domcontentloaded')
    assert a.status==200;print(width,"loaded",flush=True);p.wait_for_load_state("networkidle",timeout=55000)
    L=p.locator
    assert L('h1').count()==1 and 'Alicante' in p.title()
    assert L('link[rel=canonical]').get_attribute('href')=='https://espanjaopas.fi'+path
    assert L("main a[rel~=sponsored]").count()==6
    assert L("script[type='application/ld+json']").count()>=2
    for s in L("script[type='application/ld+json']").all(): json.loads(s.text_content())
    def snapto(s):
        if snap and js and width in [320,390,1366]:p.screenshot(path=str(Path(snap)/("alc-"+str(width)+"-"+s+".png")))
    def size():
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),width
    snapto("top");size()
    if not js:
        assert L('.alc-atlas article:visible').count()==4 and L('.outing-plan:visible').count()==4
        assert L('.alc-map-frame img').count()==4
        c.close();print('No JS OK',flush=True);return
    L('.profile-actions a[href="#majoitusalueet"]').click()
    top=L('.alc-atlas')
    def check_map(i):
        assert L('.alc-atlas article:visible').count()==1
        assert top.locator('nav a').nth(i).get_attribute('aria-current')=='true'
        img=L('.alc-atlas article:visible img')
        img.evaluate('e=>e.decode()')
        assert img.evaluate("e=>e.naturalWidth===1400")
        size()
        snapto(str(i))
        assert not p.evaluate("""() => {
          const map=[...document.querySelectorAll('.alc-map-frame')].find(x=>x.offsetWidth);
          const m=map.getBoundingClientRect(),labels=[...map.querySelectorAll('.alc-pin > *')].map(e=>e.getBoundingClientRect());
          return labels.some((b,i)=>b.left<m.left-1||b.top<m.top-1||b.right>m.right+1||b.bottom>m.bottom+1||
          labels.some((a,j)=>j<i&&a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top))
        }"""),(width,i,"labels clipped or overlapping")
    assert L('#aluehaut a[target="_blank"][rel~=noopener][rel~=sponsored]').count()==2
    check_map(0)
    assert 'Luceros' in L('#alc-hint').inner_text()
    for i in [1,2,3]:
        L('.alc-pin a').nth(i-1).click()
        check_map(i)
        assert ['Luceros','Puerta del Mar','Avenida de Niza'][i-1] in L('#alc-hint').inner_text()
        top.locator('nav a').first.click()
    top.locator("nav a").last.press("Enter");check_map(3)
    p.evaluate("location.hash='majoitus-2'");p.wait_for_timeout(150);check_map(2)
    L('.alc-atlas article:visible a[href="#aluehinta"]').click()
    L('#alc-example').click()
    def bill():return ''.join(L('#alc-answer').inner_text().split())
    assert '510,00€' in bill() and '530,00€' in bill() and '4,00€' in bill(),bill()
    L('#aluehinta').evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
    size();snapto('price')
    L('#alc-A-1').fill('20')
    assert 'yhtäpaljon' in bill()
    L('#alc-A-1').fill('20,01')
    assert '0,01€halvempi' in bill() and 'kääntävät' in bill()
    L('#alc-nights').fill('0')
    assert '1–365' in bill()
    L('#alc-nights').fill('7')
    L('#alc-B-0').fill('-1')
    assert 'Tarkista' in bill()
    p.once('dialog',lambda d:d.accept())
    L('#alc-reset').click()
    assert 'yöhinnat' in bill()
    L('#aluehinta summary').click()
    L('.alc-short summary').click();assert L('.alc-short a').is_visible()
    for hours in [0,1]:
        L('.outing-pick').first.locator('button').nth(hours).click()
        for theme in range(4):
            L('.outing-pick').nth(1).locator('button').nth(theme).click()
            assert L('.outing-plan:visible').count()==1
            assert L('.outing-plan:visible li:visible').count()==2+hours
            assert L('.outing-map:visible').count()==1
            size()
    if width in (390,1366):
        # Earlier map and calculator checks may have legitimately exposed both booking links.
        assert not hits and set(seen)<=set(expected) and len(seen)==len(set(seen)),(hits,seen)
        p.goto("about:blank")
        seen.clear()
        p.goto(base+path,wait_until="networkidle",timeout=75000)
        # Simulated clicks and sub-second exposures must not reach the counter.
        first=L("main a[rel~=sponsored]").first
        first.evaluate("""a=>{
            a.addEventListener("click", e=>e.preventDefault(),{once:true});
            a.click();
            a.scrollIntoView({block:"center",behavior:"instant"});
        }""")
        p.wait_for_timeout(240)
        p.evaluate("window.scrollTo({top:0,behavior:'instant'})")
        p.wait_for_timeout(1100)
        assert not hits and not seen,(hits,seen)
        p.evaluate("for (let t of ['click','auxclick']) window.addEventListener(t,e=>e.preventDefault())")
        for a in L('main a[rel~=sponsored]').all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1250)
            if mobile:a.tap()
            else:a.press('Enter')
        p.wait_for_timeout(300)
        if live:
            assert not hits and not seen, "Production must exclude WebDriver traffic"
        else:
            assert sorted(hits)==sorted(seen)==sorted(expected),(hits,seen)
        if not mobile:
            L('main a[rel~=sponsored]').last.click(button='middle')
            p.wait_for_timeout(250)
            assert (len(hits),len(seen)) == ((0,0) if live else (7,6))
    assert not errors,errors
    print(width,'OK',len(hits),'opens',len(seen),'views',flush=True)
    c.close()
with ThreadingHTTPServer(("127.0.0.1",0),Site) as srv,sync_playwright() as pw:
    Thread(target=srv.serve_forever,daemon=True).start()
    base="https://espanjaopas.fi" if live else "http://127.0.0.1:"+str(srv.server_port)
    br=pw.chromium.launch(channel='chrome',headless=True,args=['--disable-background-networking'])
    for width in [390,320,1366,768,1024,360,430]: test(br,base,width)
    test(br,base,360,False)
    srv.shutdown()
    print("All checks passed on",base,flush=True)
    br.close()
