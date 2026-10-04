from fastapi import APIRouter, Query
from config import DbSession
from models import (
    CreateDonationRequest,
    CreateProjectRequest,
    Donation,
    PayDonationRequest,
    Project,
    ProjectDetail,
    ProjectStatus,
    PublicDonation,
    UpdateProjectRequest,
)
from routes.deps.auth import CurrentUser
from usecases import ProjectsUseCase

router = APIRouter()


@router.post("", status_code=201)
async def create_project(
    request_body: CreateProjectRequest, db: DbSession, user: CurrentUser
) -> Project:
    return await ProjectsUseCase(db).create_project(request_body, user)


@router.get("")
async def list_projects(db: DbSession, status: ProjectStatus | None = None) -> list[Project]:
    return await ProjectsUseCase(db).list_projects(status)


@router.get("/{project_id}")
async def get_project(project_id: str, db: DbSession) -> ProjectDetail:
    return await ProjectsUseCase(db).get_project(project_id)


@router.patch("/{project_id}")
async def update_project(
    project_id: str, request_body: UpdateProjectRequest, db: DbSession, user: CurrentUser
) -> Project:
    return await ProjectsUseCase(db).update_project(project_id, request_body, user)


@router.delete("/{project_id}", status_code=204)
async def delete_project(project_id: str, db: DbSession, user: CurrentUser) -> None:
    await ProjectsUseCase(db).delete_project(project_id, user)


@router.post("/{project_id}/donations", status_code=201)
async def create_donation(
    project_id: str, request_body: CreateDonationRequest, db: DbSession, user: CurrentUser
) -> Donation:
    return await ProjectsUseCase(db).create_donation(project_id, request_body, user)


@router.get("/{project_id}/donations")
async def list_donations(
    project_id: str, db: DbSession, limit: int = Query(default=20, ge=1, le=100)
) -> list[PublicDonation]:
    return await ProjectsUseCase(db).list_donations(project_id, limit)


@router.post("/{project_id}/donations/{donation_id}/pay")
async def pay_donation(
    project_id: str,
    donation_id: str,
    request_body: PayDonationRequest,
    db: DbSession,
    user: CurrentUser,
) -> Donation:
    return await ProjectsUseCase(db).pay_donation(project_id, donation_id, request_body, user)
