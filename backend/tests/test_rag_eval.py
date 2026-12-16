"""RAG evaluation suite and ChatService end-to-end workflow tests."""

from collections import Counter
import json
import math
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock
from uuid import uuid4

import pytest

from app.rag.chunking import chunk_markdown
from app.rag.graph import UNAVAILABLE_ANSWER
from app.rag.retriever import RetrievedChunk
from app.services import chat_service as chat_service_mod
from app.services.chat_service import ChatService

KNOWLEDGE_DIR = Path(__file__).resolve().parent.parent / "app" / "knowledge_base"


def _token_vec(text: str) -> Counter[str]:
    tokens = [
        tok.strip(".,:;!?()[]{}\"'`-*#/").lower()
        for tok in text.split()
        if len(tok.strip(".,:;!?()[]{}\"'`-*#/")) > 1
    ]
    return Counter(tokens)


def _lexical_cosine(a: Counter[str], b: Counter[str]) -> float:
    common = set(a.keys()) & set(b.keys())
    if not common:
        return 0.0
    dot = sum(a[k] * b[k] for k in common)
    norm_a = math.sqrt(sum(v * v for v in a.values()))
    norm_b = math.sqrt(sum(v * v for v in b.values()))
    return dot / (norm_a * norm_b) if norm_a and norm_b else 0.0


def _load_real_kb_chunks() -> list[tuple[str, str, str]]:
    items: list[tuple[str, str, str]] = []
    for path in sorted(KNOWLEDGE_DIR.glob("*.md")):
        for chunk in chunk_markdown(path.read_text(encoding="utf-8")):
            items.append((path.name, chunk.section_heading, chunk.content))
    return items


@pytest.mark.parametrize(
    ("question", "expected_source"),
    [
        ("Tell me about Vidyanshu.", "profile.md"),
        ("What programming languages does he know?", "skills.md"),
        ("Explain his AgentX project.", "projects.md"),
        ("Does he have experience with RAG?", "projects.md"),
        ("What backend technologies has he used?", "skills.md"),
        ("Explain his CloudImage project architecture.", "projects.md"),
        ("What makes him suitable for an AI Engineer internship?", "experience.md"),
        ("What projects demonstrate his machine learning skills?", "projects.md"),
    ],
)
def test_real_knowledge_base_retrieval_coverage(
    question: str, expected_source: str
) -> None:
    """All 8 core recruiter questions retrieve expected verified KB documents."""
    kb_chunks = _load_real_kb_chunks()
    q_vec = _token_vec(question)

    scored = sorted(
        (
            (_lexical_cosine(q_vec, _token_vec(content)), filename, heading)
            for filename, heading, content in kb_chunks
        ),
        reverse=True,
    )
    top_sources = {filename for _, filename, _ in scored[:4]}

    assert scored[0][0] > 0.0
    assert expected_source in top_sources


def test_out_of_scope_question_has_zero_overlap_with_unverified_claims() -> None:
    """Knowledge base contains zero fabricated salary, PhD, or FAANG employment claims."""
    all_text = "\n".join(
        p.read_text(encoding="utf-8").lower()
        for p in KNOWLEDGE_DIR.glob("*.md")
    )
    for forbidden in ("microsoft", "google internship", "salary", "phd"):
        assert forbidden not in all_text


