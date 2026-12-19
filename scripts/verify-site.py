#!/usr/bin/env python3
"""Verify the static site in site/ is self-contained and deployable."""

from __future__ import annotations

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
EXPECTED_CNAME = "qwex.co"

REQUIRED_FILES = [
    "index.html",
    "styles.css",
    "app.js",
    "CNAME",
    "qwexlogo.png",
    "headshot.jpg",
    "resume.pdf",
]

REQUIRED_SECTION_IDS = {"intro", "experience", "projects", "about", "contact"}


class SiteParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: set[str] = set()
        self.duplicate_ids: set[str] = set()
        self.local_refs: list[str] = []
        self.anchor_refs: list[str] = []
        self.scripts: list[str] = []
        self.stylesheets: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        element_id = attr.get("id")
        if element_id:
            if element_id in self.ids:
                self.duplicate_ids.add(element_id)
            self.ids.add(element_id)

        if tag == "a" and attr.get("href", "").startswith("#"):
            self.anchor_refs.append(attr["href"][1:])

        for key in ("href", "src"):
            value = attr.get(key)
            if not value:
                continue
            parsed = urlsplit(value)
            if parsed.scheme or parsed.netloc:
                continue
            if value.startswith("#"):
                continue
            if parsed.path.startswith("/"):
                self.local_refs.append(parsed.path)
            elif parsed.path:
                self.local_refs.append(parsed.path)

        if tag == "script" and attr.get("src"):
            self.scripts.append(urlsplit(attr["src"]).path)
        if tag == "link" and attr.get("rel") == "stylesheet":
            self.stylesheets.append(urlsplit(attr.get("href", "")).path)


def main() -> int:
    errors: list[str] = []

    for name in REQUIRED_FILES:
        path = SITE / name
        if not path.is_file() or path.stat().st_size == 0:
            errors.append(f"Missing or empty required file: site/{name}")

    cname_path = SITE / "CNAME"
    if cname_path.is_file():
        actual = cname_path.read_text(encoding="utf-8").strip()
        if actual != EXPECTED_CNAME:
            errors.append(f"site/CNAME must be {EXPECTED_CNAME!r}, found {actual!r}")

    index_path = SITE / "index.html"
    if index_path.is_file():
        html = index_path.read_text(encoding="utf-8")
        parser = SiteParser()
        parser.feed(html)

        if parser.duplicate_ids:
            errors.append(f"Duplicate id attributes: {sorted(parser.duplicate_ids)}")

        missing_sections = REQUIRED_SECTION_IDS - parser.ids
        if missing_sections:
            errors.append(f"Missing section ids: {sorted(missing_sections)}")

        for anchor in parser.anchor_refs:
            if anchor and anchor not in parser.ids:
                errors.append(f"Anchor target #{anchor} not found in index.html")

        for ref in parser.local_refs:
            rel = ref.lstrip("/")
            candidate = SITE / rel
            if rel == "" or rel.endswith("/"):
                candidate = candidate / "index.html"
            if not candidate.is_file():
                errors.append(f"Referenced local file not found: {ref}")

        if "/styles.css" not in parser.stylesheets:
            errors.append("index.html must load /styles.css")
        if "/app.js" not in parser.scripts:
            errors.append("index.html must load /app.js")
        if "/assets/index-" in html:
            errors.append("index.html still references old Vite bundle assets")
        if 'src="/src/main.jsx"' in html:
            errors.append("index.html still references React source entry")

    print("Static site verified OK." if not errors else "Site verification failed:")
    for error in errors:
        print(f" - {error}", file=sys.stderr)
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
