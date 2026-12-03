"""Real-browser regression, route and responsive QA against local production server."""
from __future__ import annotations

import csv
import json
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
sys.path.insert(0, str(WORKSPACE / ".audit-tools" / "packages"))
from playwright.sync_api import sync_playwright  # noqa: E402

BASE = "http://127.0.0.1:3107"
OUT = ROOT / "captures"
OUT.mkdir(exist_ok=True)
ROUTES = json.loads((ROOT / "src/data/audited-routes.json").read_text(encoding="utf-8"))
DMES = json.loads((ROOT / "src/data/dmes.json").read_text(encoding="utf-8"))
with (ROOT / "tests/fixtures/pricing-tests.csv").open(encoding="utf-8", newline="") as handle:
    PRICES = list(csv.DictReader(handle))
WIDTHS = [360, 390, 430, 768, 1024, 1440, 1920]
assert len(ROUTES) == 28 and len(DMES) == 25 and len(PRICES) == 30

report = {"routes": {}, "priceCases": 0, "interactions": [], "consoleErrors": [], "expected404Console": [], "externalRequestsBlocked": [], "failedImages": [], "screenshots": []}

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
    def intercept_external(route):
        host = urlparse(route.request.url).hostname
        if host not in ("127.0.0.1", "localhost"):
            report["externalRequestsBlocked"].append(route.request.url)
            route.abort()
        else:
            route.continue_()
    context.route("**/*", intercept_external)
    page = context.new_page()
    page.on("pageerror", lambda error: report["consoleErrors"].append(str(error)))
    def record_console(message):
        if message.type != "error":
            return
        if page.url.endswith("/dmes/ficha-inexistente") and "status of 404" in message.text:
            report["expected404Console"].append(message.text)
        else:
            report["consoleErrors"].append(message.text)
    page.on("console", record_console)

    for width in WIDTHS:
        page.set_viewport_size({"width": width, "height": 900 if width >= 768 else 844})
        report["routes"][str(width)] = {}
        for route in ROUTES:
            response = page.goto(BASE + route, wait_until="domcontentloaded")
            assert response and response.status == 200, (width, route, response.status if response else None)
            ready_selector = ".hero-panel" if route == "/" else ".catalog-grid" if route == "/dmes" else ".privacy-copy" if route == "/privacidade" else ".dme-detail-layout"
            page.locator(ready_selector).wait_for(state="visible")
            page.evaluate("""async () => {
              await document.fonts.ready;
              document.querySelectorAll('img').forEach(i => i.loading = 'eager');
              await Promise.all([...document.images].map(i => i.decode().catch(() => null)));
            }""")
            status = page.evaluate("""() => ({
              viewport: innerWidth,
              scrollWidth: document.documentElement.scrollWidth,
              h1: document.querySelectorAll('h1').length,
              broken: [...document.images].filter(i => !i.complete || !i.naturalWidth).map(i => i.src),
              height: document.documentElement.scrollHeight,
            })""")
            assert status["viewport"] == status["scrollWidth"] == width, (width, route, status)
            assert status["h1"] == 1 and not status["broken"], (width, route, status)
            report["routes"][str(width)][route] = {"status": 200, "height": status["height"]}
            if width in (390, 1440) and route in ("/", "/dmes", "/dmes/" + DMES[0]["id"], "/privacidade"):
                name = "home" if route == "/" else "catalogo" if route == "/dmes" else "privacidade" if route == "/privacidade" else "dme-detalhe"
                path = OUT / f"{name}-{width}-completa.png"
                page.screenshot(path=str(path), full_page=True, animations="disabled")
                report["screenshots"].append(str(path.relative_to(ROOT)).replace("\\", "/"))
                if route == "/":
                    page.screenshot(path=str(OUT / f"home-{width}-primeira-dobra.png"), animations="disabled")

    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE + "/", wait_until="load")
    page.locator(".hero-panel").wait_for(state="visible")
    for row in PRICES:
        page.locator(f'[data-platform="{row["platform"]}"]').click()
        page.locator(f'[data-method="{row["method"]}"]').click()
        page.locator("#quantity-input").fill(row["input"])
        expected = row["total"].replace("\u00a0", " ")
        actual = page.locator("#quote-price").inner_text().replace("\u00a0", " ")
        assert actual == expected, (row, actual)
        report["priceCases"] += 1
    page.locator("#quantity-input").fill("75000")
    assert page.locator("#quote-price").inner_text() == "Cotação a confirmar"
    page.locator("#quantity-input").fill("1000")
    assert page.locator("#quote-price").inner_text() == "Quantidade inválida"
    assert page.locator("#quantity-input").get_attribute("aria-invalid") == "true"
    page.locator(".quick-amounts [data-amount='100000']").click()
    assert page.locator("#quantity-input").input_value() == "100.000"
    page.locator("#quantity-slider").fill("2")
    assert page.locator("#quantity-input").input_value() == "1.000.000"
    report["interactions"].append("30 prices, invalid/unquoted amounts, shortcuts and slider")
    page.locator(".mobile-menu summary").click()
    assert page.locator(".mobile-menu").get_attribute("open") is not None
    page.locator('.mobile-menu nav a[href="#duvidas"]').click()
    assert page.locator(".mobile-menu").get_attribute("open") is None
    page.locator(".faq-list summary").first.click()
    assert page.locator(".faq-list details").first.get_attribute("open") is not None
    assert page.locator(".faq-list details").count() == 8
    report["interactions"].append("mobile menu and FAQ")
    page.locator(".service-link").first.click()
    page.wait_for_url("**/atendimento?tipo=partidas")
    page.locator(".contact-preview").wait_for(state="visible")
    assert "/atendimento?tipo=partidas" in page.url
    assert page.locator(".contact-preview").is_visible()
    page.goto(BASE + "/", wait_until="load")
    page.locator(".hero-panel").wait_for(state="visible")
    page.locator('[data-platform="PC"]').click()
    page.locator('[data-method="Lance"]').click()
    page.locator("#quantity-input").fill("100.000")
    page.locator(".quote-button").click()
    page.wait_for_url("**/atendimento?*")
    page.locator(".contact-preview").wait_for(state="visible")
    assert "/atendimento?" in page.url and "plataforma=PC" in page.url and "metodo=Lance" in page.url
    message = page.locator(".contact-preview p").inner_text()
    assert "100.000" in message and "valor vigente" in message and "Lance" in message
    assert page.locator(".contact-external").get_attribute("aria-disabled") == "true"
    assert page.locator(".contact-external").get_attribute("href") is None
    report["interactions"].append("service and coin pre-order, commercial channel pending")
    page.goto(BASE + "/dmes", wait_until="load")
    page.locator(".catalog-grid").wait_for(state="visible")
    assert page.locator(".catalog-card").count() == 25
    ids = page.locator(".catalog-card").evaluate_all("nodes => nodes.map(n => n.id)")
    assert ids == [item["id"] for item in DMES]
    page.locator(".catalog-card a").first.click()
    page.wait_for_url("**/dmes/" + DMES[0]["id"])
    page.locator(".dme-detail-stage").wait_for(state="visible")
    assert page.url.endswith(DMES[0]["id"])
    assert page.locator(".dme-detail-stage img").get_attribute("src") == DMES[0]["local_image"]
    page.locator(".dme-detail-cta").click()
    page.wait_for_url("**/atendimento?*")
    page.locator(".contact-preview").wait_for(state="visible")
    assert "tipo=dme" in page.url and DMES[0]["id"] in page.url
    report["interactions"].append("25 catalog cards and DME detail consultation")
    unknown = page.goto(BASE + "/dmes/ficha-inexistente", wait_until="domcontentloaded")
    assert unknown and unknown.status == 404
    page.locator(".error-main").wait_for(state="visible")
    assert page.locator("h1").count() == 1
    report["interactions"].append("custom 404")
    context.close()
    browser.close()

assert not report["consoleErrors"], report["consoleErrors"]
(OUT / "e2e-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({"routeWidthChecks": sum(len(value) for value in report["routes"].values()), "priceCases": report["priceCases"], "interactions": len(report["interactions"]), "consoleErrors": report["consoleErrors"], "screenshots": len(report["screenshots"])}, ensure_ascii=False))
