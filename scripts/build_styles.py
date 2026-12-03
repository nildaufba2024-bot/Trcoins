"""Bundle the unchanged approved CSS cascade into one render-blocking file."""
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
order = ["style.css", "supremo.css", "supremo-03-2.css", "gtr-campaign.css", "simulator-gtr.css", "catalogo.css", "catalogo-03-2.css", "local-pages.css", "consolidacao-gtr.css", "implementation.css"]
output = "\n".join(f"/* {name} */\n" + (PUBLIC / name).read_text(encoding="utf-8") for name in order)
(PUBLIC / "gtr.css").write_text(output, encoding="utf-8")
print(f"gtr.css: {len(output.encode('utf-8'))} bytes from {len(order)} CSS files")
