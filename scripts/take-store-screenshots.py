"""Ambil screenshot Play Store (ponsel & tablet) dari situs live dengan Playwright.

Jalankan: python scripts/take-store-screenshots.py
"""
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent.parent / "store" / "screenshots"
OUT.mkdir(parents=True, exist_ok=True)
URL = "https://ahmaddanyfn.me/?cb=" + str(int(time.time()))

PHONE = {"viewport": {"width": 390, "height": 844}, "device_scale_factor": 2}
TABLET = {"viewport": {"width": 800, "height": 1280}, "device_scale_factor": 1}


def flow(page, prefix: str, shots: list[tuple[str, float]]) -> None:
    """shots: (nama file, jeda setelah klik sebelumnya). Klik dipetakan dari urutan standar."""
    page.goto(URL)
    page.wait_for_timeout(4500)
    for i, (name, _) in enumerate(shots):
        if i == 1:
            page.click('[data-action="go-level-select"]')
        elif i == 2:
            page.click('[data-action="select-level-1"]')
            page.wait_for_timeout(6200)
        elif i == 3:
            page.click('[data-action="start-game"]')
        elif i == 4:
            page.click('[data-action="select-mode-solo"]')
        page.wait_for_timeout(900)
        page.screenshot(path=str(OUT / f"{prefix}-{name}.png"))
        print("ok", f"{prefix}-{name}")


def back(page) -> None:
    page.locator('[data-action="go-back"]:visible').first.click()
    page.wait_for_timeout(400)


def spinner(page, prefix: str) -> None:
    back(page)
    back(page)
    page.click('[data-action="select-level-3"]')
    page.wait_for_timeout(6200)
    page.click('[data-action="start-game"]')
    page.wait_for_timeout(500)
    page.click('[data-action="select-mode-solo"]')
    page.wait_for_timeout(1000)
    page.screenshot(path=str(OUT / f"{prefix}-6-spinner.png"))
    print("ok", f"{prefix}-6-spinner")


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch()
        phone = browser.new_context(**PHONE, is_mobile=True, has_touch=True).new_page()
        flow(phone, "phone", [("1-menu", 0), ("2-level", 0), ("3-book", 0), ("4-mode", 0), ("5-arena", 0)])
        spinner(phone, "phone")
        tablet = browser.new_context(**TABLET, is_mobile=True, has_touch=True).new_page()
        flow(tablet, "tablet", [("1-menu", 0), ("2-arena", 0)])
        tablet.screenshot(path=str(OUT / "tablet-2-arena.png"))
        browser.close()
    for f in sorted(OUT.glob("*.png")):
        from PIL import Image

        print(f.name, Image.open(f).size, f"{f.stat().st_size // 1024} KB")
