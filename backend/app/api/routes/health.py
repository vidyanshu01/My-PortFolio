"""Health check endpoint verifying application and PostgreSQL + pgvector status."""

from fastapi import APIRouter, Depends, Response, status
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.connection import get_db_session

router = APIRouter(tags=["Health"])


@router.get("/health", summary="Check API, database, and pgvector health")
async def health_check(
    response: Response,
    db: AsyncSession = Depends(get_db_session),
) -> dict[str, object]:
    """Verify PostgreSQL connectivity and pgvector extension presence."""
    try:
        await db.execute(text("SELECT 1"))
        ext_result = await db.execute(
            text("SELECT extname FROM pg_extension WHERE extname = 'vector'")
        )
        pgvector_enabled = ext_result.scalar_one_or_none() == "vector"
        return {
            "status": "ok",
            "database": "connected",
            "pgvector": pgvector_enabled,
        }
    except Exception:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE
        return {
            "status": "degraded",
            "database": "unavailable",
            "pgvector": False,
        }
