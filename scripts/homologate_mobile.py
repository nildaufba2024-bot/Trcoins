"""Local mobile layout and interaction checks. Never contacts a production origin."""

import json
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / ".audit-tools" / "packages"))
from playwright.sync_api import sync_playwright


BASE = os.environ.get("TR_COINS_TEST_BASE", "http://127.0.0.1:3125")
SIZES = [(320, 568), (360, 640), (375, 667), (390, 844), (393, 852), (412, 915), (430, 932)]
ROUTES = ["/", "/coins", "/dmes", "/servicos", "/suporte"]
CAPTURES = Path("captures/mobile-app")
CAPTURES.mkdir(parents=True, exist_ok=True)


def check_page(page, width, height, route, standalone=False):
    response = page.goto(BASE + route, wait_until="load")
    assert response and response.status == 200, (width, height, route, "response")
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(90)
    metrics = page.evaluate("""() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      nav: document.querySelector('.bottom-nav').getBoundingClientRect().toJSON(),
      main: document.querySelector('main').getBoundingClientRect().toJSON(),
      safeBottom: getComputedStyle(document.body).paddingBottom,
      mode: matchMedia('(display-mode: standalone)').matches
    })""")
    assert metrics["scrollWidth"] <= metrics["innerWidth"], (width, height, route, metrics)
    assert abs(metrics["nav"]["bottom"] - height) < 2, (width, height, route, metrics)
    assert metrics["nav"]["height"] >= 64, (width, height, route, metrics)
    assert page.locator(".bottom-nav a").count() == 5
    page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
    page.wait_for_timeout(70)
    content_gap = page.evaluate("() => document.querySelector('.bottom-nav').getBoundingClientRect().top - document.querySelector('main').getBoundingClientRect().bottom")
    assert content_gap >= -1, (width, height, route, "nav overlap", content_gap)
    page.evaluate("window.scrollTo(0, 0)")
    if standalone:
        manifest = page.evaluate("async () => (await (await fetch('/manifest.webmanifest')).json())")
        assert manifest["display"] == "standalone" and manifest["start_url"] == "/"
        assert page.locator('link[rel="manifest"]').get_attribute("href") == "/manifest.webmanifest"
        registration = page.evaluate("async () => (await navigator.serviceWorker.ready).scope")
        assert registration == BASE + "/", registration

    if route == "/":
        assert page.locator(".simulator-panel").count() == 0
        assert page.locator(".home-destination-list a").count() == 4
        assert page.locator(".home-destination-list a").evaluate_all("links => links.map(link => link.getAttribute('href'))") == ["/coins", "/dmes", "/servicos", "/suporte"]
        assert page.locator(".home-destination-primary").get_attribute("href") == "/coins"
        video = page.locator(".home-video-stage video")
        assert video.count() == 1
        assert video.get_attribute("autoplay") is None and video.get_attribute("muted") is not None
        assert video.get_attribute("playsinline") is not None
        assert video.evaluate("v => v.currentSrc.endsWith('tr-coins-new-10s.mp4')")
        assert video.evaluate("v => v.paused")
    elif route == "/coins":
        assert page.locator(".simulator-panel").count() == 1
        for selector in (".segmented button", ".method", ".quantity-step", ".quick-amounts button", ".quote-button"):
            for box in page.locator(selector).all():
                rect = box.bounding_box()
                assert rect and rect["height"] >= 44, (width, selector, rect)
        assert page.locator("#quantity-input").evaluate("e => parseFloat(getComputedStyle(e).fontSize)") >= 16
    elif route == "/dmes":
        assert page.locator(".catalog-card").count() == 25
        assert page.locator(".catalog-grid").evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length") == 1
        assert page.locator("#dme-search").evaluate("e => parseFloat(getComputedStyle(e).fontSize)") >= 16
        first_action = page.locator(".catalog-card a").first
        first_action.scroll_into_view_if_needed()
        action_box = first_action.bounding_box()
        assert action_box and action_box["height"] >= 44, (width, action_box, first_action.evaluate("e => getComputedStyle(e).cssText"))
        page.locator("#dme-search").fill("Kerolin")
        assert page.locator(".catalog-card").count() == 1
        page.locator("#dme-search").fill("")
        page.evaluate("window.scrollTo(0, 0)")
        page.wait_for_timeout(80)
    return metrics


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    report = {"routes": len(ROUTES), "sizes": len(SIZES), "checks": 0, "standaloneChecks": 0, "captures": []}
    for width, height in SIZES:
        context = browser.new_context(viewport={"width": width, "height": height}, device_scale_factor=1, is_mobile=True, has_touch=True)
        page = context.new_page()
        for route in ROUTES:
            check_page(page, width, height, route)
            report["checks"] += 1
            if (width, height) in ((320, 568), (390, 844), (430, 932)) and route in ("/", "/coins", "/dmes"):
                name = f"{route.strip('/') or 'inicio'}-{width}x{height}"
                page.screenshot(path=str(CAPTURES / f"{name}-tela.png"))
                page.locator(".bottom-nav").evaluate("element => element.style.visibility = 'hidden'")
                page.screenshot(path=str(CAPTURES / f"{name}-completa.png"), full_page=True)
                page.locator(".bottom-nav").evaluate("element => element.style.visibility = ''")
                report["captures"].append(name)
                if route == "/dmes":
                    page.evaluate("window.scrollTo(0, document.querySelector('.catalog-card').getBoundingClientRect().top + window.scrollY - 128)")
                    page.wait_for_timeout(80)
                    page.locator(".catalog-card").first.screenshot(path=str(CAPTURES / f"{name}-primeiro-card.png"))
        context.close()

    context = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True, has_touch=True)
    page = context.new_page()
    page.goto(BASE + "/", wait_until="load")
    video = page.locator(".home-video-stage video")
    assert video.evaluate("v => v.paused && v.muted")
    page.locator(".home-video-play").click()
    page.wait_for_function("document.querySelector('.home-video-stage video').currentTime > 0.2")
    assert video.evaluate("v => !v.paused && v.muted")
    page.get_by_role("button", name="Ativar áudio").click()
    assert video.evaluate("v => !v.muted")
    page.get_by_role("button", name="Silenciar vídeo").click()
    assert video.evaluate("v => v.muted")
    page.get_by_role("button", name="Pausar vídeo").click()
    assert video.evaluate("v => v.paused")
    page.locator(".home-video-play").click()
    page.wait_for_function("!document.querySelector('.home-video-stage video').paused")
    page.get_by_role("button", name="Expandir vídeo").click()
    page.wait_for_function("document.fullscreenElement !== null")
    page.evaluate("document.exitFullscreen()")
    report["videoPlayback"] = "manual play, audio, pause, resume, fullscreen"
    context.close()

    context = browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True, has_touch=True)
    page = context.new_page()
    page.emulate_media(reduced_motion="reduce")
    page.goto(BASE + "/", wait_until="load")
    page.wait_for_function("document.querySelector('.home-video-stage video').paused")
    report["reducedMotion"] = "paused"
    context.close()

    # Chromium app window checks the viewport, manifest and service worker without browser chrome.
    app_browser = playwright.chromium.launch(headless=True, args=[f"--app={BASE}/"])
    context = app_browser.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1, is_mobile=True, has_touch=True)
    page = context.new_page()
    for route in ("/", "/coins", "/dmes"):
        metrics = check_page(page, 390, 844, route, standalone=True)
        report["standaloneChecks"] += 1
        report.setdefault("standaloneMediaMatches", []).append(metrics["mode"])
        name = f"{route.strip('/') or 'inicio'}-390x844-standalone"
        page.screenshot(path=str(CAPTURES / f"{name}.png"))
        report["captures"].append(name)
    context.close()
    app_browser.close()
    browser.close()

print(json.dumps(report, ensure_ascii=False))
