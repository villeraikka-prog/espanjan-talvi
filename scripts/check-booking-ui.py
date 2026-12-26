"""Run with Python, Playwright and Chrome against the local public directory."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit, parse_qs

from playwright.sync_api import sync_playwright


class Site(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(Path(__file__).resolve().parents[1] / "public"), **kwargs)

    def log_message(self, *args):
        pass


def check(page, base):
    hits = []

    def handle(route):
        if route.request.url == base + "/mittaus/linkki":
            hits.append(route.request.post_data)
            route.fulfill(status=204)
        elif route.request.url == base + "/mittaus/nakyma":
            route.fulfill(status=204)
        elif route.request.url.startswith(base + "/"):
            route.continue_()
        else:
            route.abort()

    page.context.route("**/*", handle)
    page.goto(base + "/budjetti/?kohde=fuengirola#lomabudjetti", wait_until="domcontentloaded")
    page.locator('[data-holiday="pair"]').click()
    assert "".join(page.locator("#loma-total").inner_text().split()) == "1500,00€"
    page.locator("#lomabudjetti summary").last.click()
    for city, flight, ticket in [("fuengirola", 0, 2), ("torrevieja", 1, 3)]:
        page.locator("#loma-city").select_option(city)
        ads = page.locator("#lomabudjetti a[rel~=sponsored]:visible").all()
        assert len(ads) == 5, (city, len(ads))
        hits.clear()
        for ad in ads:
            # The document listener runs first. Block navigation and all off-site requests.
            page.evaluate("window.addEventListener('click', e => e.preventDefault(), {once:true})")
            ad.focus()
            assert ad.evaluate("a => document.activeElement === a")
            with page.expect_request(base + "/mittaus/linkki"):
                ad.press("Enter")
        page.wait_for_function("() => document.readyState === 'complete'")
        assert set(hits) == {"/budjetti/|" + key for key in [
            "Kiwi.com|eo_loma_" + str(flight), "Tiqets|eo_loma_" + str(ticket),
            "Interhome|lomamajoitus", "Expedia|lomamajoitus", "EconomyBookings|eo_car_budget"
        ]}, hits
        assert len(hits) == 5
        for ad in page.locator("#loma-offers a[rel~=sponsored]").all():
            params = parse_qs(urlsplit(ad.get_attribute("href")).query)
            assert city in (params.get("r") or params.get("sid"))[0]
    print("Budget, visible offers and local measurement OK", page.viewport_size, flush=True)


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), Site) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel="chrome")
        for width in (390, 1440):
            p = browser.new_page(viewport={"width": width, "height": 850}, reduced_motion="reduce")
            check(p, "http://127.0.0.1:" + str(server.server_port))
            p.context.close()
        browser.close()
        server.shutdown()
