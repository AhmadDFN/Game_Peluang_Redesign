"""Membuat aset listing Play Store: ikon 512x512 dan feature graphic 1024x500.

Ikon mengikuti favicon index.html: lingkaran gelap #0B0F19 dengan poligon emas #D4AF37.
Jalankan: python scripts/make-store-assets.py
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
STORE = ROOT / "store"
STORE.mkdir(exist_ok=True)

DARK = "#0B0F19"
GOLD = "#D4AF37"


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for candidate in ("C:/Windows/Fonts/georgiab.ttf", "C:/Windows/Fonts/georgia.ttf", "C:/Windows/Fonts/arialbd.ttf"):
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue
    return ImageFont.load_default()


def make_icon(size: int = 512) -> None:
    scale = 4  # supersampling untuk tepi halus
    big = size * scale
    image = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    draw = ImageDraw.Draw(image)
    stroke = 4 * big / 64
    draw.ellipse(
        (stroke / 2, stroke / 2, big - stroke / 2, big - stroke / 2),
        fill=DARK,
        outline=GOLD,
        width=int(stroke),
    )
    # Poligon favicon: (32,10) (46,34) (38,52) (26,52) (18,34) pada viewBox 64.
    points = [(32, 10), (46, 34), (38, 52), (26, 52), (18, 34)]
    scaled = [(x * big / 64, y * big / 64) for x, y in points]
    draw.polygon(scaled, fill=GOLD)
    image = image.resize((size, size), Image.LANCZOS)
    image.save(STORE / "icon-512.png")
    print("icon-512.png", image.size)


def make_feature() -> None:
    width, height = 1024, 500
    image = Image.new("RGB", (width, height), DARK)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, height - 12, width, height), fill=GOLD)
    draw.text((64, 140), "Probify", font=font(120), fill=GOLD)
    draw.text((64, 280), "Belajar peluang dengan wayang", font=font(48), fill="#F4E7C3")
    draw.text((64, 350), "Koin · Dadu · Spinner", font=font(36), fill="#9A8F78")
    # Poligon kecil di kanan
    points = [(820, 150), (900, 290), (860, 390), (780, 390), (740, 290)]
    draw.polygon(points, fill=GOLD)
    image.save(STORE / "feature-1024x500.png")
    print("feature-1024x500.png", image.size)


if __name__ == "__main__":
    make_icon()
    make_feature()
