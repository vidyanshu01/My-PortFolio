"""Knowledge base loader and idempotent pgvector ingestion pipeline."""

import asyncio
import hashlib
import logging
from pathlib import Path

from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.connection import AsyncSessionLocal
from app.database.models import DocumentChunk, KnowledgeDocument
from app.rag.chunking import chunk_markdown
from app.services.embedding_service import EmbeddingService

logger = logging.getLogger(__name__)

DEFAULT_KNOWLEDGE_DIR = Path(__file__).resolve().parent.parent / "knowledge_base"


def compute_sha256(text: str) -> str:
    """Compute SHA-256 hex digest of normalized document content."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def extract_document_title(raw_text: str, fallback: str) -> str:
    """Extract the first Markdown H1 heading or fall back to filename."""
    for line in raw_text.splitlines():
        stripped = line.strip()
        if stripped.startswith("# "):
            return stripped[2:].strip()
    return fallback


async def ingest_knowledge_base(
    session: AsyncSession,
    *,
    knowledge_dir: Path = DEFAULT_KNOWLEDGE_DIR,
    embedding_service: EmbeddingService | None = None,
) -> dict[str, int]:
    """Ingest *.md files into knowledge_documents and document_chunks idempotently."""
    embedder = embedding_service or EmbeddingService()
    md_files = sorted(knowledge_dir.glob("*.md"))

    stats = {"processed": 0, "skipped": 0, "chunks_created": 0}

    for path in md_files:
        raw_text = path.read_text(encoding="utf-8")
        content_hash = compute_sha256(raw_text)
        title = extract_document_title(raw_text, path.stem.replace("_", " ").title())

        stmt = select(KnowledgeDocument).where(KnowledgeDocument.filename == path.name)
        existing_doc = (await session.execute(stmt)).scalar_one_or_none()

        if existing_doc is not None and existing_doc.content_hash == content_hash:
            stats["skipped"] += 1
            continue

        chunks = chunk_markdown(raw_text)
        if not chunks:
            stats["skipped"] += 1
            continue

        embeddings = await embedder.embed_documents([c.content for c in chunks])

        if existing_doc is None:
            doc = KnowledgeDocument(
                filename=path.name,
                title=title,
                content_hash=content_hash,
            )
            session.add(doc)
            await session.flush()
        else:
            doc = existing_doc
            doc.title = title
            doc.content_hash = content_hash
            await session.execute(
                delete(DocumentChunk).where(DocumentChunk.document_id == doc.id)
            )

        for chunk, vector in zip(chunks, embeddings, strict=True):
            session.add(
                DocumentChunk(
                    document_id=doc.id,
                    chunk_index=chunk.chunk_index,
                    section_heading=chunk.section_heading,
                    content=chunk.content,
                    token_count=chunk.token_count,
                    embedding=vector,
                )
            )
            stats["chunks_created"] += 1

        stats["processed"] += 1

    await session.commit()
    logger.info("Knowledge base ingestion finished: %s", stats)
    return stats


async def _main() -> None:
    logging.basicConfig(level=logging.INFO)
    async with AsyncSessionLocal() as session:
        stats = await ingest_knowledge_base(session)
        print(f"Ingestion complete: {stats}")


if __name__ == "__main__":
    asyncio.run(_main())
