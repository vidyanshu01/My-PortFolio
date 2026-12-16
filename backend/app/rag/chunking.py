"""Markdown text cleaning and heading-aware chunking for the RAG pipeline."""

from dataclasses import dataclass
import re

_HEADING_RE = re.compile(r"^(#{1,3})\s+(.+)$")
_BLANK_LINES_RE = re.compile(r"\n{3,}")


@dataclass(slots=True)
class TextChunk:
    """Structured text chunk extracted from a Markdown knowledge document."""

    chunk_index: int
    section_heading: str
    content: str
    token_count: int


def clean_markdown(raw_text: str) -> str:
    """Normalize line endings and collapse excessive blank lines."""
    normalized = raw_text.replace("\r\n", "\n").replace("\r", "\n").strip()
    return _BLANK_LINES_RE.sub("\n\n", normalized)


def estimate_tokens(text: str) -> int:
    """Estimate token count cleanly (~0.75 words/token heuristic)."""
    return max(1, len(text.split()))


def split_with_overlap(text: str, max_chars: int = 600, overlap: int = 80) -> list[str]:
    """Split a long section cleanly on line/sentence boundaries with overlap."""
    if len(text) <= max_chars:
        return [text]

    parts: list[str] = []
    start = 0
    length = len(text)

    while start < length:
        end = min(start + max_chars, length)
        if end < length:
            split_at = text.rfind("\n", start, end)
            if split_at <= start + max_chars // 3:
                split_at = text.rfind(" ", start, end)
            if split_at > start:
                end = split_at

        piece = text[start:end].strip()
        if piece:
            parts.append(piece)

        if end >= length:
            break
        start = max(end - overlap, start + 1)

    return parts


def chunk_markdown(
    raw_text: str,
    *,
    max_chars: int = 600,
    overlap: int = 80,
) -> list[TextChunk]:
    """Split a Markdown document by headings, then chunk oversized sections."""
    cleaned = clean_markdown(raw_text)
    if not cleaned:
        return []

    sections: list[tuple[str, list[str]]] = []
    current_heading = "Overview"
    current_lines: list[str] = []

    for line in cleaned.splitlines():
        match = _HEADING_RE.match(line.strip())
        if match:
            if current_lines:
                sections.append((current_heading, current_lines))
                current_lines = []
            current_heading = match.group(2).strip()
        else:
            current_lines.append(line)

    if current_lines:
        sections.append((current_heading, current_lines))

    chunks: list[TextChunk] = []
    idx = 0
    for heading, lines in sections:
        body = "\n".join(lines).strip()
        if not body:
            continue
        section_text = f"## {heading}\n{body}"
        for piece in split_with_overlap(section_text, max_chars=max_chars, overlap=overlap):
            chunks.append(
                TextChunk(
                    chunk_index=idx,
                    section_heading=heading,
                    content=piece,
                    token_count=estimate_tokens(piece),
                )
            )
            idx += 1

    return chunks
