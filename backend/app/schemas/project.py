"""Pydantic schemas for portfolio projects."""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict


class ArchitectureNodeSchema(BaseModel):
    """Single stage inside a project's architecture diagram."""

    id: str
    label: str
    sublabel: str | None = None


class ScreenshotSchema(BaseModel):
    """Project screenshot metadata."""

    title: str
    caption: str
    image_path: str | None = None


class ProjectOut(BaseModel):
    """Full project response schema."""

    model_config = ConfigDict(from_attributes=True)

    id: UUID
    slug: str
    title: str
    short_tag: str
    category: str
    status: str
    summary: str
    problem_statement: str
    solution: str
    architecture_summary: str
    architecture_nodes: list[ArchitectureNodeSchema]
    technologies: list[str]
    features: list[str]
    contributions: list[str]
    github_url: str | None = None
    live_url: str | None = None
    api_url: str | None = None
    screenshots: list[ScreenshotSchema]
    display_order: int
    created_at: datetime
    updated_at: datetime
