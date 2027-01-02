"""Home comparison smoke tests. Block analytics and external requests."""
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
    page.goto(base + "/?kuukausi=1", timeout=60000)
    summary = L("#pair-advice")
    pair = L("#comparison-mobile-pair")
    summary.wait_for()
    for width in [320, 360, 390, 430, 768, 1366, 1920]:
        page.set_viewport_size({"width":width, "height":844})
        page.wait_for_function("() => matchMedia('(max-width:760px)').matches === !!document.querySelector('.compact-compare')")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        assert L("#help-choose").is_visible()
        assert L("#comparison-table").bounding_box()["y"] < L("#comparison-cards").bounding_box()["y"]
        assert all(v in summary.inner_text() for v in ("Águilas", "498", "990", "kaikki 3")), width
        assert not L('tr[data-metric="high"] .stands-out').count()
        assert L('tr[data-metric="rain"] .stands-out').get_attribute("data-destination-id") == "torrevieja"
        print(engine, width, round(L("#comparison-table").bounding_box()["y"]), flush=True)
    page.set_viewport_size({"width":390, "height":844})
    L(".compact-compare").wait_for()
    pair.select_option("malaga,aguilas")
    assert "498" in summary.inner_text() and "Torrevieja" not in summary.inner_text()
    L("#comparison-mobile-toggle").click()
    assert "Torrevieja" in summary.inner_text()
    L("#comparison-mobile-toggle").click()
    L(".compact-compare button").click()
    L("#comparison-region").focus()
    page.keyboard.press("Escape")
    assert L(".compact-compare button").evaluate("e => e === document.activeElement")
    for month in range(1,13):
        L("#comparison-month").select_option(str(month))
        key = ("fuengirola-kavely" if month in (1,2,3,11,12) else "denia-kevat" if month<=6 else "granadella" if month<=9 else "xabia-meri")
        page.wait_for_function("key=>{const img=document.querySelector('.comparison-hero img');return img.complete && img.naturalWidth>0 && img.currentSrc.includes(key)}",arg=key)
        card=L('.comparison-place[data-destination-id="torrevieja"] img')
        expected="torrevieja-homes" if 7<=month<=9 else "torrevieja-syys" if month==10 else "torrevieja-talvi"
        assert expected in card.get_attribute("src")
        assert expected in L('#comparison-table-head [data-destination-id="torrevieja"] img').get_attribute("src")
        assert "498" in summary.inner_text()
        assert "kuukausi=" + str(month) + "#" in L("#help-choose").get_attribute("href")
        assert "kuukausi=" + str(month) in L("#comparison-cards a").first.get_attribute("href")
        assert summary.inner_text()
    L("#comparison-month").select_option("5")
    L(".compact-compare a").click()
    assert page.url.endswith("#comparison-results")
    L("#help-choose").click()
    L("#trip-month").wait_for()
    page.wait_for_function("() => document.getElementById('trip-month').value === '5'")
    page.goto(base + "/?kohteet=alicante,javea-xabia", timeout=60000)
    L("#shared-station").wait_for()
    assert L("#comparison-table .shared-value").count() == 3
    L("#comparison-table-head button").first.click()
    assert summary.is_hidden()
    L("#comparison-table-head button").first.click()
    assert L("#comparison-empty").is_visible()
    L(".compact-compare a").click()
    L("#comparison-add").click()
    assert L("#comparison-table").is_visible()
    L('[data-view="practices"].comparison-view').click()
    assert L("#practical-panel").is_visible() and summary.is_hidden()
    L('[data-view="comparison"].comparison-view').click()
    L("#comparison-expand").click()
    assert L("#comparison-cards article").count() == 24
    page.goto(base+"/?kuukausi=1&kohteet=torrevieja,malaga,alicante,aguilas",timeout=60000)
    summary.wait_for()
    assert "kaikki 4" in summary.inner_text() and "Águilas" in summary.inner_text()
    L("#comparison-table-head button").first.click()
    assert "kaikki 3" in summary.inner_text()
    page.goto(base+"/kohteet/torrevieja/?kuukausi=1",timeout=60000)
    photo = L(".destination-profile-photo").first
    L("#quick-month").wait_for()
    assert "torrevieja-talvi" in photo.locator("img").get_attribute("src")
    assert "Ximonic" in photo.text_content()
    L("#quick-month").select_option("8")
    assert "torrevieja-homes" in photo.locator("img").get_attribute("src")
    assert "Jrv73" in photo.text_content()
    page.goto(base+"/kohteet/",timeout=60000)
    L("#atlas-month").select_option("1")
    directory = L('.destination-directory-card[data-save-place="torrevieja"]')
    assert "torrevieja-talvi" in directory.locator("img").get_attribute("src")
    assert "Ximonic" in directory.text_content()
    L("#atlas-month").select_option("8")
    assert "torrevieja-homes" in directory.locator("img").get_attribute("src")
    assert not errors, errors
    browser.close()
    print(engine, base, "OK")
