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
    page.locator("#loma-get-stay").click()
    assert page.url.endswith("#loma-majoitushaku")
    assert "yöltä" in page.locator("#loma-quote-reference").inner_text()
    page.locator("#matkahaut details:has(a[rel~=sponsored]) summary").click()
    for city, flight, ticket in [("fuengirola", 0, 2), ("torrevieja", 1, 3)]:
        page.locator("#loma-city").select_option(city)
        ads = page.locator("#lomabudjetti a[rel~=sponsored]:visible").all()
        assert len(ads) == 6, (city, len(ads))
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
            "Kiwitaxi|eo_cost_ride_"+city, "Interhome|lomamajoitus", "Expedia|lomamajoitus", "EconomyBookings|eo_car_budget"
        ]}, hits
        assert len(hits) == 6
        for ad in page.locator("#loma-offers a[rel~=sponsored]").all():
            params = parse_qs(urlsplit(ad.get_attribute("href")).query)
            assert city in (params.get("r") or params.get("sid"))[0]
    def field(name):
        return page.locator("#loma-" + name)

    def price(name):
        return "".join(field(name).inner_text().split())

    field("limit").fill("1 600,00")
    field("paid").fill("450")
    assert price("due") == "630,00€" and price("local") == "420,00€"
    field("before").fill("250")
    assert price("local") == "800,00€"
    page.locator('.loma-check[href="#lomavertailu"]').click()
    field("alt").select_option("fuengirola")
    field("copy").click()
    assert "yhtä paljon" in field("difference").inner_text()
    page.locator("#compare-stay").fill("750")
    assert "120,00" in price("difference")
    field("swap").click()
    assert field("city").input_value() == "fuengirola"
    assert price("done") == "0,00€" and price("total") == "1620,00€"
    assert "Ylibudjetin20,00€" in price("balance")
    field("swap").click()
    assert price("local") == "800,00€"
    assert price("total") == "1500,00€"
    print("Budget, comparison, visible offers and local measurement OK", page.viewport_size, flush=True)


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
