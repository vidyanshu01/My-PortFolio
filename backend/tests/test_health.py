"""Tests for GET /api/v1/health."""

from unittest.mock import AsyncMock, MagicMock

from httpx import AsyncClient


async def test_health_ok(client: AsyncClient, mock_db: AsyncMock) -> None:
    """Health endpoint returns 200 and pgvector=True when DB and extension are active."""
    ok_ping = MagicMock()
    ok_ext = MagicMock()
    ok_ext.scalar_one_or_none.return_value = "vector"
    mock_db.execute.side_effect = [ok_ping, ok_ext]

    response = await client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "database": "connected",
        "pgvector": True,
    }


async def test_health_degraded_when_db_fails(
    client: AsyncClient, mock_db: AsyncMock
) -> None:
    """Health endpoint returns 503 when PostgreSQL is unreachable."""
    mock_db.execute.side_effect = RuntimeError("connection refused")

    response = await client.get("/api/v1/health")

    assert response.status_code == 503
    assert response.json() == {
        "status": "degraded",
        "database": "unavailable",
        "pgvector": False,
    }
