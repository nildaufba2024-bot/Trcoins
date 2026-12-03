"""Real-browser regression, route and responsive QA against local production server."""
from __future__ import annotations

import csv
import json
import os
import sys
from decimal import Decimal
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
WORKSPACE = ROOT.parent
sys.path.insert(0, str(WORKSPACE / ".audit-tools" / "packages"))
from playwright.sync_api import sync_playwright  # noqa: E402

BASE = os.environ.get("TR_COINS_TEST_BASE", "http://127.0.0.1:3107")
OUT = ROOT / "captures"
OUT.mkdir(exist_ok=True)
ROUTES = json.loads((ROOT / "src/data/audited-routes.json").read_text(encoding="utf-8"))
DMES = json.loads((ROOT / "src/data/dmes.json").read_text(encoding="utf-8"))
with (ROOT / "tests/fixtures/pricing-tests.csv").open(encoding="utf-8", newline="") as handle:
    PRICES = list(csv.DictReader(handle))
WIDTHS = [360, 390, 430, 768, 1024, 1440, 1920]
assert len(ROUTES) == 31 and len(DMES) == 25 and len(PRICES) == 30

report = {"routes": {}, "priceCases": 0, "interactions": [], "consoleErrors": [], "expected404Console": [], "externalRequestsBlocked": [], "failedImages": [], "screenshots": []}
offline_mode = {"active": False}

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
        if offline_mode["active"]:
            report.setdefault("expectedOfflineConsole", []).append(message.text)
        elif page.url.endswith("/dmes/ficha-inexistente") and "status of 404" in message.text:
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
            ready_selector = {
                "/": ".home-video-stage", "/coins": ".simulator-panel", "/dmes": ".catalog-grid",
                "/servicos": ".service-grid", "/suporte": ".faq-list", "/privacidade": ".privacy-copy",
            }.get(route, ".dme-detail-layout")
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
            if width in (390, 1440) and route in ("/", "/coins", "/dmes", "/servicos", "/suporte", "/dmes/" + DMES[0]["id"], "/privacidade"):
                names = {"/": "inicio", "/coins": "coins", "/dmes": "dmes", "/servicos": "servicos", "/suporte": "suporte", "/privacidade": "privacidade"}
                name = names.get(route, "dme-detalhe")
                path = OUT / f"{name}-{width}-completa.png"
                page.locator(".bottom-nav").evaluate("element => element.style.visibility = 'hidden'")
                page.screenshot(path=str(path), full_page=True, animations="disabled")
                page.locator(".bottom-nav").evaluate("element => element.style.visibility = ''")
                report["screenshots"].append(str(path.relative_to(ROOT)).replace("\\", "/"))
                if route in ("/", "/coins", "/dmes", "/servicos", "/suporte"):
                    page.evaluate("window.scrollTo(0, 0)")
                    viewport_path = OUT / f"{name}-{width}-tela.png"
                    page.screenshot(path=str(viewport_path), animations="disabled")
                    report["screenshots"].append(str(viewport_path.relative_to(ROOT)).replace("\\", "/"))
            if route in ("/", "/coins", "/dmes", "/servicos", "/suporte") and page.locator(".bottom-nav").is_visible():
                page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                overlap = page.evaluate("""() => {
                  const content = document.querySelector('main').lastElementChild.getBoundingClientRect();
                  const nav = document.querySelector('.bottom-nav').getBoundingClientRect();
                  return Math.round(content.bottom - nav.top);
                }""")
                assert overlap <= 1, (width, route, overlap)

    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE + "/", wait_until="load")
    page.locator(".home-video-stage").wait_for(state="visible")
    assert page.locator(".home-video-stage video[muted][playsinline]").count() == 1
    assert page.locator(".home-video-stage video[autoplay]").count() == 0
    assert page.locator(".simulator-panel").count() == 0
    assert page.locator(".home-destination-list a").count() == 4
    page.locator(".home-destination-primary").click()
    page.wait_for_url("**/coins")
    page.locator(".simulator-panel").wait_for(state="visible")
    for row in PRICES:
        page.locator(f'[data-platform="{row["platform"]}"]').click()
        page.locator(f'[data-method="{row["method"]}"]').click()
        page.locator("#quantity-input").fill(row["input"])
        expected = row["total"].replace("\u00a0", " ")
        actual = page.locator("#quote-price").inner_text().replace("\u00a0", " ")
        assert actual == expected, (row, actual)
        report["priceCases"] += 1
    for platform in ("PS / XBOX", "PC"):
        for method in ("Sniper", "Buy Now", "Lance"):
            page.locator(f'[data-platform="{platform}"]').click()
            page.locator(f'[data-method="{method}"]').click()
            page.locator("#quantity-input").fill("200000")
            base = next(row["total"] for row in PRICES if row["platform"] == platform and row["method"] == method and row["requested_coins"] == "100000")
            cents = lambda value: int(Decimal(value.replace("R$", "").replace("\u00a0", "").replace(" ", "").replace(".", "").replace(",", ".")) * 100)
            assert cents(page.locator("#quote-price").inner_text()) == 2 * cents(base)
    page.locator('[data-platform="PS / XBOX"]').click()
    page.locator('[data-method="Sniper"]').click()
    page.locator("#quantity-input").fill("75000")
    assert page.locator("#quote-price").inner_text().replace("\u00a0", " ") == "R$ 20,99"
    assert "ESTIMATIVA HISTÓRICA" in page.locator(".quote-top").inner_text()
    page.locator("#quantity-input").fill("200000")
    assert page.locator("#quote-price").inner_text().replace("\u00a0", " ") == "R$ 55,98"
    assert "quantidade=200000" in page.locator(".quote-button").get_attribute("href")
    page.locator("#quantity-input").blur()
    assert page.locator("#quantity-input").input_value() == "200.000"
    page.locator("#quantity-input").fill("1000")
    assert page.locator("#quote-price").inner_text() == "Quantidade inválida"
    assert page.locator("#quantity-input").get_attribute("aria-invalid") == "true"
    page.locator('[data-platform="PS / XBOX"]').click()
    page.locator('[data-method="Sniper"]').click()
    page.locator("#quantity-input").fill("100.000")
    playstation_price = page.locator("#quote-price").inner_text()
    page.locator('[data-platform="XBOX"]').click()
    assert page.locator('[data-platform="XBOX"]').get_attribute("aria-pressed") == "true"
    assert page.locator("#quote-price").inner_text() == playstation_price
    increase = page.get_by_role("button", name="Aumentar quantidade em uma coin; segure para acelerar")
    decrease = page.get_by_role("button", name="Diminuir quantidade em uma coin; segure para acelerar")
    increase.click()
    assert page.locator("#quantity-input").input_value() == "100.001"
    decrease.click()
    assert page.locator("#quantity-input").input_value() == "100.000"
    increase.hover()
    page.mouse.down()
    page.wait_for_timeout(700)
    page.mouse.up()
    held_value = int(page.locator("#quantity-input").input_value().replace(".", ""))
    assert held_value > 100_001, held_value
    page.locator("#quantity-input").fill("100.000")
    page.goto(BASE + "/coins", wait_until="load")
    page.locator(".simulator-panel").wait_for(state="visible")
    page.locator(".quick-amounts [data-amount='100000']").click()
    assert page.locator("#quantity-input").input_value() == "100.000"
    page.locator("#quantity-slider").fill("2")
    assert page.locator("#quantity-input").input_value() == "1.000.000"
    report["interactions"].append("30 prices, PS/Xbox parity, quantity steps, shortcuts and slider")
    assert page.locator(".bottom-nav a").count() == 5
    page.locator('.bottom-nav a[href="/suporte"]').click()
    page.wait_for_url("**/suporte")
    assert page.locator('.bottom-nav a[href="/suporte"]').get_attribute("aria-current") == "page"
    page.locator(".faq-list summary").first.click()
    assert page.locator(".faq-list details").first.get_attribute("open") is not None
    assert page.locator(".faq-list details").count() == 8
    report["interactions"].append("five-screen bottom navigation and FAQ")
    page.locator('.bottom-nav a[href="/servicos"]').click()
    page.wait_for_url("**/servicos")
    page.locator(".service-link").first.click()
    page.wait_for_url("**/atendimento?tipo=partidas")
    page.locator(".contact-preview").wait_for(state="visible")
    assert "/atendimento?tipo=partidas" in page.url
    assert page.locator(".contact-preview").is_visible()
    page.goto(BASE + "/coins", wait_until="load")
    page.locator(".simulator-panel").wait_for(state="visible")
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
    page.locator("#dme-search").fill("Kerolin")
    assert page.locator(".catalog-card").count() == 1
    page.locator("#dme-search").fill("")
    assert page.locator(".catalog-card").count() == 25
    page.locator(".catalog-filter-button").click()
    page.get_by_role("button", name="Melhorias").click()
    assert 0 < page.locator(".catalog-card").count() < 25
    page.get_by_role("button", name="Todos").click()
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
    report["interactions"].append("25 catalog cards, search and DME detail consultation")
    unknown = page.goto(BASE + "/dmes/ficha-inexistente", wait_until="domcontentloaded")
    assert unknown and unknown.status == 404
    page.locator(".error-main").wait_for(state="visible")
    assert page.locator("h1").count() == 1
    report["interactions"].append("custom 404")
    page.goto(BASE + "/", wait_until="load")
    pwa = page.evaluate("""async () => {
      const registration = await navigator.serviceWorker.ready;
      const manifest = await fetch('/manifest.webmanifest').then(r => r.json());
      const cacheNames = await caches.keys();
      return { scope: registration.scope, manifest, cacheNames };
    }""")
    assert pwa["scope"].endswith("/") and pwa["manifest"]["display"] == "standalone"
    assert pwa["manifest"]["name"] == "TR COINS"
    assert any(name.startswith("tr-coins-static-") for name in pwa["cacheNames"])
    offline_mode["active"] = True
    context.set_offline(True)
    page.goto(BASE + "/coins", wait_until="domcontentloaded")
    assert "Você está sem conexão" in page.locator("body").inner_text()
    assert "R$" not in page.locator("body").inner_text()
    context.set_offline(False)
    offline_mode["active"] = False
    report["interactions"].append("manifest, service worker and price-safe offline screen")
    context.close()
    browser.close()

assert not report["consoleErrors"], report["consoleErrors"]
(OUT / "e2e-report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps({"routeWidthChecks": sum(len(value) for value in report["routes"].values()), "priceCases": report["priceCases"], "interactions": len(report["interactions"]), "consoleErrors": report["consoleErrors"], "screenshots": len(report["screenshots"])}, ensure_ascii=False))
