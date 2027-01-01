"""Assemble docs/ from src/. usage: python tools/build.py  (needs: pip install markdown)"""
import re
import shutil
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "src", ROOT / "docs"


def chapter(path):
    head, body = path.read_text(encoding="utf8").split("\n\n", 1)
    meta = dict(line.split(": ", 1) for line in head.splitlines())
    order, slug = path.stem.split("-", 1)
    body = re.sub(r"\[\[(.+?)\]\]", r"<kbd>\1</kbd>", body)
    html = markdown.markdown(body, extensions=["sane_lists"])
    html = re.sub(r"<p>\{w:([\w-]+)\}</p>", r'<div class="widget" data-widget="\1"></div>', html)
    return {"n": int(order), "slug": slug, "html": html, **meta}


chapters = sorted((chapter(p) for p in (SRC / "guide").glob("*.md")), key=lambda c: c["n"])

nav = "\n".join(f'<li><a href="#{c["slug"]}">{c["title"]}</a></li>' for c in chapters)
steps = "\n".join(
    f'<li><a href="#{c["slug"]}"><b>{c["title"]}</b><span>{c["line"]}</span></a></li>' for c in chapters)
articles = []
for i, c in enumerate(chapters):
    after = chapters[i + 1] if i + 1 < len(chapters) else None
    more = (f'<a class="next" href="#{after["slug"]}"><span>Chapitre suivant</span><b>{after["title"]}</b></a>'
            if after else '<a class="next" href="#carte"><span>Et maintenant</span><b>Ouvrir la carte</b></a>')
    articles.append(f'<article class="view chapter" id="v-{c["slug"]}">\n<h1>{c["title"]}</h1>\n'
                    f'<p class="lead">{c["line"]}</p>\n{c["html"]}\n{more}\n</article>')

page = (SRC / "index.html").read_text(encoding="utf8")
for key, value in {"nav": nav, "steps": steps, "chapters": "\n\n".join(articles)}.items():
    page = page.replace("{{" + key + "}}", value)

shutil.rmtree(OUT, ignore_errors=True)
(OUT / "fonts").mkdir(parents=True)
(OUT / "index.html").write_text(page, encoding="utf8")
(OUT / ".nojekyll").touch()
for name in ("style.css", "app.js", "data.json"):
    shutil.copy(SRC / name, OUT / name)
for font in (SRC / "fonts").glob("*.woff2"):
    shutil.copy(font, OUT / "fonts" / font.name)
print(f"{len(chapters)} chapters -> {OUT}")
