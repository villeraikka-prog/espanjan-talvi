"""Check destination photos, budget limits and guide navigation without sending events or visiting merchants."""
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
    c,p=context(br)
    L=p.locator
    p.set_default_timeout(12000)
    def inspect(selector,name):
        item=L(selector).first
        item.evaluate("e=>e.scrollIntoView({block:'start',behavior:'instant'})")
        p.wait_for_timeout(240)
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth+1"),name
        if snap:p.screenshot(path=snap+name+".jpg")
    p.goto(base+"/budjetti/")
    L('[data-holiday=pair]').click()
    L('#loma-city').select_option('fuengirola')
    L('#loma-limit').fill('1472')
    L('#loma-nights').fill('7')
    inspect('#loma-majoitushaku','stay')
    text=lambda:"".join(L("#loma-target").inner_text().split())
    assert all(i in text() for i in ['Fuengirola','86,00€','602,00€','ylittäärajan28,00€']),text()
    L('#loma-stay').fill("580")
    assert 'alittaarajan22,00€' in text(),text()
    L('#loma-nights').fill("0")
    assert "86,00€" not in text()
    L('#loma-nights').fill("7")
    L("#loma-place img").evaluate("i=>i.decode()")
    assert L("#loma-offers [rel~=sponsored] small").count()==2
    for a in L("#loma-offers [rel~=sponsored]").all():
        assert "1472" not in a.get_attribute("href")
    p.goto(base+"/kohteet/#kohdepari")
    for w in [320,390,768,1366]:
        p.set_viewport_size(dict(width=w,height=810))
        L("#pair-first").select_option("san-pedro-del-pinatar")
        L("#pair-second").select_option("denia")
        inspect("#kohdepari","pair"+str(w))
        inspect(".pair-info","photo"+str(w))
        assert L(".pair-info .choice-photo").count()==2
        for i,slug in enumerate(["san-pedro-del-pinatar","denia"]):
            photo=L(".pair-info .choice-photo").nth(i)
            assert photo.get_attribute("data-place")==slug
            photo.scroll_into_view_if_needed()
            photo.locator("img").evaluate("i=>i.decode()")
            photo.locator("summary").click()
            assert photo.locator("details a").first.is_visible()
            photo.locator("summary").click()
    p.goto(base+"/artikkelit/espanja-helmikuussa/")
    p.set_viewport_size(dict(width=375,height=800))
    inspect("#saa","chapter")
    index=L(".guide-index").first
    index.locator("summary").click()
    assert index.locator("[aria-current=location]").get_attribute("href")=="#saa"
    index.locator("summary").press("Escape")
    assert not index.locator("details").evaluate("d=>d.open")
    index.locator("summary").click()
    index.locator("a[href='#uinti']").click()
    assert p.url.endswith("#uinti")
    assert not errors,errors
    print(base if live else "local","webkit" if webkit else "firefox","OK")
    br.close()
