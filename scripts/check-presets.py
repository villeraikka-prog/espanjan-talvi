"""Progressive editorial links. Block analytics and external requests."""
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
    page.set_viewport_size({"width":390,"height":844})
    source="/artikkelit/milloin-espanjaan/"
    selector='a[href="/kohteet/alicante/#kuukausivertailu"][data-trip-preset="kuukausi=5"]'
    page.goto(base+source, timeout=60000)
    link=L(selector).first
    link.evaluate("a=>a.click()")
    page.wait_for_url("**/kohteet/alicante/?kuukausi=5#kuukausivertailu")
    assert L("#quick-month").input_value()=="5"
    page.goto(base+"/kohteet/murcia/",timeout=60000)
    link=L('.cw-calc a[data-trip-preset="kohde=murcia"]').first
    link.focus()
    page.keyboard.press("Enter")
    page.wait_for_url("**/budjetti/?kohde=murcia#lomabudjetti")
    assert L("#loma-city").input_value()=="murcia"
    assert not errors,errors
    plain=browser.new_page(java_script_enabled=False)
    plain.route("**/*",route_request)
    plain.goto(base+source,timeout=60000)
    plain.goto(base+plain.locator(selector).first.get_attribute("href"),timeout=60000)
    assert plain.locator("#kuukausivertailu").count()==1
    assert plain.locator("[data-climate-month]").count()>=12
    assert not errors,errors
    browser.close()
    print(engine,base,"preset links OK")
