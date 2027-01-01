"""Check visible Finnish copy on canonical pages, including expandable sections."""
import re
from pathlib import Path
from xml.etree import ElementTree
from bs4 import BeautifulSoup

root = Path(__file__).resolve().parents[1] / "public"
urls = ElementTree.parse(root / "sitemap.xml").findall(".//{*}loc")
errors = []
duplicate = re.compile(r"\b([^\W\d_]+)\s+\1\b", re.I)
placeholder = re.compile(r"\b(?:undefined|NaN|TODO|FIXME|Lorem ipsum)\b|\$\{[^}]+\}")

for loc in urls:
    path = loc.text.removeprefix("https://espanjaopas.fi/")
    html = (root / path / "index.html").read_text(encoding="utf-8")
    main = BeautifulSoup(html, "html.parser").main
    for node in main.select("h1,h2,h3,h4,p,dt,dd,summary,li,button,figcaption"):
        if node.select_one("p,ul,ol,select,button,details"):
            continue
        text = " ".join(node.stripped_strings)
        for match in duplicate.finditer(text):
            if match.group() == "Bil Bil" and "Playa de Bil Bil" in text:
                continue
            errors.append((path, match.group(), text[:120]))
        if placeholder.search(text):
            errors.append((path, "placeholder", text[:120]))

for error in errors:
    print(*error)
print(f"{len(urls)} pages, {len(errors)} potential copy errors")
raise SystemExit(bool(errors))
