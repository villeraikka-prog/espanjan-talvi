"""Local and live directory smoke test. Intercept measurement and all partner navigation."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from threading import Thread
from playwright.sync_api import sync_playwright
import os,sys,json,subprocess
root=Path(__file__).resolve().parents[1]
class Site(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(root/"public"),**kwargs)
    def log_message(self,*args): pass
live="--live" in sys.argv
path="/kohteet/"
snap=os.environ.get("DIRECTORY_SNAP")
expected=json.loads(subprocess.check_output(["node","--input-type=module","-e",'import {events} from "./scripts/click-pages.mjs"; console.log(JSON.stringify(Object.keys(events).filter(k=>k.startsWith("/kohteet/|")&&k.includes("pari-"))))']))
def test(br,base,width,js=True):
    mobile=width<760
    c=br.new_context(has_touch=mobile,is_mobile=mobile,java_script_enabled=js,reduced_motion="reduce",viewport={"width":width,"height":864})
    p=c.new_page();p.set_default_timeout(24000);p.set_default_navigation_timeout(75000);errors=[];hits=[];seen=[]
    def intercept(route):
        req=route.request
        if '/mittaus/' in req.url:
            assert req.method=='POST' and 'referer' not in req.headers
            (hits if req.url.endswith('linkki') else seen).append(req.post_data)
            return route.fulfill(status=204)
        if req.url.startswith(base+'/') and not req.url.startswith(base+'/cdn-cgi/'):
            return route.continue_()
        return route.abort()
    c.route('**/*',intercept)
    p.on('pageerror',lambda e: errors.append(e.stack or str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    a=p.goto(base+path,wait_until='domcontentloaded')
    assert a.status==200;print(width,"loaded",flush=True);p.wait_for_load_state("networkidle",timeout=55000)
    L=p.locator
    assert L("h1").count()==1 and 'lomakohteet kartalla' in p.title()
    def size():
        assert not errors,errors
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(width,p.url)
    def shot(name):
        if snap:
            p.screenshot(path=f"{snap}-{width}-{name}.png")
    size()
    assert L("[data-destination-card]:visible").count()==24
    assert L("#kohdepari table").is_visible()
    if not js:
        assert not L(".pair-form").is_visible() and not L("[data-pair]:visible").count()
        assert not L("#atlas-place").is_visible() and not L("[data-locate]:visible").count()
        assert L(".pick-topic:visible").count()==8
        assert L("#pair-weather").is_visible() and L("#pair-budget").is_visible()
        c.close();print('No JS OK',flush=True);return
    shot('home')
    assert L(".pair-form").is_visible() and not L("#pair-stays a").count()
    assert len(expected)==34
    def months(n):
        for key in ["pair","pick","atlas"]:
            assert L("#"+key+"-month").input_value()==str(n),(n,key)
    def chosen(a,b):
        assert [L("#pair-"+x).input_value() for x in ["first","second"]]==[a,b]
        assert L("#pair-first option:disabled").get_attribute("value")==b
        assert L("#pair-second option:disabled").get_attribute("value")==a
    months(5);chosen("alicante","malaga")
    L("#pair-month").select_option("10")
    L("#lomatoiveet nav a").last.click();months(10)
    L("#atlas-month").select_option("3");months(3)
    L("#pick-month").select_option("2");months(2)
    locator=L("#atlas-place")
    assert locator.locator("option").count()==25
    if width in (320,390,1366):
        for key in L("[data-locate]").evaluate_all("aa=>aa.map(a=>a.dataset.locate)"):
            locator.select_option(key)
            pin=L(".atlas-pin[aria-current]:visible")
            assert pin.get_attribute("data-town-link")==key
            assert pin.get_attribute("href")==L("#atlas-guide").get_attribute("href")==f"/kohteet/{key}/?kuukausi=2"
            assert L("#atlas-result [data-pair]").get_attribute("data-pair").startswith(key+",")
            assert "undefined" not in L("#atlas-result").inner_text()
            size()
    locator.select_option(value="")
    L("#destination-search").fill("xabia")
    link=L("[data-locate=javea-xabia]")
    if mobile:link.tap()
    else:link.press("Enter")
    assert locator.input_value()=="javea-xabia"
    L("#atlas-result [data-pair]").click();chosen("javea-xabia","denia");months(2)
    L("[data-overview]:visible").click()
    assert not L("#atlas-result").is_visible() and not L(".atlas-pin[aria-current]").count()
    for name,total in [("Calpe",1),("Lo Pagan",1),("Mar Menor",3),("alikante",1),("Aurinkorannikko",2),("Xàbia",1),("zzzz",0)]:
        L("#destination-search").fill(name)
        assert L("[data-destination-card]:visible").count()==total,name
    L(".atlas-menu [data-coast=costa-blanca]").click()
    assert L("[data-destination-card]:visible").count()==8
    shortcut=L("#kartta [data-pair]:visible")
    a,b=shortcut.get_attribute("data-pair").split(",")
    shortcut.press("Enter");chosen(a,b);months(2)
    assert L("#kohdepari").evaluate("e=>e===document.activeElement")
    L("#clear-directory").click()
    shortcut=L("[data-destination-card] [data-pair]").last
    a,b=shortcut.get_attribute("data-pair").split(",")
    shortcut.click();chosen(a,b)
    L("#pair-first").select_option("la-manga-del-mar-menor")
    L("#pair-second").select_option("san-pedro-del-pinatar")
    assert "laguunin" in L("#pair-note").inner_text()
    L("#kohdepari").evaluate("e=>e.scrollIntoView({behavior:'instant'})")
    shot("long");size()
    if width in (390,1366):
        # Exercise every town and month, validating the displayed values against the source data.
        L("#pair-stays summary").click()
        p.wait_for_function("document.querySelector('#pair-stays a')")
        p.evaluate("""async () => {
          const {trips}=await import('/assets/trip-data.mjs');
          const {pairs}=await import('/assets/directory-choices.mjs');
          const $=s=>document.querySelector(s);
          const change=(e,v)=>{e.value=v;e.dispatchEvent(new Event('change'))};
          const eq=(x,y)=>{if(x!==y) throw new Error(x+' != '+y)};
          const ads=new Set();
          const first=$('#pair-first'),second=$('#pair-second');
          for(const [a,b,url] of pairs){
            change(first,a);change(second,b);
            eq($('#pair-story').hidden,false);eq($('#pair-story').pathname,url);
          }
          for(const [i,t] of trips.entries()){
            change(first,t.id);change(second,trips[(i+1)%trips.length].id);
            for(let m=1;m<=12;m++){
              change($('#pair-month'),m);
              const row=t.year[m-1];
              const fmt=v=>v.toFixed(1).replace('.',',')+' °C';
              const cells=[...document.querySelectorAll('#kohdepari tbody td:nth-child(2)')];
              eq(cells[0].textContent,fmt(row[0]));eq(cells[1].textContent,fmt(row[1]));
              eq(cells[2].textContent,['murcia','huelva'].includes(t.id)?'—':fmt(row[2]));
              eq(cells[3].textContent,row[3]+' mm');
              eq(new URL($('#pair-weather').href).searchParams.get('kuukausi'),String(m));
            }
            eq($('.pair-info > a').pathname,'/kohteet/'+t.id+'/');
            for(const a of document.querySelectorAll('.pair-searches>div:first-child a')){
              eq(a.rel,'sponsored');eq(a.target,'_blank');eq(a.referrerPolicy,'no-referrer');
              eq(a.textContent.includes('Mainoslinkki'),true);ads.add(a.href);
            }
            if(document.documentElement.scrollWidth>innerWidth+1)throw new Error('Overflow '+t.id);
          }
          eq(ads.size,34);
        }""")
        L("#pair-first").select_option("javea-xabia")
        L("#pair-second").select_option("denia")
        L("#pair-month").select_option("9");months(9)
        assert L("#pair-story").is_visible()
        L("#pair-stays summary").click()
        weather=L("#pair-weather").get_attribute("href")
        L("#pair-budget").click()
        L("#loma-sheet").wait_for()
        assert L("#loma-city").input_value()=="javea-xabia" and L("#loma-alt").input_value()=="denia"
        size()
        p.go_back(wait_until="networkidle")
        months(9);chosen("javea-xabia","denia")
        assert L("#pair-weather").get_attribute("href")==weather
        L("#pair-weather").click()
        p.wait_for_url(base+weather,wait_until="networkidle")
        head=L("#comparison-table-head").text_content()
        assert "Jávea" in head and "Dénia" in head,head
        size()
        p.goto(base+path,wait_until="networkidle")
        months(9);chosen("javea-xabia","denia")
        L("#pair-first").select_option("alicante")
        L("#pair-second").select_option("malaga")
        assert not L("#pair-stays a").count()
        hits.clear();seen.clear()
        L("#pair-stays summary").click()
        p.wait_for_function("document.querySelector('#pair-stays a')")
        p.evaluate("for (let t of ['click','auxclick']) window.addEventListener(t,e=>e.preventDefault())")
        for a in L("#pair-stays a").all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1250)
            if mobile:a.tap()
            else:a.press("Enter")
        p.wait_for_timeout(350)
        keys=[key for key in expected if key.endswith(("-alicante","-malaga"))]
        assert len(keys)==4
        if live:
            # site.js deliberately suppresses WebDriver traffic in production.
            assert not hits and not seen,(hits,seen)
        else:
            assert sorted(hits)==sorted(seen)==sorted(keys),(hits,seen,keys)
        shot("hotels")
    size()
    print(width,"OK",len(hits),"opens",len(seen),"views",flush=True)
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
