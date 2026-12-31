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
    url=base+"/artikkelit/javea-vai-denia/"
    c,p=context(br)
    L=p.locator
    p.goto(url)
    p.set_default_timeout(6500)
    L("#jd-calc").wait_for()
    assert L("[rel~=sponsored]").count()==11
    for w in [320,375,430,768,1024,1440]:
        p.set_viewport_size(dict(width=w,height=810))
        p.evaluate("document.querySelector('#majoitushinta').scrollIntoView({behavior:'instant'})")
        p.wait_for_timeout(180)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),w
        if snap and w in [375,1440]:p.screenshot(path=f"{snap}-{w}.jpg")
    p.set_viewport_size(dict(width=375,height=810))
    for i,ids in enumerate(["32","23","11","22"]):
        L("#jd-presets button").nth(i).click()
        for j,k in enumerate(ids):assert L(f"#jd-read{j}").get_attribute("href").endswith("#alue-"+k)
    L("#jd-area0").press("ArrowUp")
    L("#jd-area0").press("Enter")
    L("#jd-area0").select_option("3")
    L("#jd-mode0").select_option("taxi")
    L("#jd-mode1").select_option("taxi")
    assert L("[data-offer=ja]:visible,[data-offer=da]:visible").count()==2
    L("#jd-airport0").select_option("v")
    L("#jd-airport1").select_option("v")
    assert L("[data-offer=jv]").is_visible() and not L("[data-offer=da]").is_visible()
    L("#jd-mode1").select_option("car")
    ad=L("[data-offer=car]")
    p.evaluate("window.addEventListener('click',e=>{if(e.target.closest('[rel~=sponsored]'))e.preventDefault()})")
    ad.scroll_into_view_if_needed()
    p.wait_for_timeout(1400)
    ad.press("Enter")
    for key,v in dict(stay0="500,25",stay1="500.25",n2="1").items():L("#jd-"+key).fill(v)
    assert "yhtä paljon" in L("#jd-result").inner_text()
    L("#jd-stay1").fill("-1")
    assert L("#pair-transfer").is_disabled()
    for key,v in dict(stay1="450",flight0="300",flight1="300",transfer0="30",car1="150").items():L("#jd-"+key).fill(v)
    assert "69,75" in L("#jd-result").inner_text()
    if snap:L("#jd-calc").screenshot(path=snap+"-calc.jpg")
    L("#pair-transfer").click()
    p.wait_for_url("**/budjetti/**")
    L("#loma-app").wait_for()
    for k,v in dict(stay="500,25",children="1",transfer="30,00").items():assert L("#loma-"+k).input_value()==v,k
    assert L("#compare-stay").input_value()=="450,00"
    assert L("#compare-car").input_value()=="150,00"
    assert "500" not in p.url
    assert any("eo_jd_car" in x for x in hits) and any("eo_jd_car" in x for x in seen),(hits,seen)
    for k in ["visit","preferences","plan","calculator","pair-budget"]:
        if webkit and k=="preferences":continue # WebKit select_option sends synthetic input
        assert sum(x.endswith("|stage-"+k) for x in hits)==1,(k,hits)
    c.close()
    c,p=context(br,False)
    p.goto(url)
    assert p.locator("#jd-places [rel~=sponsored]:visible").count()==4
    for city in ["javea-xabia","denia"]:
        p.goto(base+"/kohteet/"+city+"/")
        assert p.locator("a[href$='javea-vai-denia/#majoitushinta']").count()
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    assert not errors,errors
    br.close()
    print(base if live else "local", "webkit" if webkit else "firefox","OK")
