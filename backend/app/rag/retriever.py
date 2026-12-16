"""Structured retrieval types and prompt context formatting."""

from dataclasses import dataclass


@dataclass(slots=True)
class RetrievedChunk:
    """A knowledge base chunk matched by pgvector cosine similarity."""

    source: str
    section: str
    content: str
    similarity: float


def format_context_blocks(chunks: list[RetrievedChunk]) -> str:
    """Format retrieved chunks into clearly attributed context blocks for the LLM."""
    if not chunks:
        return ""
    blocks = []
    for idx, chunk in enumerate(chunks, start=1):
        blocks.append(
            f"[Context {idx} | Source: {chunk.source} | Section: {chunk.section} | "
            f"Similarity: {chunk.similarity:.2f}]\n{chunk.content}"
        )
    return "\n\n---\n\n".join(blocks)
