#!/usr/bin/env python3
"""Extract UTF-8 plain text from TXT, Markdown, ODT, DOCX or PDF."""
from __future__ import annotations
import argparse
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET


def normalize(text: str) -> str:
    text = text.replace("\u00ad", "").replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r" *\n *", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip() + "\n"


def extract_txt(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def extract_odt(path: Path) -> str:
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("content.xml"))
    return "\n".join(
        value for element in root.iter()
        if element.tag.endswith("}p") or element.tag.endswith("}h")
        if (value := "".join(element.itertext()).strip())
    )


def extract_docx(path: Path) -> str:
    with zipfile.ZipFile(path) as archive:
        root = ET.fromstring(archive.read("word/document.xml"))
    paragraphs = []
    for paragraph in root.iter():
        if paragraph.tag.endswith("}p"):
            value = "".join(node.text or "" for node in paragraph.iter() if node.tag.endswith("}t")).strip()
            if value:
                paragraphs.append(value)
    return "\n".join(paragraphs)


def extract_pdf(path: Path) -> str:
    try:
        from pypdf import PdfReader
    except ImportError as exc:
        raise RuntimeError("Install PDF support with: python3 -m pip install pypdf") from exc
    return "\n\n".join((page.extract_text() or "") for page in PdfReader(str(path)).pages)


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    extractors = {".txt": extract_txt, ".md": extract_txt, ".odt": extract_odt, ".docx": extract_docx, ".pdf": extract_pdf}
    extractor = extractors.get(args.input.suffix.lower())
    if not extractor:
        print(f"Unsupported format: {args.input.suffix}", file=sys.stderr)
        return 1
    try:
        text = normalize(extractor(args.input))
    except Exception as exc:
        print(f"Extraction failed: {exc}", file=sys.stderr)
        return 1
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(text, encoding="utf-8")
    print(f"Extracted {len(text):,} characters to {args.output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
