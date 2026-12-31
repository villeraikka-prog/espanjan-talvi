"""Warm destinations. Intercept measurements and partner links."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys,os

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

errors=[];hits=[];seen=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:
        if '|internal|stage-' in (req.post_data or ''):return route.fulfill(status=204)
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

path="/artikkelit/milloin-espanjaan/"
def run(b):
    c,p=context(b,False)
    p.goto(base+path)
    assert p.locator('.sun-month').count()==12
    p.locator("#lampokuu-2 summary").click()
    assert p.locator("#lampokuu-2 table").is_visible()
    c.close()
    c,p=context(b)
    L=p.locator
    p.goto(base+path+'#lampokuu-2')
    L('#sun-select').wait_for()
    assert L('#sun-select').input_value()=="2"
    assert L('main h1').count()==1
    assert L('link[rel=canonical]').get_attribute('href')==base+path
    assert L(".sun-month:visible").count()==1
    assert p.evaluate("""async () => {
        const {trips}=await import('/assets/trip-data.mjs');
        return [...document.querySelectorAll('.sun-month')].every((card,m)=>{
            const stations=new Set();
            for(const metric of [0,1]){
                const best=Math.max(...trips.map(t=>t.year[m][metric]));
                for(const t of trips)if(t.year[m][metric]===best)stations.add(t.station);
            }
            const rows=[...card.querySelectorAll('tbody tr')].slice(2);
            return rows.length===stations.size && rows.every(row=>{
                const id=row.querySelector('a').pathname.split('/')[2];
                const t=trips.find(t=>t.id===id);
                const nums=[...row.querySelectorAll('td')].map(td=>parseFloat(td.innerText.replace(',','.')));
                return stations.delete(t.station) && [0,1,3].every((k,i)=>nums[i]===t.year[m][k]);
            });
        });
    }""")
    assert 'Murcia' in L('#lampokuu-2 table').inner_text()
    for w in [320,360,390,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=880))
        for m in range(1,13):
            L('#sun-select').select_option(str(m))
            card=L('#lampokuu-'+str(m))
            assert card.is_visible() and p.url.endswith('#lampokuu-'+str(m))
            assert card.locator('tbody tr').count()==(5 if m==11 else 4)
            assert card.locator('a[href^="/artikkelit/espanja-"]').count()==(0 if m in [7,8,12] else 1)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),(w,m)
            assert card.evaluate("""e=>Array.from(e.querySelectorAll("th,td")).every(t=>t.scrollWidth<=t.clientWidth+1&&t.getBoundingClientRect().right<=innerWidth+1)"""),(w,m)
            if os.getenv("SUN_SHOT") and w in [320,390,1440] and m in [1,11]:
                L(".sun-panel").evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
                p.wait_for_timeout(160)
                p.screenshot(path=os.getenv("SUN_SHOT")+str(w)+"-"+str(m)+".png")
        print(w,"OK",flush=True)
    L("#sun-select").select_option("1")
    assert "21,7" in L('#lampokuu-1 table').inner_text()
    L("#lampokuu-1 a[href^='#saakalenteri']").click()
    assert L("#year-city").input_value()=="kaikki"
    assert L("#year-grid button").first.get_attribute("aria-pressed")=="true"
    for i in range(4):
        L('label[for=warm-'+str(i)+']').click()
        assert L('.wy-'+str(i)+' details:visible').count()==12
    p.set_viewport_size(dict(width=390,height=844))
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ads=L("main [rel~=sponsored]").all()
    assert len(ads)==3
    for a in ads:
        a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1400)
        a.tap()
    p.wait_for_timeout(450)
    assert len(set(hits))==3 and set(hits)<=set(seen),(hits,seen)
    assert not errors,errors
    c.close()
    print("PASS deep links, 84 month views, no JS, calendar, rankings and 3 partner events",flush=True)
with sync_playwright() as pw:
    print("Testing", "live" if live else "local", "WebKit" if webkit else "Firefox",flush=True)
    b=(pw.webkit if webkit else pw.firefox).launch(headless=True)
    try: run(b)
    finally:b.close()
