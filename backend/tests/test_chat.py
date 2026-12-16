"""Tests for /api/v1/chat endpoints."""

from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch
from uuid import uuid4

from httpx import AsyncClient

from app.schemas.chat import ChatResponse, SourceCitation
from app.services.embedding_service import EmbeddingConfigurationError


async def test_chat_json_success(client: AsyncClient) -> None:
    """POST /api/v1/chat returns grounded ChatResponse when stream=false."""
    session_id = uuid4()
    fake_resp = ChatResponse(
        session_id=session_id,
        answer="Vidyanshu knows Python, C, and C++.",
        grounded=True,
        sources=[
            SourceCitation(
                source="skills.md",
                section="Programming Languages",
                similarity=0.91,
            )
        ],
    )

    with patch(
        "app.api.routes.chat.ChatService.answer_question",
        new=AsyncMock(return_value=fake_resp),
    ):
        response = await client.post(
            "/api/v1/chat",
            json={"message": "What programming languages does he know?", "stream": False},
        )

    assert response.status_code == 200
    body = response.json()
    assert body["session_id"] == str(session_id)
    assert body["grounded"] is True
    assert body["sources"][0]["source"] == "skills.md"


async def test_chat_streaming_sse_success(client: AsyncClient) -> None:
    """POST /api/v1/chat with stream=true yields SSE events."""

    async def fake_stream(**_):
        yield 'data: {"type": "token", "content": "AgentX uses LangGraph."}\n\n'
        yield 'data: {"type": "done", "grounded": true, "sources": []}\n\n'

    with patch(
        "app.api.routes.chat.ChatService.stream_question_sse",
        side_effect=fake_stream,
    ):
        response = await client.post(
            "/api/v1/chat",
            json={"message": "Explain AgentX", "stream": True},
        )

    assert response.status_code == 200
    assert response.headers["content-type"].startswith("text/event-stream")
    assert "AgentX uses LangGraph." in response.text


async def test_chat_missing_api_key_returns_503(client: AsyncClient) -> None:
    """Missing Gemini/OpenAI key surfaces clean 503 error."""
    with patch(
        "app.api.routes.chat.ChatService.answer_question",
        new=AsyncMock(
            side_effect=EmbeddingConfigurationError("GEMINI_API_KEY is not configured.")
        ),
    ):
        response = await client.post(
            "/api/v1/chat",
            json={"message": "Tell me about Vidyanshu."},
        )

    assert response.status_code == 503
    assert "GEMINI_API_KEY" in response.json()["detail"]


async def test_get_chat_session_history_success(client: AsyncClient) -> None:
    """GET /api/v1/chat/sessions/{id} returns saved messages."""
    session_id = uuid4()
    now = datetime.now(timezone.utc)
    fake_session = SimpleNamespace(
        id=session_id,
        created_at=now,
        messages=[
            SimpleNamespace(
                id=uuid4(),
                role="user",
                content="Tell me about Vidyanshu.",
                sources=None,
                created_at=now,
            )
        ],
    )

    with patch(
        "app.api.routes.chat.ChatRepository.get_session_with_messages",
        new=AsyncMock(return_value=fake_session),
    ):
        response = await client.get(f"/api/v1/chat/sessions/{session_id}")

    assert response.status_code == 200
    body = response.json()
    assert body["session_id"] == str(session_id)
    assert len(body["messages"]) == 1


async def test_get_chat_session_history_not_found(client: AsyncClient) -> None:
    """GET /api/v1/chat/sessions/{id} returns 404 for unknown session."""
    with patch(
        "app.api.routes.chat.ChatRepository.get_session_with_messages",
        new=AsyncMock(return_value=None),
    ):
        response = await client.get(f"/api/v1/chat/sessions/{uuid4()}")

    assert response.status_code == 404
