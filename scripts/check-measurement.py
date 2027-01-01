"""Exercise the actual client script without contacting partners or production."""
from pathlib import Path
from playwright.sync_api import sync_playwright

script = (Path(__file__).resolve().parents[1] / "public/assets/site.js").read_text("utf8")
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for host, privacy in [("localhost", ""), ("localhost", "doNotTrack"),
                          ("localhost", "globalPrivacyControl"), ("espanjaopas.fi", "")]:
        page = browser.new_page()
        signals, errors = [], []
        page.on("pageerror", lambda e: errors.append(str(e)))
        def intercept(route):
            req = route.request
            if req.method == "POST":
                signals.append((req.post_data, req.headers))
                route.fulfill(status=204)
            else:
                route.fulfill(content_type="text/html", body="""
                    <link rel="canonical" href="https://espanjaopas.fi/kohteet/javea-xabia/">
                    <a href="#?sub_id=eo_javea" rel="sponsored">Kiwitaxi</a>
                    <script>document.querySelector('a').href='https://example.org/?sub_id=eo_javea';
                    window.addEventListener('click', e=>e.preventDefault());</script>""")
        page.route("**/*", intercept)
        page.goto("https://" + host + "/")
        if privacy:
            page.evaluate("k=>Object.defineProperty(navigator,k,{value:k==='doNotTrack'?'1':true})", privacy)
        page.add_script_tag(content=script)
        page.wait_for_timeout(1250)
        page.locator("a").click()
        page.locator("a").click()
        page.wait_for_timeout(250)
        assert not errors, errors
        if privacy or host != "localhost":
            assert not signals, signals
        else:
            assert len(signals) == 4, signals
            assert signals[0][0].endswith("|internal|stage-visit")
            assert signals[1][1].get("x-guide-view") == "1"
            assert signals[2][1].get("x-guide-open") == "1"
            assert "x-guide-open" not in signals[3][1]
            assert all(body.endswith("|Kiwitaxi|eo_javea") for body, _ in signals[1:])
        page.close()
    browser.close()
print("OK: visit, visibility, first and repeated clicks, DNT, GPC, production automation")
