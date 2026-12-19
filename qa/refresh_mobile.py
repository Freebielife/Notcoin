"""Browser acceptance of the upload-ready file and compact refresh."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
html = (root/"index.html").read_text()
client = (root/"data/client-snapshot.json").read_text()
full = (root/"data/snapshot.json").read_text()
expected = json.loads(client)
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=["--no-sandbox"])
    for width in [320, 390, 800, 1280]:
        page = browser.new_page(viewport={"width": width, "height": 900})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        def respond(route):
            url = route.request.url
            if "client-snapshot.json" in url:
                route.fulfill(status=200, content_type="application/json", body=client)
            elif "snapshot.json" in url:
                route.fulfill(status=200, content_type="application/json", body=full)
            else:
                route.abort()
        page.route("**/*", respond)
        page.set_content(html, wait_until="load")
        page.wait_for_function("syncState.phase === 'success'", timeout=20000)
        assert page.evaluate("snapshot.updated") == expected["updated"]
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), width
        page.locator("#refreshData").click()
        page.wait_for_function("syncState.phase === 'success'", timeout=20000)
        invalid = page.locator("a[href]").evaluate_all("nodes=>nodes.map(n=>n.getAttribute('href')).filter(h=>h && !/^(https?:|tg:|ton:|tonkeeper:|tc:|#|mailto:)/.test(h))")
        assert not invalid, invalid
        assert not errors, errors
        page.close()
    # Autonomous rendering must survive total network failure.
    page = browser.new_page(viewport={"width":390,"height":900})
    page.route("**/*", lambda route: route.abort())
    page.set_content(html, wait_until="load")
    assert page.locator("#refreshData").is_visible()
    assert page.locator("#contract").is_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    browser.close()
print("Mobile/desktop, refresh, links and offline rendering passed")
