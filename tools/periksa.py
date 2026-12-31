#!/usr/bin/env python3
"""Periksa halaman: berkas dan jangkar yang ditautkan ada, gambar beralt dan berukuran, id unik, tidak ada sumber luar."""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path

AKAR = Path(__file__).resolve().parent.parent
VOID_LUAR = {"a", "meta"}  # tautan biasa boleh ke luar, aset tidak
ids, rujukan, galat = [], [], []


class Halaman(HTMLParser):
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            ids.append(a["id"])
        if tag == "img" and a.get("id") != "viewer-img":
            for wajib in ("alt", "width", "height"):
                if wajib not in a:
                    galat.append(f"<img src={a.get('src')}> tanpa {wajib}")
        for k in ("href", "src"):
            if k in a and a.get("rel") != "canonical":
                rujukan.append((tag, a[k]))
        for k in ("aria-controls", "for"):
            if k in a:
                rujukan.append((tag, "#" + a[k]))


html = (AKAR / "index.html").read_text(encoding="utf-8")
Halaman().feed(html)
galat += [f"id ganda: {i}" for i in set(ids) if ids.count(i) > 1]
rujukan += [("css", "css/" + u) for u in re.findall(r'url\("([^"]+)"\)', (AKAR / "css/style.css").read_text())]
galat += [f"app.js memakai id yang tidak ada: {i}" for i in set(re.findall(r'\$\("([^"]+)"\)', (AKAR / "js/app.js").read_text())) - set(ids)]
for tag, u in rujukan:
    if u.startswith("#"):
        if u[1:] not in ids:
            galat.append(f"jangkar tidak ada: {u}")
    elif re.match(r"https?:", u):
        if tag not in VOID_LUAR:
            galat.append(f"<{tag}> memuat sumber luar: {u}")
    elif not (AKAR / u).is_file():
        galat.append(f"berkas tidak ada: {u}")
for u in re.findall(r'content="https://jossman14\.github\.io/jossman\.github\.io/([^"]+)"', html):
    if not (AKAR / u).is_file():
        galat.append(f"berkas tidak ada: {u}")

print("\n".join(sorted(galat)) or f"Lolos: {len(rujukan)} rujukan, {len(ids)} id")
sys.exit(bool(galat))
