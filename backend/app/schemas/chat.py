"""Pydantic schemas for the AI Recruiter Assistant chat API."""

from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class SourceCitation(BaseModel):
    """Knowledge base chunk citation attached to an assistant answer."""

    source: str
    section: str = ""
    similarity: float


class ChatRequest(BaseModel):
    """Incoming recruiter chat message."""

    session_id: UUID | None = None
    message: str = Field(..., min_length=1, max_length=1000)
    stream: bool = False


class ChatMessageOut(BaseModel):
    """Stored message in a chat session."""

    model_config = ConfigDict(from_attributes=True)

    id: UUID
    role: Literal["user", "assistant"]
    content: str
    sources: list[SourceCitation] | None = None
    created_at: datetime


class ChatResponse(BaseModel):
    """Non-streaming chat response payload."""

    session_id: UUID
    answer: str
    grounded: bool
    sources: list[SourceCitation] = Field(default_factory=list)


class ChatSessionHistoryResponse(BaseModel):
    """Conversation history returned for a session ID."""

    session_id: UUID
    created_at: datetime
    messages: list[ChatMessageOut]
