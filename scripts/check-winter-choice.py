"""Check winter preferences, pricing and budget without sending events or visiting merchants."""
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

with sync_playwright() as pw:
    br=(pw.webkit if webkit else pw.firefox).launch()
    for i,name in enumerate(["helmi","tammi","maalis"]):
        c,p=context(br)
        p.set_default_timeout(7000)
        url=base+"/artikkelit/espanja-"+name+"kuussa/#talvilomavertailu"
        p.goto(url,wait_until='load')
        L=p.locator
        assert not errors,errors
        assert L("#wm-month").input_value()==str([2,1,3][i])
        assert L(".wm details:visible").count()==6
        assert L(".wm [rel~=sponsored]").count()==17
        for width in [320,375,430,768,1024,1440]:
            p.set_viewport_size(dict(width=width,height=870))
            p.evaluate("document.querySelector('.wm').scrollIntoView({behavior:'instant'})")
            p.wait_for_timeout(150)
            assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),width
            if snap and i==0 and width in [375,1440]:p.screenshot(path=f"{snap}-{width}.jpg")
        p.set_viewport_size(dict(width=375,height=820))
        L("#wm-temp").select_option("21")
        assert not L(".wm details:visible").count()
        L("#wm-month").select_option("3")
        L("#wm-temp").select_option("20")
        assert L(".wm details:visible strong").all_text_contents()==["Murcia"]
        L("#wm-temp").select_option("0")
        L("#wm-car").check()
        assert L(".wm details:visible").count()==5
        L("#wm-swim").check()
        L(".wm summary").first.click()
        L("#wm-fuengirola-room").fill("600,50")
        L("#wm-fuengirola-verified").check()
        assert "105,00" in L(".wm-total").first.inner_text(),L(".wm-total").first.inner_text()
        L(".wm summary").nth(1).click()
        L("#wm-malaga-room").fill("600.50")
        assert "Edullisin" not in L("#wm-status").inner_text()
        L("#wm-malaga-verified").check()
        assert "Fuengirola, Málaga" in L("#wm-status").inner_text()
        L("#wm-malaga-room").fill("-2")
        assert L(".wm button").nth(1).is_disabled()
        L("#wm-kids").select_option("1")
        assert not L("#wm-fuengirola-verified").is_checked()
        assert not errors,errors
        if snap and not i:
            L(".wm summary").first.evaluate("e=>e.scrollIntoView({behavior:'instant'})")
            p.screenshot(path=f"{snap}-card.jpg")
        p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('a[rel~=sponsored]'))e.preventDefault()})")
        if "--all-ads" in sys.argv:
            L("#wm-car").uncheck()
            for card in L(".wm details").all():
                if not card.evaluate("e=>e.open"):card.locator("summary").click()
            for item in L(".wm a[rel~=sponsored]").all():
                item.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
                p.wait_for_timeout(1150)
                item.press("Enter")
            p.wait_for_timeout(350)
            clicks=[x for x in hits if "eo_wm" in x]
            assert len(clicks)==len(set(clicks))==17 and set(clicks)<=set(seen),(clicks,seen)
        link=L(".wm a[rel~=sponsored]").first
        link.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
        p.wait_for_timeout(1250)
        link.press("Enter")
        p.wait_for_timeout(350)
        assert any("eo_wm" in x for x in hits) and any("eo_wm" in x for x in seen),(hits,seen)
        L(".wm button").first.click()
        p.wait_for_url("**/budjetti/**")
        L("#loma-app").wait_for()
        assert L("#loma-stay").input_value()=="600,50"
        assert L("#loma-meal").input_value()=="75,00"
        assert L("#loma-children").input_value()=="1"
        assert L("#loma-limit").input_value()=="1500,00"
        assert "600" not in p.url
        for key in ["winter","wishes","destination","quote","winterbudget","winterad"]:
            assert sum(x.endswith("|stage-"+key) for x in hits)==1,(key,hits)
        assert not errors,errors
        c.close()
        hits.clear()
        seen.clear()
        print(name,"OK",flush=True)
    c,p=context(br,False)
    p.goto(url)
    assert p.locator(".wm details:visible").count()==6 and p.locator("#wm-month").is_hidden()
    c.close()
    br.close()
