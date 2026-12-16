"""Semantic retrieval service querying PostgreSQL + pgvector."""

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import Settings, get_settings
from app.database.repositories import KnowledgeRepository
from app.rag.retriever import RetrievedChunk
from app.services.embedding_service import EmbeddingService


class RetrievalService:
    """Embed incoming recruiter questions and fetch top-k grounded chunks."""

    def __init__(
        self,
        session: AsyncSession,
        *,
        embedding_service: EmbeddingService | None = None,
        settings: Settings | None = None,
    ) -> None:
        self.repo = KnowledgeRepository(session)
        self.settings = settings or get_settings()
        self.embedder = embedding_service or EmbeddingService(self.settings)

    async def retrieve(
        self,
        query: str,
        *,
        top_k: int | None = None,
        similarity_threshold: float | None = None,
    ) -> list[RetrievedChunk]:
        """Return relevant knowledge chunks ordered by cosine similarity."""
        query_vector = await self.embedder.embed_query(query)
        rows = await self.repo.search_similar_chunks(
            query_embedding=query_vector,
            top_k=top_k or self.settings.RAG_TOP_K,
            similarity_threshold=(
                similarity_threshold
                if similarity_threshold is not None
                else self.settings.RAG_SIMILARITY_THRESHOLD
            ),
        )
        return [
            RetrievedChunk(
                source=doc.filename,
                section=chunk.section_heading,
                content=chunk.content,
                similarity=similarity,
            )
            for chunk, doc, similarity in rows
        ]
