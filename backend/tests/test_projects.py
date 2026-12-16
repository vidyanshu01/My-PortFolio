"""Tests for /api/v1/projects endpoints."""

from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch
from uuid import uuid4

from httpx import AsyncClient


def _fake_project(slug: str = "agentx") -> SimpleNamespace:
    now = datetime.now(timezone.utc)
    return SimpleNamespace(
        id=uuid4(),
        slug=slug,
        title="AgentX",
        short_tag="Agentic RAG Framework",
        category="Agentic AI / RAG / LLM Applications",
        status="In Development",
        summary="Enterprise-oriented Agentic AI framework.",
        problem_statement="Hallucinations on private documents.",
        solution="FastAPI + LangGraph + pgvector.",
        architecture_summary="Modular RAG architecture.",
        architecture_nodes=[{"id": "api", "label": "FastAPI", "sublabel": "REST"}],
        technologies=["Python", "FastAPI", "pgvector", "LangGraph"],
        features=["Vector search", "RAG Q&A"],
        contributions=["Designed modular backend"],
        github_url=None,
        live_url=None,
        api_url=None,
        screenshots=[{"title": "Flow", "caption": "Diagram", "image_path": None}],
        display_order=1,
        created_at=now,
        updated_at=now,
    )


async def test_list_projects(client: AsyncClient, mock_db: AsyncMock) -> None:
    """GET /api/v1/projects returns serialized list of projects."""
    fake = _fake_project()
    with patch(
        "app.api.routes.projects.ProjectRepository.list_all",
        new=AsyncMock(return_value=[fake]),
    ):
        response = await client.get("/api/v1/projects")

    assert response.status_code == 200
    data = response.json()
    assert len(data) == 1
    assert data[0]["slug"] == "agentx"
    assert data[0]["technologies"] == ["Python", "FastAPI", "pgvector", "LangGraph"]


async def test_get_project_by_slug_found(client: AsyncClient) -> None:
    """GET /api/v1/projects/agentx returns 200 with project details."""
    fake = _fake_project("agentx")
    with patch(
        "app.api.routes.projects.ProjectRepository.get_by_id_or_slug",
        new=AsyncMock(return_value=fake),
    ):
        response = await client.get("/api/v1/projects/agentx")

    assert response.status_code == 200
    assert response.json()["title"] == "AgentX"


async def test_get_project_not_found(client: AsyncClient) -> None:
    """GET /api/v1/projects/missing returns 404."""
    with patch(
        "app.api.routes.projects.ProjectRepository.get_by_id_or_slug",
        new=AsyncMock(return_value=None),
    ):
        response = await client.get("/api/v1/projects/non-existent")

    assert response.status_code == 404
