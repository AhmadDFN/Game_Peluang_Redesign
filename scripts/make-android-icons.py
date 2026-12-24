"""Membuat ikon launcher Android (mipmap) dan splash dari store/icon-512.png.

Menulis langsung ke android/app/src/main/res/mipmap-*/ dan drawable*/.
Jalankan: python scripts/make-android-icons.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / "android" / "app" / "src" / "main" / "res"
ICON = Image.open(ROOT / "store" / "icon-512.png").convert("RGBA")

DENSITIES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}


def launcher() -> None:
    for density, size in DENSITIES.items():
        folder = RES / f"mipmap-{density}"
        folder.mkdir(parents=True, exist_ok=True)
        ICON.resize((size, size), Image.LANCZOS).save(folder / "ic_launcher.png")
        ICON.resize((size, size), Image.LANCZOS).save(folder / "ic_launcher_round.png")
        # Foreground adaptive icon: area aman 66/108 di tengah kanvas 108dp.
        canvas = size * 108 // 48
        inner = int(canvas * 66 / 108)
        fg = Image.new("RGBA", (canvas, canvas), (0, 0, 0, 0))
        fg.paste(ICON.resize((inner, inner), Image.LANCZOS), ((canvas - inner) // 2, (canvas - inner) // 2))
        fg.save(folder / "ic_launcher_foreground.png")
        print(density, size)


def splash() -> None:
    # Splash Capacitor: logo di tengah latar gelap, beberapa ukuran.
    for name, size in (("splash", (2732, 2732)),):
        image = Image.new("RGB", size, "#0B0F19")
        logo = ICON.resize((512, 512), Image.LANCZOS)
        image.paste(logo, ((size[0] - 512) // 2, (size[1] - 512) // 2), logo)
        image.save(RES / "drawable" / f"{name}.png")
        print(name, size)


if __name__ == "__main__":
    launcher()
    splash()
