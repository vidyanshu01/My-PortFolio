"""Shared pytest fixtures for FastAPI endpoint testing."""

from collections.abc import AsyncGenerator
from unittest.mock import AsyncMock

import pytest
from httpx import ASGITransport, AsyncClient

from app.core.security import limiter
from app.database.connection import get_db_session
from app.main import create_app


@pytest.fixture(autouse=True)
def reset_rate_limiter() -> None:
    """Clear in-memory slowapi counters between tests."""
    limiter.reset()


@pytest.fixture
def mock_db() -> AsyncMock:
    """Provide an AsyncMock database session."""
    return AsyncMock()


@pytest.fixture
async def client(mock_db: AsyncMock) -> AsyncGenerator[AsyncClient, None]:
    """Yield an AsyncClient wired to a FastAPI app with mocked DB dependency."""
    app = create_app()

    async def _override_db():
        yield mock_db

    app.dependency_overrides[get_db_session] = _override_db
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as async_client:
        yield async_client
