"""Stay mode, prices and calculator handoffs. Block analytics and external requests."""
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
import mimetypes
import sys

live = "--live" in sys.argv
base = "https://espanjaopas.fi" if live else "https://localhost"
root = Path(__file__).resolve().parents[1] / "public"
errors = []


def route_request(route):
    url = route.request.url
    if not url.startswith(base + "/") or "/cdn-cgi/" in url:
        return route.abort()
    if "/mittaus/" in url:
        return route.fulfill(status=204)
    if live:
        return route.continue_()
    path = (root / urlsplit(url).path.strip("/")).resolve()
    assert root in path.parents or path == root
    if path.is_dir():
        path /= "index.html"
    mime = "application/javascript" if path.suffix in [".js", ".mjs"] else mimetypes.guess_type(path.name)[0]
    route.fulfill(body=path.read_bytes(), content_type=mime or "application/octet-stream")


with sync_playwright() as pw:
    engine = "webkit" if "--webkit" in sys.argv else "firefox"
    browser = getattr(pw, engine).launch()
    page = browser.new_page(reduced_motion="reduce", is_mobile=engine == "webkit", has_touch=True)
    page.route("**/*", route_request)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.set_default_timeout(45000)
    L = page.locator
    def visit(path):
        page.goto(base+path, timeout=60000)
        assert not errors, errors

    def summary(*expected):
        result = "".join(L("#pair-advice").inner_text().split())
        assert all(t in result for t in expected), result

    page.set_viewport_size({"width":390,"height":844})
    visit("/?kuukausi=1")
    summary("498","990","kaikki3")
    L("#stay-months").select_option("3")
    summary("1494","2970")
    assert "kk=3" in page.url and "ala=60" in page.url
    L("#comparison-mobile-pair").select_option("malaga,aguilas")
    visit(L("#stay-winter").get_attribute("href"))
    for name,value in zip(["town0","town1","size","start","count"],["malaga","aguilas","60","1","3"]):
        assert L("#ws-"+name).input_value()==value,name
    assert L("#ws-output").inner_text()
    visit("/?matka=loma&kuukausi=1&kohteet=torrevieja,malaga,aguilas&yot=7")
    summary("1/3","837,41")
    assert "/kk" not in L("#comparison-table").inner_text()
    L("#stay-quotes summary").click()
    inputs=L("#quote-inputs input")
    inputs.first.fill("700,50")
    inputs.last.fill("-1")
    assert L("#quote-error").inner_text()
    inputs.last.fill("650")
    summary("650","837,41","187,41")
    assert "700" not in page.url and "700" not in page.evaluate("JSON.stringify(sessionStorage)")
    for width in [320,390,768,1366]:
        page.set_viewport_size({"width":width,"height":844})
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"),width
    L('[data-stay="pitka"]').click()
    summary("498","990")
    L('[data-stay="loma"]').click()
    summary("650")
    L("#stay-nights").select_option("14")
    summary("1/3","1674,82")
    assert "yot=14" in page.url and "kk=" not in page.url
    L("#stay-nights").select_option("7")
    summary("650")
    page.reload(timeout=60000)
    summary("1/3","837,41")
    visit("/?matka=loma&kuukausi=5&kohteet=torrevieja,malaga&yot=7")
    summary("556,29")
    visit(L("#stay-hotels").get_attribute("href"))
    assert L("#hi-month").input_value()=="4" and L("#hi-nights").input_value()=="7"
    assert L("#tarjoukset select[name=city]").evaluate_all("els=>els.map(e=>e.value)")==["torrevieja","malaga"]
    visit("/minne-espanjaan/?kuukausi=5#valitsin")
    for duration,expected in [("week","matka=loma&yot=7"),("fortnight","matka=loma&yot=14"),("3","matka=pitka&kk=3")]:
        L("#trip-length").select_option(duration)
        L("#trip-finder button[type=submit]").click()
        assert expected in L("#trip-message a").first.get_attribute("href")
    assert not errors,errors
    browser.close()
    print(engine,base,"stay comparison OK")
