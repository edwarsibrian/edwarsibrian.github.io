#!/usr/bin/env python3
"""Verifica que cada href/src local de los HTML en site/ apunte a un archivo existente."""
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

SITE = Path(__file__).resolve().parent.parent / "site"


class Refs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in ("href", "src") and value:
                self.refs.append(value)


def is_local(ref: str) -> bool:
    u = urlparse(ref)
    return not u.scheme and not u.netloc and not ref.startswith(("#", "mailto:", "tel:"))


errors = []
for page in sorted(SITE.glob("*.html")):
    parser = Refs()
    parser.feed(page.read_text(encoding="utf-8"))
    for ref in filter(is_local, parser.refs):
        path = urlparse(ref).path
        target = SITE / path.lstrip("/") if path.startswith("/") else page.parent / path
        if path in ("", "/"):
            target = SITE / "index.html"
        if not target.exists():
            errors.append(f"{page.name}: referencia rota -> {ref}")

if errors:
    print("\n".join(errors))
    sys.exit(1)
print("Referencias locales OK")