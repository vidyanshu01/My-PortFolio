"""Database repository classes isolating SQLAlchemy queries from API/service layers."""

from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database.models import (
    ChatMessage,
    ChatSession,
    ContactMessage,
    DocumentChunk,
    KnowledgeDocument,
    Project,
)


class ProjectRepository:
    """Data access methods for portfolio projects."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def list_all(self) -> list[Project]:
        """Return all projects sorted by display_order."""
        stmt = select(Project).order_by(Project.display_order.asc(), Project.created_at.asc())
        result = await self.session.execute(stmt)
        return list(result.scalars().all())

    async def get_by_id_or_slug(self, identifier: str) -> Project | None:
        """Fetch a project by UUID string or unique slug."""
        try:
            project_uuid = UUID(identifier)
            stmt = select(Project).where(Project.id == project_uuid)
        except ValueError:
            stmt = select(Project).where(Project.slug == identifier)

        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()


class ContactRepository:
    """Data access methods for visitor contact inquiries."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def create(
        self,
        *,
        sender_name: str,
        sender_email: str,
        subject: str,
        message: str,
    ) -> ContactMessage:
        """Persist a validated contact inquiry."""
        record = ContactMessage(
            sender_name=sender_name,
            sender_email=sender_email,
            subject=subject,
            message=message,
        )
        self.session.add(record)
        await self.session.commit()
        await self.session.refresh(record)
        return record


class ChatRepository:
    """Data access methods for recruiter chat sessions and message history."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_or_create_session(self, session_id: UUID | None = None) -> ChatSession:
        """Return an existing chat session or create a new anonymous session."""
        if session_id is not None:
            stmt = select(ChatSession).where(ChatSession.id == session_id)
            result = await self.session.execute(stmt)
            existing = result.scalar_one_or_none()
            if existing is not None:
                return existing

        chat_session = ChatSession(id=session_id) if session_id else ChatSession()
        self.session.add(chat_session)
        await self.session.commit()
        await self.session.refresh(chat_session)
        return chat_session

    async def get_session_with_messages(self, session_id: UUID) -> ChatSession | None:
        """Load a chat session and all ordered messages."""
        stmt = (
            select(ChatSession)
            .options(selectinload(ChatSession.messages))
            .where(ChatSession.id == session_id)
        )
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def get_recent_messages(
        self, session_id: UUID, limit: int = 8
    ) -> list[ChatMessage]:
        """Fetch recent turns for conversational context."""
        stmt = (
            select(ChatMessage)
            .where(ChatMessage.session_id == session_id)
            .order_by(ChatMessage.created_at.desc())
            .limit(limit)
        )
        result = await self.session.execute(stmt)
        return list(reversed(list(result.scalars().all())))

    async def add_message(
        self,
        *,
        session_id: UUID,
        role: str,
        content: str,
        sources: list[dict] | None = None,
        diagram: dict | None = None,
    ) -> ChatMessage:
        """Append a message to a chat session."""
        msg = ChatMessage(
            session_id=session_id,
            role=role,
            content=content,
            sources=sources,
            diagram=diagram,
        )
        self.session.add(msg)
        await self.session.commit()
        await self.session.refresh(msg)
        return msg


class KnowledgeRepository:
    """Data access methods for RAG knowledge documents and pgvector chunks."""

    def __init__(self, session: AsyncSession) -> None:
        self.session = session

    async def get_document_by_filename(self, filename: str) -> KnowledgeDocument | None:
        """Return a KnowledgeDocument by filename."""
        stmt = select(KnowledgeDocument).where(KnowledgeDocument.filename == filename)
        result = await self.session.execute(stmt)
        return result.scalar_one_or_none()

    async def search_similar_chunks(
        self,
        *,
        query_embedding: list[float],
        top_k: int = 5,
        similarity_threshold: float = 0.30,
    ) -> list[tuple[DocumentChunk, KnowledgeDocument, float]]:
        """Run pgvector cosine similarity search returning (chunk, doc, similarity)."""
        distance_expr = DocumentChunk.embedding.cosine_distance(query_embedding)
        similarity_expr = (1 - distance_expr).label("similarity")

        stmt = (
            select(DocumentChunk, KnowledgeDocument, similarity_expr)
            .join(KnowledgeDocument, DocumentChunk.document_id == KnowledgeDocument.id)
            .where((1 - distance_expr) >= similarity_threshold)
            .order_by(distance_expr.asc())
            .limit(top_k)
        )
        result = await self.session.execute(stmt)
        return [(row[0], row[1], float(row[2])) for row in result.all()]
