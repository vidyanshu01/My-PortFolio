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


class DiagramNodeOut(BaseModel):
    """Single node inside a chat architecture diagram."""

    id: str
    label: str = Field(..., min_length=1, max_length=60)
    sublabel: str = Field(default="", max_length=80)


class ArchitectureDiagramOut(BaseModel):
    """Structured architecture diagram returned with technical explanations."""

    title: str = Field(..., min_length=1, max_length=120)
    summary: str = Field(default="", max_length=300)
    designed_by_ai: bool = False
    nodes: list[DiagramNodeOut] = Field(..., min_length=2, max_length=7)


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
    diagram: ArchitectureDiagramOut | None = None
    created_at: datetime


class ChatResponse(BaseModel):
    """Non-streaming chat response payload."""

    session_id: UUID
    answer: str
    grounded: bool
    sources: list[SourceCitation] = Field(default_factory=list)
    diagram: ArchitectureDiagramOut | None = None


class ChatSessionHistoryResponse(BaseModel):
    """Conversation history returned for a session ID."""

    session_id: UUID
    created_at: datetime
    messages: list[ChatMessageOut]
