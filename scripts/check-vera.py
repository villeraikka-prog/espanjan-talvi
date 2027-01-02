"""Local and live Vera smoke test. Intercept measurement and all partner navigation."""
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
path="/kohteet/vera/"
snap=os.environ.get("VERA_SNAP")
expected=json.loads(subprocess.check_output(["node","--input-type=module","-e",'import {events} from "./scripts/click-pages.mjs"; console.log(JSON.stringify(Object.keys(events).filter(k=>k.startsWith("/kohteet/vera/|")&&!k.includes("|internal|"))))']))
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
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('response',lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
    a=p.goto(base+path,wait_until='domcontentloaded')
    assert a.status==200;print(width,"loaded",flush=True);p.wait_for_load_state("networkidle",timeout=55000)
    L=p.locator
    assert L("h1").count()==1 and 'Vera Playa vai Vera Pueblo' in p.title()
    def size():
        assert not errors,errors
        assert p.evaluate("document.documentElement.scrollWidth <= innerWidth+1"),(width,p.url)
    def shot(target,label):
        if snap:
            L(target).first.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
            p.wait_for_timeout(145)
            p.screenshot(path=f"{snap}-{width}-{label}.png")
    size()
    assert L("main a[rel~=sponsored]").count()==len(expected)==5
    assert L(".vc-stays article").count()==3
    assert L(".vc-stays a[rel~=sponsored]").count()==2
    assert L(".vera-beaches>li").count()==4
    L(".profile-actions a[href='#majoitusalueet']").click()
    L("#vera-map img").evaluate("e=>e.decode()")
    assert L("#vera-map img").evaluate("e=>e.naturalWidth===1240")
    shot(".vera-pick","pick")
    shot("#vera-map","map")
    assert L(".vera-pick a[href^='#alue-']").count()==4
    assert L("#vera-talvi").count()==1
    assert L("a[href*='kohde=vera#autottomuustesti']").count()>=1
    if not js:
        assert L(".vera-area:visible").count()==4 and L("#vera-reference tbody tr:visible").count()==7
        assert L("#vera-tool").is_hidden()
        size()
        c.close();print("No JS OK",flush=True);return
    assert p.evaluate("""() => {
        const box=document.querySelector('.vera-pins').getBoundingClientRect();
        const pins=Array.from(document.querySelectorAll('.vera-pins a'),a=>a.getBoundingClientRect());
        const tabs=document.querySelector(".vera-tabs").getBoundingClientRect();
        return box.left>=0 && box.right<=innerWidth && tabs.right<=innerWidth && pins.length===4 && pins.every((b,i)=>b.height>=44 && b.left>=box.left-1 && b.right<=box.right+1 &&
            !pins.some((a,j)=>j<i && a.bottom>b.top && a.top<b.bottom && a.right>b.left && a.left<b.right));
    }"""),(width,"touch targets clipped or overlapping")
    L('.profile-actions a[href="#vera-pueblo"]').click()
    for a,b in [(4,0),(0,4)]:
        direction=L(f'.vera-directions [data-ride="{a},{b}"]')
        direction.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        if mobile: direction.tap()
        else: direction.click()
        p.wait_for_url("**/#rantabussi")
        assert L("#vera-from").input_value()==str(a) and L("#vera-to").input_value()==str(b)
    L(".place-tools summary").first.click()
    L('.place-tools a[href="#vera-vertailu"]').first.click()
    shot("#vera-vertailu","coast")
    shot(".vc-plan","plan")
    L("#vc-prices summary").click()
    for key,val in zip(["stay-0","stay-1","stay-2","trip"],["500","520","510","5.50"]):
        L("#vc-"+key).fill(val)
    assert [s.split(",")[0] for s in L("#vc-cost strong").all_text_contents()]==["522","542","532"]
    L("#vc-1").select_option("0")
    assert "511,00" in L("#vc-cost").inner_text()
    shot("#vc-prices","prices")
    size()
    L("#vc-trip").fill("-1")
    assert L("#vc-cost strong").count()==0
    L("#vc-clear").click()
    assert L("#vc-stay-0").input_value()==""
    L("#vc-1").select_option("2")
    L("#vc-prices summary").click()
    assert L("#vc-answer strong").all_text_contents()==["2 h 20 min","1 h 30 min","2 h 10 min"]
    assert L("#vc-answer .vc-best").count()==1
    assert p.evaluate("""() => {
        const inputs=[0,1,2].map(n=>document.getElementById("vc-"+n));
        for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){
          inputs.forEach((f,i)=>f.value=[a,b,c][i]);
          inputs[0].dispatchEvent(new Event('change'));
          const sums=[25*b+45*c,25*a+20*c,45*a+20*b];
          const best=Array.from(document.querySelectorAll('#vc-answer .vc-best'));
          if(!a&&!b&&!c){if(best.length)return false;continue}
          const actual=Array.from(document.querySelectorAll('#vc-answer strong')).map(n=>n.textContent);
          if(actual.length!==3||sums.some((t,i)=>actual[i]!==[t>=60?Math.floor(t/60)+' h':'',t%60||!t?(t%60)+' min':''].filter(Boolean).join(' ')))return false;
          if(best.length!==sums.filter(t=>t===Math.min(...sums)).length)return false;
        }
        return true;
    }""")
    size()
    L(".vera-pick a[href='#alue-3']").click()
    L("#alue-3").wait_for()
    assert "Puerto Rey" in L("#vera-locate").inner_text()
    for i in [3,0,1,2]:
        pin=L(".vera-pins a").nth(i)
        if mobile: pin.tap()
        else: pin.click()
        assert L(".vera-area:visible").count()==1 and L("#alue-"+str(i+1)).is_visible()
        assert L(".vera-tabs a").nth(i).get_attribute("aria-current")=="true"
        assert L(".vera-area:visible a[href*='google.com/maps/search']").count()==1
        size()
    L(".vera-tabs a").last.press("Enter")
    assert L("#alue-4").is_visible()
    L("#alue-4 a[data-ride]").click()
    def times():
        return L("#vera-result strong").all_text_contents()
    def chosen(a,b):
        assert L("#vera-from").input_value()==str(a) and L("#vera-to").input_value()==str(b)
    assert L("#vera-hours").inner_text()=="2 h 30 min viikossa"
    L("#vera-count").select_option("6")
    assert L("#vera-hours").inner_text()=="5 h viikossa"
    chosen(4,0);assert times()==['25 min','25 min']
    if not L(".vera-trips").is_visible():
        L("details:not([open]):has(.vera-trips) > summary").click()
    L(".vera-trips a[data-ride]").first.click()
    chosen(4,5);assert times()==['10 min','5 min']
    L("#vera-swap").click()
    chosen(5,4);assert times()==['5 min','10 min']
    L("#vera-from").select_option("7");L("#vera-to").select_option("1")
    assert times()==["40 min","44 min"]
    shot("#rantabussi","bus")
    # Check every ordered pair against the two published example runs.
    p.evaluate("""() => {
        const from=document.getElementById('vera-from'), to=document.getElementById('vera-to');
        const out=[0,16,18,20,25,35,45,60],back=[55,40,37,35,30,25,15,0];
        for(let i=0;i<8;i++)for(let j=0;j<8;j++){
          if(i===j)continue;
          from.selectedIndex=i;to.selectedIndex=j;
          to.dispatchEvent(new Event('change'));
          const actual=Array.from(document.querySelectorAll('#vera-result strong'),v=>parseInt(v.textContent));
          const expected=[Math.abs(out[i]-out[j]),Math.abs(back[i]-back[j])];
          if (i>j)expected.reverse();
          const mins=6*(expected[0]+expected[1]);
          const label=[Math.floor(mins/60)?Math.floor(mins/60)+' h':'',mins%60?mins%60+' min':''].filter(Boolean).join(' ');
          if(document.querySelector('#vera-hours').textContent!==label+' viikossa')throw Error('weekly duration');
          if(String(actual)!==String(expected)||!from.options[j].disabled||!to.options[i].disabled)throw Error(i+' to '+j);
          if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Overflow '+i+'-'+j);
        }
    }""")
    L("#vera-reference summary").click()
    shot("#vera-reference","table")
    assert L("#vera-reference table").evaluate("""e=>{
        const box=e.parentElement.getBoundingClientRect();
        return Array.from(e.querySelectorAll('th,td')).every(c=>c.getBoundingClientRect().right<=box.right+1 && c.scrollWidth<=c.clientWidth+1);
    }"""),(width,'bus table')
    size()
    if width in (390,1366):
        p.goto(base+path+"#alue-2",wait_until="networkidle")
        p.reload(wait_until="networkidle")
        L("#alue-2").wait_for(state="visible")
        assert L("#alue-2").is_visible()
        L("#alue-2 a[data-ride]").click()
        chosen(1,0);assert times()==["15 min","16 min"]
        # Never open an affiliate network. The browser requests are intercepted above.
        p.evaluate("for (let t of ['click','auxclick']) window.addEventListener(t,e=>e.preventDefault())")
        for a in L("main a[rel~=sponsored]").all():
            a.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
            p.wait_for_timeout(1250)
            if mobile:a.tap()
            else:a.press("Enter")
        p.wait_for_timeout(350)
        ads=[x for x in hits if "|internal|" not in x]
        if live:
            assert not hits and not seen
        else:
            assert sorted(ads)==sorted(expected) and set(seen)==set(expected),(hits,seen,expected)
    size()
    print(width,"OK, all 56 journeys",sum("|internal|" not in x for x in hits),"opens",len(set(seen)),"offers viewed",flush=True)
    c.close()
with ThreadingHTTPServer(("127.0.0.1",0),Site) as srv,sync_playwright() as pw:
    Thread(target=srv.serve_forever,daemon=True).start()
    base="https://espanjaopas.fi" if live else "http://127.0.0.1:"+str(srv.server_port)
    br=pw.webkit.launch() if '--webkit' in sys.argv else pw.chromium.launch(channel='msedge',headless=True,args=['--disable-background-networking'])
    for width in ([390,320,1366] if "--short" in sys.argv else [390,320,1366,768,1024,360,430]): test(br,base,width)
    test(br,base,360,False)
    srv.shutdown()
    print("All checks passed on",base,flush=True)
    br.close()
