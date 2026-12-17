"""Tests for architecture diagram resolution and AI diagram design."""

from unittest.mock import AsyncMock

from app.rag.diagram import (
    find_verified_project_diagram,
    resolve_architecture_diagram,
    should_include_diagram,
)
from app.rag.retriever import RetrievedChunk


def test_should_include_diagram_intent_detection() -> None:
    """Architecture, workflow, pipeline, and diagram prompts trigger diagram output."""
    assert should_include_diagram("Explain his CloudImage architecture.") is True
    assert should_include_diagram("Design a RAG pipeline diagram for AgentX.") is True
    assert should_include_diagram("How does ReviewIQ work?") is True
    assert should_include_diagram("What is his B.Tech CGPA?") is False


def test_find_verified_project_diagram_matches_cloudimage() -> None:
    """Known projects return their verified architecture nodes."""
    diagram = find_verified_project_diagram("Explain his CloudImage architecture.")
    assert diagram is not None
    assert diagram.title == "CloudImage System Architecture"
    assert diagram.designed_by_ai is False
    labels = [n.label for n in diagram.nodes]
    assert "FastAPI REST API" in labels
    assert "Backblaze B2" in labels


async def test_resolve_diagram_uses_ai_designer_when_no_predefined_match() -> None:
    """Custom architecture prompts fall back to LLM-designed structured diagrams."""
    llm_mock = AsyncMock()
    llm_mock.generate.return_value = """```json
    {
      "title": "Portfolio RAG Architecture",
      "summary": "Questions flow from Next.js to FastAPI, pgvector, and Gemini.",
      "nodes": [
        {"id": "ui", "label": "Next.js Drawer", "sublabel": "SSE Client"},
        {"id": "api", "label": "FastAPI + LangGraph", "sublabel": "RAG Orchestration"},
        {"id": "db", "label": "PostgreSQL + pgvector", "sublabel": "Vector Search"},
        {"id": "llm", "label": "Gemini LLM", "sublabel": "Grounded Answer"}
      ]
    }
    ```"""

    diagram = await resolve_architecture_diagram(
        question="Design a system architecture diagram for his portfolio chatbot.",
        answer="It uses Next.js, FastAPI, pgvector, LangGraph, and Gemini.",
        grounded=True,
        chunks=[
            RetrievedChunk(
                source="experience.md",
                section="Agentic AI",
                content="FastAPI, PostgreSQL + pgvector, LangGraph, Gemini.",
                similarity=0.85,
            )
        ],
        llm_service=llm_mock,
    )

    assert diagram is not None
    assert diagram.designed_by_ai is True
    assert diagram.title == "Portfolio RAG Architecture"
    assert len(diagram.nodes) == 4


async def test_resolve_diagram_returns_none_when_ungrounded() -> None:
    """Ungrounded questions never emit fabricated architecture diagrams."""
    llm_mock = AsyncMock()
    diagram = await resolve_architecture_diagram(
        question="Explain his NASA rocket architecture.",
        answer="Not available.",
        grounded=False,
        chunks=[],
        llm_service=llm_mock,
    )
    assert diagram is None
    llm_mock.generate.assert_not_awaited()
