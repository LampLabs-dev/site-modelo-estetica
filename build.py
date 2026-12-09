#!/usr/bin/env python3
"""Atualiza robots.txt e sitemap.xml a partir de cliente.json."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CLIENTE = ROOT / "cliente.json"


def main() -> None:
    data = json.loads(CLIENTE.read_text(encoding="utf-8"))
    dominio = data["site"]["dominio"].rstrip("/") + "/"

    (ROOT / "robots.txt").write_text(
        f"User-agent: *\nAllow: /\n\nSitemap: {dominio}sitemap.xml\n",
        encoding="utf-8",
    )

    (ROOT / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        "  <url>\n"
        f"    <loc>{dominio}</loc>\n"
        "    <changefreq>monthly</changefreq>\n"
        "    <priority>1.0</priority>\n"
        "  </url>\n"
        "</urlset>\n",
        encoding="utf-8",
    )

    print(f"OK — robots.txt e sitemap.xml atualizados para {dominio}")


if __name__ == "__main__":
    main()
