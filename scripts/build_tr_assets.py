"""Create TR branding variants at the approved site's existing image dimensions."""

from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "public" / "assets"


def variant(source: Path, target: Path, width: int, kind: str, quality: int) -> None:
    with Image.open(source) as original:
        image = original.copy()
        if image.width != width:
            image = image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
        target.parent.mkdir(parents=True, exist_ok=True)
        image.save(target, format=kind, quality=quality)


for name, widths in (("hero-desktop", (960, 1440, 1672)), ("hero-mobile", (480, 720, 941))):
    source = ASSETS / "gtr" / "source" / f"{name}.png"
    for width in widths:
        for kind, quality in (("WEBP", 84), ("AVIF", 66)):
            variant(source, ASSETS / "gtr" / "hero" / f"{name}-{width}.{kind.lower()}", width, kind, quality)

coin = ASSETS / "gtr" / "source" / "coin-element.png"
for width in (96, 192):
    for kind, quality in (("WEBP", 84), ("AVIF", 66)):
        variant(coin, ASSETS / "gtr" / "elements" / f"coin-element-{width}.{kind.lower()}", width, kind, quality)
for width in (384, 768, 1536):
    for kind, quality in (("WEBP", 84), ("AVIF", 66)):
        variant(coin, ASSETS / "gtr" / "elements" / f"coin-element-{width}.{kind.lower()}", width, kind, quality)

brand = ASSETS / "brand"
with Image.open(brand / "tr-monogram-master.png") as original:
    logo = original.copy()
    bounds = logo.getchannel("A").getbbox()
    if bounds:
        logo = logo.crop(bounds)
    for label, sizes in (("tr-mark", ((96, 68), (192, 136))), ("tr-logo", ((160, 150), (320, 301)))):
        for width, height in sizes:
            canvas = Image.new("RGBA", (width, height))
            fitted = logo.copy()
            fitted.thumbnail((round(width * .92), round(height * .9)), Image.Resampling.LANCZOS)
            canvas.alpha_composite(fitted, ((width - fitted.width) // 2, (height - fitted.height) // 2))
            for kind, quality in (("WEBP", 84), ("AVIF", 66)):
                canvas.save(brand / f"{label}-{width}.{kind.lower()}", format=kind, quality=quality)
    for size in (64, 192, 512):
        canvas = Image.new("RGBA", (size, size), "#080808")
        fitted = logo.copy()
        fitted.thumbnail((round(size * .9), round(size * .9)), Image.Resampling.LANCZOS)
        canvas.alpha_composite(fitted, ((size - fitted.width) // 2, (size - fitted.height) // 2))
        canvas.save(brand / ("favicon-64.png" if size == 64 else f"app-icon-{size}.png"))

print("TR variants generated at the approved site dimensions")
