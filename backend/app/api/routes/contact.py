"""Contact form submission endpoint with validation, sanitization, and rate limiting."""

import logging

from fastapi import APIRouter, Depends, HTTPException, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.config import get_settings
from app.core.security import is_honeypot_triggered, limiter, sanitize_text
from app.database.connection import get_db_session
from app.database.repositories import ContactRepository
from app.schemas.contact import ContactRequest, ContactResponse
from app.services.email_service import EmailService

logger = logging.getLogger(__name__)
settings = get_settings()

router = APIRouter(prefix="/contact", tags=["Contact"])


@router.post(
    "",
    response_model=ContactResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit a contact inquiry",
)
@limiter.limit(settings.RATE_LIMIT_CONTACT)
async def submit_contact(
    request: Request,
    payload: ContactRequest,
    db: AsyncSession = Depends(get_db_session),
) -> ContactResponse:
    """Validate, sanitize, and persist a recruiter or visitor contact message."""
    if is_honeypot_triggered(payload.website):
        logger.warning("Blocked contact submission due to triggered honeypot field.")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid contact submission.",
        )

    clean_name = sanitize_text(payload.sender_name)
    clean_email = str(payload.sender_email).strip().lower()
    clean_subject = sanitize_text(payload.subject)
    clean_message = sanitize_text(payload.message, preserve_newlines=True)

    repo = ContactRepository(db)
    record = await repo.create(
        sender_name=clean_name,
        sender_email=clean_email,
        subject=clean_subject,
        message=clean_message,
    )

    email_sent = await EmailService().send_contact_notification(
        sender_name=clean_name,
        sender_email=clean_email,
        subject=clean_subject,
        message=clean_message,
    )
    logger.info("Stored contact message id=%s email_sent=%s", record.id, email_sent)
    return ContactResponse(
        id=record.id,
        created_at=record.created_at,
        message=(
            "Message saved and email notification sent."
            if email_sent
            else "Message saved to database. (Configure SMTP in backend/.env to also forward to your inbox.)"
        ),
    )
