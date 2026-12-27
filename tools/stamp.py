"""Run before every commit: puts each script's and stylesheet's fingerprint in its address,
so browsers never mix a new page with an old saved script."""
import hashlib, re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
for page in [root / "en/index.html", root / "ro/index.html", root / "guide/index.html", root / "player.html"]:
    def stamp(m):
        digest = hashlib.sha256((page.parent / m[2]).resolve().read_bytes()).hexdigest()[:8]
        return f'{m[1]}="{m[2]}?v={digest}"'
    page.write_text(re.sub(r'(href|src)="([^"?]+\.(?:css|js))(?:\?v=\w+)?"', stamp, page.read_text()))
