"""Exercise the static prototype locally. Requires Python Playwright and Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
url = (root / "index.html").as_uri()
media = root / "examples"
media.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for width in (320, 375, 390, 1280):
        page = browser.new_page(viewport={"width": width, "height": 720}, device_scale_factor=1)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(url)
        page.wait_for_function("document.querySelector('audio').readyState >= 1")
        assert page.locator("article").count() == 8
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.screenshot(path=media / f"reader-{width}.png")
        page.get_by_role("button", name="Find a phrase").click()
        page.get_by_role("searchbox").fill("Friday")
        assert page.locator("article").count() == 1 and page.locator("mark").inner_text() == "Friday"
        if width == 375: page.screenshot(path=media / "find-375.png")
        target = float(page.locator("article").get_attribute("data-start"))
        page.locator("article button").click()
        page.wait_for_function("!document.querySelector('audio').paused")
        assert abs(page.locator("audio").evaluate("(a) => a.currentTime") - target) < 1.5
        page.get_by_role("searchbox").fill("unmatchedtext")
        assert "No matching passages" in page.get_by_role("status").inner_text()
        page.keyboard.press("Escape")
        assert page.locator("article").count() == 8
        assert page.get_by_role("button", name="Find a phrase").evaluate("(b) => b === document.activeElement")
        page.goto(url + "?state=processing")
        assert page.get_by_text("Preparing your transcript").is_visible()
        assert not page.locator("audio").is_visible()
        if width == 320: page.screenshot(path=media / "processing-320.png")
        assert not errors, errors
        page.close()
        print(f"{width}px: layout, search, empty result, timestamp playback, Escape and processing passed")
    browser.close()
