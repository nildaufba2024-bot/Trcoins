"""Render the independent horizontal video cover from the live branded composition."""
from pathlib import Path
import os
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT.parent / ".audit-tools" / "packages"))
from playwright.sync_api import sync_playwright  # noqa: E402
from PIL import Image  # noqa: E402

base = os.environ.get("TR_COINS_TEST_BASE", "http://127.0.0.1:3126")
output = ROOT / "public/assets/video/tr-coins-home-cover.webp"
png = ROOT / "captures/home-cover-render.png"
png.parent.mkdir(exist_ok=True)

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=2)
    page.goto(base + "/", wait_until="load")
    page.evaluate("document.fonts.ready")
    page.locator(".home-video-stage").evaluate("e => { e.style.width = '1284px'; e.style.height = '724px'; e.style.maxWidth = 'none'; e.style.aspectRatio = '16 / 9'; }")
    page.locator(".home-video-cover img").evaluate_all("async images => { await Promise.all(images.map(i => i.decode())); }")
    page.locator(".home-video-play, .home-video-controls, .home-video-film").evaluate_all("elements => elements.forEach(e => e.style.visibility = 'hidden')")
    page.locator(".home-video-cover").screenshot(path=str(png), animations="disabled")
    browser.close()

with Image.open(png) as image:
    image.save(output, "WEBP", quality=92, method=6)
print(f"{output}: {image.width}x{image.height}")
