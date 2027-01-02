"""Holiday finder smoke tests. Block analytics and external requests."""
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
    page.set_default_timeout(12000)
    L = page.locator
    page.goto(base + "/minne-espanjaan/?kuukausi=5#valitsin", timeout=60000)
    submit = L("#trip-finder button[type=submit]")
    submit.wait_for()
    assert L("#trip-month").input_value()=="5"
    assert not L("#trip-extras").evaluate("d=>d.open")
    for w in [320,360,390,430,768,1024,1366,1920]:
        page.set_viewport_size({"width":w,"height":844})
        page.evaluate("document.fonts.ready.then(()=>document.getElementById('valitsin').scrollIntoView())")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), w
        assert L(".trip-styles label").evaluate_all("aa=>aa.every(a=>a.scrollWidth<=a.clientWidth && a.clientHeight>=44)"), w
        print(engine,w,round(submit.bounding_box()["y"]),flush=True)
    page.set_viewport_size({"width":390,"height":844})
    for key in ["beach","quiet","food","evening","mix","city"]:
        L("#style-"+key).check()
        submit.click()
        assert L(".trip-choice").count()==3
        assert "Toukokuu" in L("#trip-heading").inner_text()
        assert "kuukausi=5" in L(".trip-choice h3 a").first.get_attribute("href")
    L("#trip-message button").click()
    leads=L("#trip-cards .holiday-fit").all_inner_texts()
    assert len(set(leads))==24
    assert "Sisämaakohde" in L(".trip-choice").filter(has=L('h3 a[href*="/murcia/"]')).inner_text()
    L("#trip-cards .favorite").first.click()
    assert "(1)" in L(".trip-tools").text_content()
    page.reload(timeout=60000)
    L("#trip-cards .favorite").first.wait_for()
    assert L("#style-city").is_checked()
    assert L("#trip-cards .favorite").first.get_attribute("aria-pressed")=="true"
    L("#trip-extras summary").click()
    L("#trip-air").select_option("28")
    L("#trip-heat").select_option("20")
    assert not L("#trip-finder").evaluate("f=>f.checkValidity()")
    L("#trip-month").select_option("1")
    L('[data-weather="0,0,22,0"]').click()
    submit.click()
    assert "Ei osumia" in L("#trip-heading").inner_text()
    L("#trip-links button").last.click()
    assert L(".trip-choice").count()==3
    L("#trip-length").select_option("3")
    L("#trip-cost").select_option("4")
    L("#wish-walk").check()
    submit.click()
    assert "Pitkäaikainen vuokra" in L(".trip-choice").first.inner_text()
    L("#trip-finder button[type=reset]").click()
    page.wait_for_function("document.getElementById('style-mix').checked && !document.getElementById('trip-extras').open")
    assert L("#suositukset").is_hidden()
    page.goto(base+"/kohteet/",timeout=60000)
    assert set(leads)==set(L(".destination-directory-type").all_text_contents())
    page.goto(base+"/",timeout=60000)
    L("#comparison-expand").click()
    assert set(leads)==set(L("#comparison-cards .holiday-fit").all_text_contents())
    assert not errors, errors[:4]
    browser.close()
    print(engine,base,"OK")
