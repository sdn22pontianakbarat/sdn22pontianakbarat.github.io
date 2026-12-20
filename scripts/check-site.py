#!/usr/bin/env python3
"""Pemeriksa statis situs SDN 22 Pontianak Barat.

Menjalankan tiga kelompok pemeriksaan:

1. Tautan & aset  — setiap href/src lokal harus menunjuk file yang ada.
2. Permintaan eksternal — gambar, script, dan stylesheet tidak boleh dimuat
   dari domain pihak ketiga saat halaman dibuka.
3. Teks terlarang — penanda data pribadi / CDN lama / shortlink internal.

Keluar dengan kode 1 bila ada masalah, agar CI menandainya.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

SKIP_PREFIXES = ("http://", "https://", "//", "mailto:", "tel:", "#", "data:", "javascript:")
TEXT_SUFFIXES = {".html", ".js", ".css", ".md", ".yml", ".yaml", ".txt", ".xml"}

# Atribut yang memuat konten saat halaman dibuka.
LOAD_ATTRS = ("img[src]", "script[src]", "link[href]", "source[src]", "video[src]", "audio[src]")

FORBIDDEN = [
    (re.compile(r"cdn\d*\.telesco\.pe", re.I), "CDN Telegram"),
    (re.compile(r"telesco\.pe", re.I), "domain Telegram"),
    (re.compile(r"images\.unsplash\.com|unsplash\.com", re.I), "foto Unsplash"),
    (re.compile(r"lh3\.googleusercontent\.com", re.I), "gambar Google"),
    (re.compile(r"i\.ytimg\.com", re.I), "thumbnail YouTube eksternal"),
    (re.compile(r"\bs\.id/", re.I), "shortlink s.id"),
    (re.compile(r"drive\.google\.com/drive/folders", re.I), "folder Google Drive"),
    (re.compile(r"\bnip\s*:", re.I), "field NIP"),
    (re.compile(r"\bnpsn\b", re.I), "NPSN"),
    (re.compile(r"\bnss\b", re.I), "NSS"),
]

errors: list[str] = []
warnings: list[str] = []


def rel(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def iter_text_files() -> list[Path]:
    files = []
    for path in ROOT.rglob("*"):
        if not path.is_file():
            continue
        if any(part in {".git", "node_modules", "assets/fonts"} for part in path.parts):
            continue
        if path.suffix.lower() in TEXT_SUFFIXES:
            files.append(path)
    return sorted(files)


def html_files() -> list[Path]:
    return sorted(p for p in ROOT.glob("*.html"))


def check_local_refs(page: Path, text: str) -> None:
    for attr in ("href", "src"):
        for m in re.finditer(rf'\b{attr}\s*=\s*"([^"]*)"', text):
            url = m.group(1).strip()
            if not url or url.startswith(SKIP_PREFIXES) or "${" in url or "{{" in url:
                continue
            target = url.split("#", 1)[0].split("?", 1)[0]
            if not target:
                continue
            resolved = (page.parent / target).resolve()
            if not resolved.exists():
                errors.append(f"{rel(page)}: rujukan tidak ditemukan -> {url}")


# rel yang tidak memuat resource saat halaman dibuka (hanya metadata/SEO).
LINK_META_RELS = {"canonical", "alternate", "author", "license", "me"}


def check_external_loads(page: Path, text: str) -> None:
    # <link> hanya dianggap pemuatan resource bila rel-nya bukan metadata SEO.
    for m in re.finditer(r"<link\b([^>]*)>", text, re.I):
        attrs = m.group(1)
        rel_m = re.search(r"\brel\s*=\s*\"([^\"]+)\"", attrs, re.I)
        href_m = re.search(r"\bhref\s*=\s*\"([^\"]+)\"", attrs, re.I)
        if not href_m:
            continue
        rels = set((rel_m.group(1) if rel_m else "").lower().split())
        if rels and rels <= LINK_META_RELS:
            continue
        url = href_m.group(1).strip()
        if url.startswith(("http://", "https://", "//")):
            errors.append(f"{rel(page)}: link dimuat dari domain eksternal -> {url}")

    patterns = {
        "img": r"<img\b[^>]*\bsrc\s*=\s*\"([^\"]+)\"",
        "script": r"<script\b[^>]*\bsrc\s*=\s*\"([^\"]+)\"",
    }
    for kind, pattern in patterns.items():
        for m in re.finditer(pattern, text, re.I):
            url = m.group(1).strip()
            if url.startswith(("http://", "https://", "//")):
                errors.append(f"{rel(page)}: {kind} dimuat dari domain eksternal -> {url}")


def check_forbidden(path: Path, text: str) -> None:
    for pattern, label in FORBIDDEN:
        for m in pattern.finditer(text):
            line = text.count("\n", 0, m.start()) + 1
            errors.append(f"{rel(path)}:{line}: {label} terdeteksi -> {m.group(0)[:40]}")


def check_pages_have_shell() -> None:
    for page in html_files():
        if page.name == "live-tv.html":
            continue  # halaman mandiri, tidak memakai header/footer bersama
        text = page.read_text(encoding="utf-8")
        for marker in ("data-site-header", "data-site-footer"):
            if marker not in text:
                errors.append(f"{rel(page)}: tidak memakai {marker}")
        for tag in ("</head>", "</body>", "</html>"):
            if tag not in text:
                errors.append(f"{rel(page)}: struktur HTML rusak, {tag} tidak ditemukan")


def main() -> int:
    for page in html_files():
        text = page.read_text(encoding="utf-8")
        check_local_refs(page, text)
        check_external_loads(page, text)

    for path in iter_text_files():
        try:
            text = path.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        check_forbidden(path, text)

    check_pages_have_shell()

    for warning in warnings:
        print(f"PERINGATAN  {warning}")
    for error in errors:
        print(f"GAGAL       {error}")

    print(f"\n{len(html_files())} halaman diperiksa, {len(errors)} masalah, {len(warnings)} peringatan.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
