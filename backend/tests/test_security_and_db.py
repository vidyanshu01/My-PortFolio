"""Tests for core configuration, input sanitization, rate limiting, and DB seeding."""

from unittest.mock import AsyncMock, MagicMock, patch
from uuid import uuid4

from httpx import AsyncClient

from app.core.config import Settings
from app.core.security import is_honeypot_triggered, sanitize_text
from app.database.connection import prepare_asyncpg_connection
from app.database.repositories import ProjectRepository
from app.database.seed import SEED_PROJECTS, seed_projects


def test_settings_normalizes_postgres_urls() -> None:
    """Sync postgres:// or postgresql:// URLs are converted to asyncpg + psycopg."""
    s1 = Settings(DATABASE_URL="postgres://u:p@host:5432/db")
    s2 = Settings(DATABASE_URL="postgresql://u:p@host:5432/db")

    assert s1.DATABASE_URL == "postgresql+asyncpg://u:p@host:5432/db"
    assert s2.DATABASE_URL == "postgresql+asyncpg://u:p@host:5432/db"
    assert s2.sync_database_url == "postgresql+psycopg://u:p@host:5432/db"


def test_settings_parses_cors_origins() -> None:
    """Comma-separated CORS_ORIGINS yields clean stripped list without trailing slashes."""
    s = Settings(CORS_ORIGINS=" https://example.com/ , http://localhost:3000/ ")
    assert s.cors_origins_list == ["https://example.com", "http://localhost:3000"]


def test_prepare_asyncpg_connection_strips_neon_ssl_params() -> None:
    """Neon/Supabase sslmode & channel_binding params map to asyncpg connect_args."""
    url, args = prepare_asyncpg_connection(
        "postgresql+asyncpg://u:p@ep-test.neon.tech/neondb?sslmode=require&channel_binding=require"
    )
    assert url == "postgresql+asyncpg://u:p@ep-test.neon.tech/neondb"
    assert args == {"ssl": "require"}

    sb_url, sb_args = prepare_asyncpg_connection(
        "postgresql+asyncpg://u:p@pooler.supabase.com:6543/postgres"
    )
    assert sb_url == "postgresql+asyncpg://u:p@pooler.supabase.com:6543/postgres"
    assert sb_args == {"statement_cache_size": 0}


def test_sanitize_text_strips_control_chars_and_escapes_html() -> None:
    """Control chars are removed and HTML tags escaped without corrupting text."""
    dirty = "  Hello\x00   <script>alert('xss')</script>\nWorld  "
    cleaned_single = sanitize_text(dirty)
    cleaned_multi = sanitize_text(dirty, preserve_newlines=True)

    assert "\x00" not in cleaned_single
    assert "<script>" not in cleaned_single
    assert "&lt;script&gt;" in cleaned_single
    assert "\n" not in cleaned_single
    assert "\n" in cleaned_multi


def test_honeypot_detection() -> None:
    """Empty or whitespace honeypot values pass; non-empty strings trigger block."""
    assert is_honeypot_triggered(None) is False
    assert is_honeypot_triggered("") is False
    assert is_honeypot_triggered("   ") is False
    assert is_honeypot_triggered("https://spam.invalid") is True


async def test_seed_projects_inserts_all_five_when_missing() -> None:
    """seed_projects inserts 5 projects on empty DB and 0 on repeat run."""
    session = AsyncMock()
    session.add = MagicMock()

    empty_result = MagicMock()
    empty_result.scalar_one_or_none.return_value = None
    session.execute.return_value = empty_result

    inserted = await seed_projects(session)
    assert inserted == 5
    assert len(SEED_PROJECTS) == 5
    session.commit.assert_awaited_once()

    session.commit.reset_mock()
    existing_rows = [
        MagicMock(
            github_url=item["github_url"],
            live_url=item["live_url"],
            status=item["status"],
        )
        for item in SEED_PROJECTS
    ]
    results = []
    for row in existing_rows:
        res = MagicMock()
        res.scalar_one_or_none.return_value = row
        results.append(res)
    session.execute.side_effect = results

    inserted_again = await seed_projects(session)
    assert inserted_again == 0
    session.commit.assert_not_awaited()


async def test_project_repository_accepts_uuid_or_slug() -> None:
    """ProjectRepository resolves both UUID strings and text slugs."""
    session = AsyncMock()
    result_mock = MagicMock()
    result_mock.scalar_one_or_none.return_value = MagicMock(slug="agentx")
    session.execute.return_value = result_mock

    repo = ProjectRepository(session)
    by_slug = await repo.get_by_id_or_slug("agentx")
    by_uuid = await repo.get_by_id_or_slug(str(uuid4()))

    assert by_slug is not None
    assert by_uuid is not None
    assert session.execute.await_count == 2


async def test_contact_rate_limit_enforces_429(client: AsyncClient) -> None:
    """Exceeding RATE_LIMIT_CONTACT (5/minute) returns HTTP 429."""
    fake_record = MagicMock(id=uuid4())
    payload = {
        "sender_name": "Recruiter Name",
        "sender_email": "recruiter@example.com",
        "subject": "AI Engineer Opportunity",
        "message": "Checking rate limit behavior for contact endpoint.",
        "website": "",
    }

    with patch(
        "app.api.routes.contact.ContactRepository.create",
        new=AsyncMock(return_value=fake_record),
    ):
        statuses = []
        for _ in range(6):
            res = await client.post("/api/v1/contact", json=payload)
            statuses.append(res.status_code)

    assert statuses[:5] == [201, 201, 201, 201, 201]
    assert statuses[5] == 429
