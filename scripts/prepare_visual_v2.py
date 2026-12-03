"""Make responsive copies of the generated TR artwork without enlarging masters."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

from PIL import Image

root = Path(__file__).resolve().parents[1]
masters = root / "research/visual-v2/masters"
out = root / "public/assets/tr-visual-v2"
out.mkdir(parents=True, exist_ok=True)

widths = {
    "service-matches": (640, 1000, 1536),
    "service-challenges": (640, 1000, 1536),
    "service-dme": (640, 1000, 1536),
    "dme-crest": (384, 768),
    "support-headset": (512, 1024),
    "process-controller": (384, 768),
    "process-magnifier": (384, 768),
    "fact-target": (256, 512),
    "fact-card": (256, 512),
    "fact-shield": (256, 512),
}
manifest = {"generator": "built-in image_gen", "native_4k": False, "assets": {}}

for name, wanted_widths in widths.items():
    source = masters / f"{name}.png"
    if not source.is_file():
        raise FileNotFoundError(source)
    with Image.open(source) as original:
        master = original.convert("RGBA" if "A" in original.getbands() else "RGB")
        native_width, native_height = master.size
        variants = []
        for width in wanted_widths:
            if width > native_width:
                raise ValueError(f"{name}: {width}px would enlarge {native_width}px native art")
            image = master.copy()
            if width != native_width:
                height = round(native_height * width / native_width)
                image = image.resize((width, height), Image.Resampling.LANCZOS)
            for extension in ("webp", "avif"):
                target = out / f"{name}-{width}.{extension}"
                if extension == "webp":
                    image.save(target, format="WEBP", quality=90, method=6)
                else:
                    image.save(target, format="AVIF", quality=85, speed=6)
                variants.append({"file": target.name, "width": image.width, "height": image.height, "bytes": target.stat().st_size})
        manifest["assets"][name] = {
            "master": str(source.relative_to(root)).replace("\\", "/"),
            "master_width": native_width,
            "master_height": native_height,
            "master_sha256": hashlib.sha256(source.read_bytes()).hexdigest(),
            "variants": variants,
        }

report = root / "research/visual-v2/manifest.json"
report.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"Prepared {len(widths)} native masters and {sum(len(a['variants']) for a in manifest['assets'].values())} responsive files")