async def test_chat_service_answer_and_persistence(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """ChatService keeps public sources empty while saving DB sources + private audit log."""
    log_path = tmp_path / "rag_retrieval.jsonl"
    monkeypatch.setattr(chat_service_mod, "RAG_AUDIT_LOG_PATH", log_path)

    session_id = uuid4()
    fake_session = SimpleNamespace(id=session_id)
    db = AsyncMock()

    llm_mock = AsyncMock()
    llm_mock.generate.return_value = "Vidyanshu knows Python, C, and C++."

    service = ChatService(
        db,
        embedding_service=AsyncMock(),
        llm_service=llm_mock,
    )
    service.chat_repo = AsyncMock()
    service.chat_repo.get_or_create_session.return_value = fake_session
    service.chat_repo.get_recent_messages.return_value = []
    service.retriever = AsyncMock()
    service.retriever.retrieve.return_value = [
        RetrievedChunk(
            source="skills.md",
            section="Programming Languages",
            content="Python, C, C++",
            similarity=0.92,
        )
    ]

    response = await service.answer_question(
        question="What programming languages does he know?",
        session_id=session_id,
    )

    assert response.session_id == session_id
    assert response.grounded is True
    assert "Python" in response.answer
    assert response.sources == []
    assert service.chat_repo.add_message.await_count == 2
    saved_assistant_sources = service.chat_repo.add_message.call_args_list[1].kwargs["sources"]
    assert saved_assistant_sources[0]["source"] == "skills.md"
    assert log_path.exists()
    logged = json.loads(log_path.read_text(encoding="utf-8").strip())
    assert logged["retrieved_sources"][0]["source"] == "skills.md"


async def test_chat_service_stream_emits_ordered_sse_events(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """SSE stream emits session -> token(s) -> done without exposing retrieved docs."""
    log_path = tmp_path / "rag_retrieval.jsonl"
    monkeypatch.setattr(chat_service_mod, "RAG_AUDIT_LOG_PATH", log_path)

    session_id = uuid4()
    fake_session = SimpleNamespace(id=session_id)
    db = AsyncMock()

    async def fake_stream(**_):
        yield "CloudImage "
        yield "uses FastAPI and Backblaze B2."

    llm_mock = AsyncMock()
    llm_mock.stream_generate = fake_stream

    service = ChatService(
        db,
        embedding_service=AsyncMock(),
        llm_service=llm_mock,
    )
    service.chat_repo = AsyncMock()
    service.chat_repo.get_or_create_session.return_value = fake_session
    service.chat_repo.get_recent_messages.return_value = []
    service.retriever = AsyncMock()
    service.retriever.retrieve.return_value = [
        RetrievedChunk(
            source="projects.md",
            section="CloudImage",
            content="CloudImage uses FastAPI, PostgreSQL, and Backblaze B2.",
            similarity=0.89,
        )
    ]

    events = []
    async for raw_frame in service.stream_question_sse(
        question="Explain CloudImage",
        session_id=session_id,
    ):
        assert raw_frame.startswith("data: ")
        events.append(json.loads(raw_frame[6:].strip()))

    assert events[0] == {"type": "session", "session_id": str(session_id)}
    assert [e["content"] for e in events if e["type"] == "token"] == [
        "CloudImage ",
        "uses FastAPI and Backblaze B2.",
    ]
    assert events[-1]["type"] == "done"
    assert events[-1]["grounded"] is True
    assert "sources" not in events[-1]
    assert log_path.exists()


async def test_chat_service_stream_refusal_when_ungrounded(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """SSE stream emits UNAVAILABLE_ANSWER and grounded=false when no chunks match."""
    log_path = tmp_path / "rag_retrieval.jsonl"
    monkeypatch.setattr(chat_service_mod, "RAG_AUDIT_LOG_PATH", log_path)

    session_id = uuid4()
    db = AsyncMock()

    service = ChatService(
        db,
        embedding_service=AsyncMock(),
        llm_service=AsyncMock(),
    )
    service.chat_repo = AsyncMock()
    service.chat_repo.get_or_create_session.return_value = SimpleNamespace(id=session_id)
    service.chat_repo.get_recent_messages.return_value = []
    service.retriever = AsyncMock()
    service.retriever.retrieve.return_value = []

    events = []
    async for raw_frame in service.stream_question_sse(
        question="What was his salary at Google?",
    ):
        events.append(json.loads(raw_frame[6:].strip()))

    token_text = "".join(e["content"] for e in events if e["type"] == "token")
    assert token_text == UNAVAILABLE_ANSWER
    assert events[-1]["grounded"] is False
    assert "sources" not in events[-1]
