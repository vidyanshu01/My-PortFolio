"""FastAPI application factory, middleware, error handlers, and router setup."""

import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware

from app.api.routes import chat, contact, health, projects
from app.core.config import get_settings
from app.core.security import limiter
from app.database.connection import AsyncSessionLocal, engine
from app.database.seed import seed_projects

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger(__name__)

settings = get_settings()


@asynccontextmanager
async def lifespan(_: FastAPI):
    """Initialize startup tasks and dispose DB pool cleanly on shutdown."""
    try:
        async with AsyncSessionLocal() as session:
            inserted = await seed_projects(session)
            if inserted:
                logger.info("Seeded %d portfolio project(s).", inserted)
    except Exception as exc:
        logger.warning("Startup DB seed skipped (DB not ready or unreachable): %s", exc)

    yield

    await engine.dispose()
    logger.info("Database engine disposed cleanly.")


def create_app() -> FastAPI:
    """Create and configure the FastAPI application instance."""
    application = FastAPI(
        title=settings.APP_NAME,
        version="1.0.0",
        docs_url="/docs",
        redoc_url="/redoc",
        lifespan=lifespan,
    )

    application.state.limiter = limiter
    application.add_middleware(SlowAPIMiddleware)
    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_credentials=True,
        allow_methods=["GET", "POST", "OPTIONS"],
        allow_headers=["Content-Type", "Authorization"],
    )

    @application.exception_handler(RateLimitExceeded)
    async def rate_limit_handler(
        request: Request, exc: RateLimitExceeded
    ) -> JSONResponse:
        return JSONResponse(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            content={"detail": "Rate limit exceeded. Please wait a moment and try again."},
        )

    @application.exception_handler(Exception)
    async def unhandled_exception_handler(
        request: Request, exc: Exception
    ) -> JSONResponse:
        logger.exception("Unhandled error on %s %s", request.method, request.url.path)
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"detail": "An internal server error occurred."},
        )

    api_prefix = settings.API_V1_PREFIX
    application.include_router(health.router, prefix=api_prefix)
    application.include_router(projects.router, prefix=api_prefix)
    application.include_router(contact.router, prefix=api_prefix)
    application.include_router(chat.router, prefix=api_prefix)

    return application


app = create_app()
