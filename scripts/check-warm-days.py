"""Recompute warm-day means independently for all three thresholds. Block analytics and external requests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

root=Path(__file__).resolve().parents[1]/"public"
base="https://espanjaopas.fi" if "--live" in sys.argv else "https://localhost"
live="--live" in sys.argv
webkit="--webkit" in sys.argv

errors=[];cache={}
def handle(route):
    req=route.request
    if '/mittaus/' in req.url:return route.fulfill(status=204)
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


import json
from decimal import Decimal, ROUND_HALF_UP
from datetime import date
data=json.loads((root/"assets/week-observations.json").read_text("utf8"))

def expected(m,low):
    temp=data["malaga" if m==2 else "alicante"]["temp"]
    sets=[]
    for year in range(2002,2027):
        offsets=[(date(year,m,d)-date(2002,1,1)).days for d in [1,15,22 if m==2 else 25]]
        weeks=[temp[o:o+7] for o in offsets]
        if all(None not in w for w in weeks):
            sets.append([sum(t>=10*low for t in w) for w in weeks])
    def formatted(values):
        mean=Decimal(sum(values))/len(sets)
        return str(mean.quantize(Decimal("0.1"),rounding=ROUND_HALF_UP)).replace(".",",")+" pv"
    return [formatted(values) for values in zip(*sets)]

def run(br):
    for js in [False,True]:
        c,p=context(br,js)
        L=p.locator
        for m,slug in [(1,"tammi"),(2,"helmi"),(5,"touko")]:
            url=base+"/artikkelit/espanja-"+slug+"kuussa/"
            assert p.goto(url).status==200
            assert L("h1").count()==1
            assert L("link[rel=canonical]").get_attribute("href")==url.replace(base,"https://espanjaopas.fi")
            assert L("main [rel~=sponsored]").count()==(6 if m==5 else 23)
            levels=[22,25,28] if m==5 else [16,18,20]
            assert L(".warm-chart b").all_text_contents()==expected(m,levels[1])
            if not js:
                assert L("#warm-limit").is_hidden()
                continue
            L("#warm-limit").wait_for()
            for width in [320,360,390,430,768,1024,1366]:
                p.set_viewport_size(dict(width=width,height=890))
                assert p.evaluate("""()=>document.documentElement.scrollWidth<=innerWidth &&
                  [...document.querySelectorAll('.warm-days,.warm-chart,.warm-chart li,.warm-chart select')].every(e=>e.scrollWidth<=e.clientWidth+1)"""),(slug,width)
                if '--snap' in sys.argv and width in [320,1366]:
                    L(".warm-days").screenshot(path=f"../../outputs/monthC-{slug}-{width}.png")
            for low in levels:
                L("#warm-limit").select_option(str(low))
                assert L(".warm-chart b").all_text_contents()==expected(m,low)
                assert str(low) in L(".warm-chart strong").inner_text()
            p.set_viewport_size(dict(width=390,height=844))
            link=L('.warm-days a[href^="#"]')
            target=link.get_attribute('href')
            link.tap()
            p.wait_for_url(url+target)
            L(target).wait_for()
            assert L(target+' [rel~=sponsored]').count()>=1
            dest=L('.warm-days a[href^="/kohteet/"]')
            path=dest.get_attribute("href")
            dest.tap()
            p.wait_for_url(base+path)
            L("#majoitusalueet").wait_for()
            print(slug,"OK",flush=True)
        c.close()
    assert not errors,errors

with sync_playwright() as pw:
    b=(pw.webkit if webkit else pw.firefox).launch()
    try: run(b)
    finally:b.close()
