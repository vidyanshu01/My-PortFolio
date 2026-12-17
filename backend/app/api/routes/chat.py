"""AI Recruiter Assistant chat endpoints (JSON + SSE streaming + session history)."""

import logging
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.responses import StreamingResponse
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import limiter, sanitize_text
from app.database.connection import get_db_session
from app.database.repositories import ChatRepository
from app.schemas.chat import (
    ChatMessageOut,
    ChatRequest,
    ChatResponse,
    ChatSessionHistoryResponse,
)
from app.services.chat_service import ChatService
from app.services.embedding_service import EmbeddingConfigurationError
from app.services.llm_service import LLMConfigurationError

logger = logging.getLogger(__name__)
settings = get_settings()

router = APIRouter(prefix="/chat", tags=["AI Recruiter Assistant"])


@router.post(
    "",
    response_model=ChatResponse,
    summary="Ask the AI Recruiter Assistant (JSON or SSE stream)",
)
@limiter.limit(settings.RATE_LIMIT_CHAT)
async def chat_with_assistant(
    request: Request,
    payload: ChatRequest,
    db: AsyncSession = Depends(get_db_session),
):
    """Answer a recruiter question grounded in Vidyanshu's knowledge base."""
    clean_question = sanitize_text(payload.message)
    if not clean_question:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="Question cannot be empty.",
        )

    service = ChatService(db)

    try:
        if payload.stream:
            return StreamingResponse(
                service.stream_question_sse(
                    question=clean_question,
                    session_id=payload.session_id,
                ),
                media_type="text/event-stream",
                headers={
                    "Cache-Control": "no-cache",
                    "X-Accel-Buffering": "no",
                },
            )

        return await service.answer_question(
            question=clean_question,
            session_id=payload.session_id,
        )
    except (EmbeddingConfigurationError, LLMConfigurationError) as exc:
        logger.warning("AI provider not configured: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc


@router.get(
    "/sessions/{session_id}",
    response_model=ChatSessionHistoryResponse,
    summary="Retrieve conversation history for a chat session",
)
async def get_chat_session_history(
    session_id: UUID,
    db: AsyncSession = Depends(get_db_session),
) -> ChatSessionHistoryResponse:
    """Return ordered messages for a given chat session UUID."""
    repo = ChatRepository(db)
    chat_session = await repo.get_session_with_messages(session_id)
    if chat_session is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Chat session '{session_id}' was not found.",
        )

    return ChatSessionHistoryResponse(
        session_id=chat_session.id,
        created_at=chat_session.created_at,
        messages=[
            ChatMessageOut(
                id=m.id,
                role=m.role,
                content=m.content,
                sources=None,
                diagram=getattr(m, "diagram", None),
                created_at=m.created_at,
            )
            for m in chat_session.messages
        ],
    )
