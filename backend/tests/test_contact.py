"""Tests for POST /api/v1/contact."""

from datetime import datetime, timezone
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch
from uuid import uuid4

from httpx import AsyncClient


async def test_submit_contact_success(client: AsyncClient) -> None:
    """Valid contact submission returns 201 and sanitizes HTML."""
    created_id = uuid4()
    created_at = datetime.now(timezone.utc)
    fake_record = SimpleNamespace(id=created_id, created_at=created_at)

    with patch(
        "app.api.routes.contact.ContactRepository.create",
        new=AsyncMock(return_value=fake_record),
    ) as create_mock:
        response = await client.post(
            "/api/v1/contact",
            json={
                "sender_name": "Jane <script>alert(1)</script> Recruiter",
                "sender_email": "Jane@Company.com",
                "subject": "AI Engineer Internship",
                "message": "We would love to discuss an AI engineering internship opportunity.",
                "website": "",
            },
        )

    assert response.status_code == 201
    body = response.json()
    assert body["id"] == str(created_id)
    assert body["status"] == "received"

    call_kwargs = create_mock.call_args.kwargs
    assert "<script>" not in call_kwargs["sender_name"]
    assert "&lt;script&gt;" in call_kwargs["sender_name"]
    assert call_kwargs["sender_email"] == "jane@company.com"


async def test_submit_contact_honeypot_blocked(client: AsyncClient) -> None:
    """Populating hidden honeypot field rejects submission with 400."""
    response = await client.post(
        "/api/v1/contact",
        json={
            "sender_name": "Bot User",
            "sender_email": "bot@spam.example",
            "subject": "Spam Subject",
            "message": "Automated spam message trying to submit the form.",
            "website": "https://spam.example",
        },
    )

    assert response.status_code == 400


async def test_submit_contact_validation_error(client: AsyncClient) -> None:
    """Invalid email or too-short message fails Pydantic validation with 422."""
    response = await client.post(
        "/api/v1/contact",
        json={
            "sender_name": "A",
            "sender_email": "not-an-email",
            "subject": "Hi",
            "message": "short",
        },
    )

    assert response.status_code == 422


async def test_email_service_skips_when_smtp_unconfigured() -> None:
    """EmailService returns False gracefully when SMTP credentials are empty."""
    from app.core.config import Settings
    from app.services.email_service import EmailService

    service = EmailService(Settings(SMTP_HOST="", SMTP_USERNAME="", SMTP_PASSWORD=""))
    sent = await service.send_contact_notification(
        sender_name="Test",
        sender_email="test@example.com",
        subject="Test Subject",
        message="Testing unconfigured SMTP fallback.",
    )
    assert sent is False
