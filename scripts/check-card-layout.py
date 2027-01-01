"""Visual and interaction checks for directory cards. No partner or analytics requests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes,sys

base="https://espanjaopas.fi"
root=Path(__file__).resolve().parents[1]/"public"
def handle(r):
    url=r.request.url
    if not url.startswith(base+"/") or "/mittaus/" in url or "/cdn-cgi/" in url:return r.abort()
    if "--live" in sys.argv:return r.continue_()
    f=(root/urlsplit(url).path.strip("/")).resolve()
    if f.is_dir():f=f/"index.html"
    assert root in f.parents and f.is_file(),f
    typ="text/javascript" if f.suffix in [".js",".mjs"] else mimetypes.guess_type(f.name)[0]
    r.fulfill(path=f,content_type=typ or "application/octet-stream")

with sync_playwright() as pw:
    br=pw.webkit.launch() if "--webkit" in sys.argv else pw.chromium.launch(channel="chrome")
    p=br.new_page(reduced_motion="reduce",viewport={"width":390,"height":850})
    p.route("**/*",handle)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    L=p.locator
    p.goto(base+"/kohteet/",timeout=90000)
    L(".destination-directory-card .favorite").first.wait_for()
    cards=L(".destination-directory-card")
    assert cards.count()==24
    p.evaluate("Promise.all(Array.from(document.querySelectorAll('.destination-directory-card img'),img=>{img.loading='eager';return img.decode()}))")
    def check():
        assert p.evaluate("document.documentElement.scrollWidth<=innerWidth")
        bad=p.evaluate("""()=>[...document.querySelectorAll('.destination-directory-card,.destination-directory-card a,.destination-directory-card summary,.destination-directory-card button,.guide-directory-grid li')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+2).map(e=>e.innerText.slice(0,40))""")
        assert not bad,bad[:5]
    for width in [320,390,700,768,1280]:
        p.set_viewport_size({"width":width,"height":850})
        p.evaluate("document.fonts.ready.then(()=>true)")
        check()
        for card in [cards.first,cards.nth(12)]:
            summary=card.locator("summary")
            summary.click()
            assert card.locator("figcaption a").first.is_visible()
            check()
            if width<=700:
                assert summary.evaluate("e=>e.offsetWidth>e.closest('article').offsetWidth*.7")
            summary.click()
        if width<=700:
            assert cards.first.evaluate("e=>getComputedStyle(e).display==='grid'")
            assert cards.first.locator("img").evaluate("img=>img.offsetWidth<img.closest('article').offsetWidth*.5")
            descriptions=L(".destination-directory-card__body > p:not([class]):visible")
            assert descriptions.count()==0
            L(".directory-density").click()
            assert descriptions.count()==24
            check()
            L(".directory-density").click()
            assert descriptions.count()==0
            print("Page height",width,p.evaluate("document.body.scrollHeight"),flush=True)
        print("Cards OK",width,flush=True)
    p.set_viewport_size({"width":390,"height":850})
    p.evaluate("document.documentElement.style.fontSize='125%'")
    check()
    fav=cards.first.locator(".favorite")
    fav.click()
    assert fav.get_attribute("aria-pressed")=="true"
    fav.click()
    p.goto(base+"/artikkelit/")
    check()
    item=L("#kohdevertailut li").first
    url=item.locator("a").first.get_attribute("href")
    item.locator("p").click(force=True)
    p.wait_for_url(base+url)
    assert not errors,errors[:5]
    print("Guide navigation and credits OK",flush=True)
    br.close()
