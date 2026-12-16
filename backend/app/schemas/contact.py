"""Pydantic schemas for contact form submissions."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class ContactRequest(BaseModel):
    """Validated contact inquiry payload."""

    sender_name: str = Field(..., min_length=2, max_length=100)
    sender_email: EmailStr
    subject: str = Field(..., min_length=3, max_length=180)
    message: str = Field(..., min_length=10, max_length=2000)
    website: str | None = Field(default=None, max_length=200)


class ContactResponse(BaseModel):
    """Confirmation returned after storing a contact message."""

    model_config = ConfigDict(from_attributes=True)

    id: UUID
    status: str = "received"
    message: str = "Thank you for reaching out. Your message has been saved."
    created_at: datetime
