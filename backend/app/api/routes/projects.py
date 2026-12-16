"""Portfolio project endpoints."""

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.connection import get_db_session
from app.database.repositories import ProjectRepository
from app.schemas.project import ProjectOut

router = APIRouter(prefix="/projects", tags=["Projects"])


@router.get(
    "",
    response_model=list[ProjectOut],
    summary="List all portfolio projects",
)
async def list_projects(
    db: AsyncSession = Depends(get_db_session),
) -> list[ProjectOut]:
    """Return ordered list of portfolio projects."""
    repo = ProjectRepository(db)
    projects = await repo.list_all()
    return [ProjectOut.model_validate(item) for item in projects]


@router.get(
    "/{project_id}",
    response_model=ProjectOut,
    summary="Get project details by UUID or slug",
)
async def get_project(
    project_id: str,
    db: AsyncSession = Depends(get_db_session),
) -> ProjectOut:
    """Return a single project by UUID or slug."""
    repo = ProjectRepository(db)
    project = await repo.get_by_id_or_slug(project_id)
    if project is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Project '{project_id}' was not found.",
        )
    return ProjectOut.model_validate(project)
