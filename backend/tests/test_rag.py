"""Tests for RAG chunking, idempotent ingestion, and LangGraph orchestration."""

from pathlib import Path
from unittest.mock import AsyncMock, MagicMock

from app.rag.chunking import chunk_markdown
from app.rag.graph import RECRUITER_SYSTEM_PROMPT, UNAVAILABLE_ANSWER, build_rag_graph
from app.rag.ingestion import compute_sha256, ingest_knowledge_base
from app.rag.retriever import RetrievedChunk


def test_chunk_markdown_preserves_headings_and_splits_large_sections() -> None:
    """Heading-aware chunking attaches section headings and splits long content."""
    sample = "# Profile\n\n## Summary\n" + ("Vidyanshu builds FastAPI and RAG systems. " * 25)
    chunks = chunk_markdown(sample, max_chars=250, overlap=40)

    assert len(chunks) > 1
    assert all(chunk.section_heading == "Summary" for chunk in chunks)
    assert [chunk.chunk_index for chunk in chunks] == list(range(len(chunks)))


async def test_ingest_skips_unchanged_documents(tmp_path: Path) -> None:
    """SHA-256 matching prevents redundant embedding API calls."""
    doc_file = tmp_path / "profile.md"
    content = "# Profile\n\n## Info\nVidyanshu Kushawaha"
    doc_file.write_text(content, encoding="utf-8")

    existing_doc = MagicMock()
    existing_doc.content_hash = compute_sha256(content)

    execute_result = MagicMock()
    execute_result.scalar_one_or_none.return_value = existing_doc

    session = AsyncMock()
    session.execute.return_value = execute_result

    embedder = AsyncMock()
    stats = await ingest_knowledge_base(
        session,
        knowledge_dir=tmp_path,
        embedding_service=embedder,
    )

    assert stats == {"processed": 0, "skipped": 1, "chunks_created": 0}
    embedder.embed_documents.assert_not_awaited()


async def test_rag_graph_returns_grounded_answer_when_chunks_found() -> None:
    """LangGraph routes to generate when relevant chunks are retrieved."""
    retrieval_service = AsyncMock()
    retrieval_service.retrieve.return_value = [
        RetrievedChunk(
            source="projects.md",
            section="ReviewIQ",
            content="ReviewIQ analyzed 22,637 reviews with 81.89% accuracy.",
            similarity=0.88,
        )
    ]

    llm_service = AsyncMock()
    llm_service.generate.return_value = (
        "ReviewIQ analyzed 22,637 customer reviews achieving 81.89% accuracy."
    )

    graph = build_rag_graph(
        retrieval_service=retrieval_service,
        llm_service=llm_service,
    )
    result = await graph.ainvoke(
        {
            "question": "What accuracy did ReviewIQ achieve?",
            "history_text": "",
            "retrieved_chunks": [],
            "grounded": False,
            "answer": "",
        }
    )

    assert result["grounded"] is True
    assert "81.89%" in result["answer"]
    llm_service.generate.assert_awaited_once()


async def test_rag_graph_refuses_when_no_relevant_chunks_found() -> None:
    """LangGraph routes to fallback_refusal and skips LLM call on missing info."""
    retrieval_service = AsyncMock()
    retrieval_service.retrieve.return_value = []

    llm_service = AsyncMock()

    graph = build_rag_graph(
        retrieval_service=retrieval_service,
        llm_service=llm_service,
    )
    result = await graph.ainvoke(
        {
            "question": "What was Vidyanshu's salary at Microsoft?",
            "history_text": "",
            "retrieved_chunks": [],
            "grounded": False,
            "answer": "",
        }
    )

    assert result["grounded"] is False
    assert result["answer"] == UNAVAILABLE_ANSWER
    llm_service.generate.assert_not_awaited()


def test_system_prompt_enforces_plain_text_guardrails() -> None:
    """Recruiter system prompt explicitly enforces plain-text output without Markdown."""
    assert "PLAIN TEXT ONLY" in RECRUITER_SYSTEM_PROMPT
    assert "NEVER use asterisks" in RECRUITER_SYSTEM_PROMPT
