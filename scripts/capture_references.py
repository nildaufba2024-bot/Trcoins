"""Full-page preview captures at the supplied reference widths."""
from __future__ import annotations

import os
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root.parent / ".audit-tools" / "packages"))
from playwright.sync_api import sync_playwright  # noqa: E402

base = os.environ["TR_COINS_TEST_BASE"]
out = root / "captures"
out.mkdir(exist_ok=True)
views = [
    ("dmes", "/dmes", 724, 1000),
    ("servicos", "/servicos", 724, 1000),
    ("suporte", "/suporte", 1021, 900),
    ("inicio", "/", 390, 844),
]
with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page(device_scale_factor=1)
    for name, route, width, height in views:
        page.set_viewport_size({"width": width, "height": height})
        page.goto(base + route, wait_until="load")
        page.locator({"dmes": ".catalog-grid", "servicos": ".service-grid", "suporte": ".faq-list", "inicio": ".home-destination-list"}[name]).wait_for(state="visible")
        page.evaluate("""async () => {
          await document.fonts.ready;
          document.querySelectorAll('img').forEach(i => i.loading = 'eager');
          await Promise.all([...document.images].map(i => i.decode().catch(() => null)));
        }""")
        page.locator(".bottom-nav").evaluate("element => element.style.visibility = 'hidden'")
        page.screenshot(path=str(out / f"referencia-{name}-{width}-completa.png"), full_page=True, animations="disabled")
        page.locator(".bottom-nav").evaluate("element => element.style.visibility = ''")
        page.screenshot(path=str(out / f"referencia-{name}-{width}-tela.png"), animations="disabled")
    browser.close()
