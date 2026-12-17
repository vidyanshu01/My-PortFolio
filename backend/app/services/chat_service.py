"""Chat service coordinating session history, LangGraph RAG, and persistence."""

from collections.abc import AsyncIterator
import json
import logging
from pathlib import Path
from uuid import UUID

from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import Settings, get_settings
from app.database.models import ChatMessage, utc_now
from app.database.repositories import ChatRepository
from app.rag.diagram import resolve_architecture_diagram
from app.rag.graph import build_rag_graph, stream_rag_tokens
from app.rag.retriever import RetrievedChunk
from app.schemas.chat import ChatResponse, SourceCitation
from app.services.embedding_service import EmbeddingService
from app.services.llm_service import LLMService
from app.services.retrieval_service import RetrievalService

logger = logging.getLogger(__name__)
RAG_AUDIT_LOG_PATH = Path(__file__).resolve().parents[2] / "logs" / "rag_retrieval.jsonl"


def write_rag_audit_log(
    *,
    session_id: UUID,
    question: str,
    grounded: bool,
    citations: list[SourceCitation],
) -> None:
    """Append retrieval metadata privately on the server for owner inspection."""
    try:
        RAG_AUDIT_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
        entry = {
            "timestamp": utc_now().isoformat(),
            "session_id": str(session_id),
            "question": question,
            "grounded": grounded,
            "retrieved_sources": [c.model_dump() for c in citations],
        }
        with RAG_AUDIT_LOG_PATH.open("a", encoding="utf-8") as fh:
            fh.write(json.dumps(entry, ensure_ascii=False) + "\n")
    except Exception as exc:
        logger.warning("Unable to write private RAG audit log: %s", exc)


def format_history_text(messages: list[ChatMessage]) -> str:
    """Format recent chat turns into compact text for conversational context."""
    if not messages:
        return ""
    return "\n".join(f"{msg.role.capitalize()}: {msg.content}" for msg in messages)


def deduplicate_citations(chunks: list[RetrievedChunk]) -> list[SourceCitation]:
    """Return unique (source, section) citations keeping highest similarity."""
    best: dict[tuple[str, str], SourceCitation] = {}
    for chunk in chunks:
        key = (chunk.source, chunk.section)
        sim = round(chunk.similarity, 4)
        if key not in best or sim > best[key].similarity:
            best[key] = SourceCitation(
                source=chunk.source,
                section=chunk.section,
                similarity=sim,
            )
    return sorted(best.values(), key=lambda c: c.similarity, reverse=True)


class ChatService:
    """High-level service backing /api/v1/chat endpoints."""

    def __init__(
        self,
        session: AsyncSession,
        *,
        settings: Settings | None = None,
        embedding_service: EmbeddingService | None = None,
        llm_service: LLMService | None = None,
    ) -> None:
        self.db = session
        self.settings = settings or get_settings()
        self.chat_repo = ChatRepository(session)
        self.embedder = embedding_service or EmbeddingService(self.settings)
        self.llm = llm_service or LLMService(self.settings)
        self.retriever = RetrievalService(
            session, embedding_service=self.embedder, settings=self.settings
        )

    async def answer_question(
        self,
        *,
        question: str,
        session_id: UUID | None = None,
    ) -> ChatResponse:
        """Process a recruiter question via LangGraph RAG and persist the turn."""
        chat_session = await self.chat_repo.get_or_create_session(session_id)
        recent = await self.chat_repo.get_recent_messages(chat_session.id, limit=6)
        history_text = format_history_text(recent)

        await self.chat_repo.add_message(
            session_id=chat_session.id,
            role="user",
            content=question,
        )

        rag_graph = build_rag_graph(
            retrieval_service=self.retriever,
            llm_service=self.llm,
        )
        result = await rag_graph.ainvoke(
            {
                "question": question,
                "history_text": history_text,
                "retrieved_chunks": [],
                "grounded": False,
                "answer": "",
            }
        )

        citations = deduplicate_citations(result.get("retrieved_chunks", []))
        grounded = bool(result.get("grounded", False))
        answer = result["answer"]
        diagram = await resolve_architecture_diagram(
            question=question,
            answer=answer,
            grounded=grounded,
            chunks=result.get("retrieved_chunks", []),
            llm_service=self.llm,
        )
        diagram_dict = diagram.model_dump() if diagram else None

        await self.chat_repo.add_message(
            session_id=chat_session.id,
            role="assistant",
            content=answer,
            sources=[c.model_dump() for c in citations] if citations else None,
            diagram=diagram_dict,
        )
        write_rag_audit_log(
            session_id=chat_session.id,
            question=question,
            grounded=grounded,
            citations=citations,
        )

        # Keep retrieved source details private on the server; do not expose to recruiters.
        return ChatResponse(
            session_id=chat_session.id,
            answer=answer,
            grounded=grounded,
            sources=[],
            diagram=diagram,
        )

    async def stream_question_sse(
        self,
        *,
        question: str,
        session_id: UUID | None = None,
    ) -> AsyncIterator[str]:
        """Yield Server-Sent Events (SSE) for streaming recruiter chat responses."""
        chat_session = await self.chat_repo.get_or_create_session(session_id)
        recent = await self.chat_repo.get_recent_messages(chat_session.id, limit=6)
        history_text = format_history_text(recent)

        await self.chat_repo.add_message(
            session_id=chat_session.id,
            role="user",
            content=question,
        )

        yield f"data: {json.dumps({'type': 'session', 'session_id': str(chat_session.id)})}\n\n"

        chunks = await self.retriever.retrieve(question)
        citations = deduplicate_citations(chunks)
        grounded = len(chunks) > 0

        full_parts: list[str] = []
        try:
            async for token in stream_rag_tokens(
                question=question,
                history_text=history_text,
                chunks=chunks,
                llm_service=self.llm,
            ):
                full_parts.append(token)
                yield f"data: {json.dumps({'type': 'token', 'content': token})}\n\n"
        except Exception as exc:
            logger.exception("Error while streaming RAG response: %s", exc)
            yield f"data: {json.dumps({'type': 'error', 'detail': 'Unable to generate response right now.'})}\n\n"
            return

        full_answer = "".join(full_parts).strip()
        diagram = await resolve_architecture_diagram(
            question=question,
            answer=full_answer,
            grounded=grounded,
            chunks=chunks,
            llm_service=self.llm,
        )
        diagram_dict = diagram.model_dump() if diagram else None

        await self.chat_repo.add_message(
            session_id=chat_session.id,
            role="assistant",
            content=full_answer,
            sources=[c.model_dump() for c in citations] if citations else None,
            diagram=diagram_dict,
        )
        write_rag_audit_log(
            session_id=chat_session.id,
            question=question,
            grounded=grounded,
            citations=citations,
        )

        yield (
            "data: "
            + json.dumps(
                {
                    "type": "done",
                    "session_id": str(chat_session.id),
                    "grounded": grounded,
                    "diagram": diagram_dict,
                }
            )
            + "\n\n"
        )
