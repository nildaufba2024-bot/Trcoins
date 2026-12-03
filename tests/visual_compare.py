"""First-fold fidelity metrics and side-by-side review artifacts."""
from __future__ import annotations

import json
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageStat

ROOT = Path(__file__).resolve().parents[1]
PROTOTYPE = ROOT.parent / "prototype-gtr-4k" / "captures-final"
OUT = ROOT / "captures"
metrics = {}
for width in (390, 1440):
    old = Image.open(PROTOTYPE / f"home-primeira-dobra-{width}.png").convert("RGB")
    new = Image.open(OUT / f"home-{width}-primeira-dobra.png").convert("RGB")
    assert old.size == new.size, (width, old.size, new.size)
    diff = ImageChops.difference(old, new)
    mean = ImageStat.Stat(diff).mean
    metrics[str(width)] = {
        "dimensions": list(old.size),
        "mean_absolute_rgb_difference": round(sum(mean) / 3, 3),
        "difference_percent_of_range": round((sum(mean) / 3) / 255 * 100, 2),
        "note": "Text and historical-price disclosures intentionally changed; this is a review metric, not a pass threshold.",
    }
    comparison = Image.new("RGB", (old.width * 2 + 18, old.height + 34), "#0b1010")
    comparison.paste(old, (0, 34))
    comparison.paste(new, (old.width + 18, 34))
    draw = ImageDraw.Draw(comparison)
    draw.text((10, 10), "PROTOTIPO APROVADO", fill="#E5BD5C")
    draw.text((old.width + 28, 10), "TR COINS", fill="#FFD700")
    comparison.save(OUT / f"comparacao-primeira-dobra-{width}.png", optimize=True)
(OUT / "comparacao-visual.json").write_text(json.dumps(metrics, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(metrics, ensure_ascii=False))
