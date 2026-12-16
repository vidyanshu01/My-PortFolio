"""Async SQLAlchemy database engine, session factory, and FastAPI dependency."""

from collections.abc import AsyncGenerator
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase

from app.core.config import get_settings


class Base(DeclarativeBase):
    """Base class for all SQLAlchemy ORM models."""


def prepare_asyncpg_connection(database_url: str) -> tuple[str, dict]:
    """Strip psycopg-only query params (sslmode, channel_binding) and map to asyncpg args."""
    parts = urlsplit(database_url)
    query_pairs = parse_qsl(parts.query, keep_blank_values=True)

    connect_args: dict = {}
    filtered_pairs: list[tuple[str, str]] = []

    for key, value in query_pairs:
        lower_key = key.lower()
        if lower_key == "sslmode":
            if value.lower() in {"require", "verify-ca", "verify-full", "prefer"}:
                connect_args["ssl"] = "require"
        elif lower_key == "channel_binding":
            continue
        else:
            filtered_pairs.append((key, value))

    if parts.port == 6543:
        # Supabase / PgBouncer transaction pooling compatibility
        connect_args["statement_cache_size"] = 0

    clean_query = urlencode(filtered_pairs)
    clean_url = urlunsplit(
        (parts.scheme, parts.netloc, parts.path, clean_query, parts.fragment)
    )
    return clean_url, connect_args


settings = get_settings()
_async_url, _async_connect_args = prepare_asyncpg_connection(settings.DATABASE_URL)

engine: AsyncEngine = create_async_engine(
    _async_url,
    echo=settings.DEBUG and settings.ENVIRONMENT == "development",
    pool_size=settings.DB_POOL_SIZE,
    max_overflow=settings.DB_MAX_OVERFLOW,
    pool_pre_ping=True,
    connect_args=_async_connect_args,
)

AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    """Yield an async database session and close it after the request."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
