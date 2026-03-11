from __future__ import annotations

import re
from pathlib import Path
from typing import Tuple

import docx
import fitz


class ParseError(Exception):
    pass


def _clean_text(text: str) -> str:
    text = text.replace("\x00", " ")
    text = re.sub(r"\s+", " ", text)
    return text.strip()


def parse_pdf(file_path: Path) -> Tuple[str, int]:
    try:
        document = fitz.open(file_path)
    except Exception as error:
        raise ParseError(f"Unable to open PDF: {error}") from error

    pages = []
    for page in document:
        pages.append(page.get_text("text"))

    raw_text = _clean_text("\n".join(pages))
    return raw_text, document.page_count


def parse_docx(file_path: Path) -> Tuple[str, int]:
    try:
        document = docx.Document(file_path)
    except Exception as error:
        raise ParseError(f"Unable to open DOCX: {error}") from error

    lines = [paragraph.text for paragraph in document.paragraphs if paragraph.text]
    raw_text = _clean_text("\n".join(lines))
    page_count_estimate = max(1, len(lines) // 35) if lines else 1
    return raw_text, page_count_estimate


def parse_document(file_path: Path) -> Tuple[str, int]:
    suffix = file_path.suffix.lower()
    if suffix == ".pdf":
        return parse_pdf(file_path)
    if suffix == ".docx":
        return parse_docx(file_path)
    raise ParseError("Unsupported file format. Upload PDF or DOCX.")
