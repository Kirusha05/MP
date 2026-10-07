from datetime import datetime, timezone
from fastapi import HTTPException
from pydantic import ValidationError
from pymongo.asynchronous.database import AsyncDatabase
from models import (
    CreateDonationRequest,
    CreateProjectRequest,
    Donation,
    DonationStatus,
    GENERAL_CATEGORY_KEY,
    MyDonation,
    PayDonationRequest,
    ProjectBase,
    ProjectDetail,
    ProjectStatus,
    Project,
    PublicDonation,
    UpdateProjectRequest,
    User,
    UserRole,
)
from repositories import DonationsRepository, PlacesRepository, ProjectsRepository


def _as_utc(value: datetime) -> datetime:
    return value if value.tzinfo else value.replace(tzinfo=timezone.utc)


class ProjectsUseCase:
    def __init__(self, db: AsyncDatabase):
        self._projects_repository = ProjectsRepository(db)
        self._places_repository = PlacesRepository(db)
        self._donations_repository = DonationsRepository(db)

    def _ensure_admin(self, user: User) -> None:
        if user.role != UserRole.ADMIN:
            raise HTTPException(status_code=403, detail="Admin access required.")

    async def _get_project_or_404(self, project_id: str) -> Project:
        project = await self._projects_repository.get_by_id(project_id)
        if project is None:
            raise HTTPException(status_code=404, detail="Project not found.")
        return project

    # --- projects ---

    async def create_project(self, payload: CreateProjectRequest, user: User) -> Project:
        self._ensure_admin(user)

        if await self._places_repository.get_by_id(payload.place_id) is None:
            raise HTTPException(status_code=404, detail="Place not found.")
        if await self._projects_repository.get_by_place_id(payload.place_id):
            raise HTTPException(status_code=409, detail="This place already has a project.")

        now = datetime.now(timezone.utc)
        document = payload.model_dump(mode="python")
        document["collected_amount"] = 0
        document["donors_count"] = 0
        document["created_at"] = now
        document["updated_at"] = now
        return await self._projects_repository.create(document)

    async def list_projects(self, status: ProjectStatus | None = None) -> list[Project]:
        return await self._projects_repository.list(status)

    async def get_project(self, project_id: str) -> ProjectDetail:
        project = await self._get_project_or_404(project_id)
        place = await self._places_repository.get_by_id(project.place_id)
        if place is None:
            raise HTTPException(status_code=404, detail="Place not found.")
        return ProjectDetail(**project.model_dump(), place=place)

    async def update_project(
        self, project_id: str, updates: UpdateProjectRequest, user: User
    ) -> Project:
        self._ensure_admin(user)
        project = await self._get_project_or_404(project_id)

        payload = updates.model_dump(exclude_unset=True)
        if not payload:
            raise HTTPException(status_code=400, detail="No fields to update.")

        # Re-validate the merged document, since the update model carries no constraints
        base_fields = ProjectBase.model_fields.keys()
        merged = {**{k: v for k, v in project.model_dump().items() if k in base_fields}, **payload}
        try:
            validated = ProjectBase.model_validate(merged)
        except ValidationError as error:
            raise HTTPException(status_code=422, detail=error.errors()[0]["msg"])

        if validated.works_planned_start and validated.works_planned_end:
            payload["estimated_duration_months"] = validated.estimated_duration_months

        payload["updated_at"] = datetime.now(timezone.utc)
        updated = await self._projects_repository.update(project_id, payload)
        if updated is None:
            raise HTTPException(status_code=404, detail="Project not found.")
        return updated

    async def delete_project(self, project_id: str, user: User) -> None:
        self._ensure_admin(user)
        project = await self._get_project_or_404(project_id)
        if project.collected_amount > 0:
            raise HTTPException(
                status_code=409,
                detail="A project that has received donations cannot be deleted.",
            )
        await self._projects_repository.delete(project_id)

    async def delete_project_for_place(self, place_id: str) -> None:
        await self._projects_repository.delete_by_place_id(place_id)

    # --- donations ---

    async def create_donation(
        self, project_id: str, payload: CreateDonationRequest, user: User
    ) -> Donation:
        project = await self._get_project_or_404(project_id)

        if project.status != ProjectStatus.FUNDRAISING:
            raise HTTPException(status_code=409, detail="This project is not accepting donations.")
        if _as_utc(project.fundraising_deadline) <= datetime.now(timezone.utc):
            raise HTTPException(status_code=409, detail="The fundraising deadline has passed.")

        valid_keys = {GENERAL_CATEGORY_KEY, *(c.key for c in project.budget_categories)}
        if payload.category_key not in valid_keys:
            raise HTTPException(status_code=422, detail="Unknown budget category.")

        document = {
            "project_id": project_id,
            "donor_user_id": user.id,
            "display_name": user.name,
            "anonymous": payload.anonymous,
            "message": payload.message.strip(),
            "amount": payload.amount,
            "category_key": payload.category_key,
            "status": DonationStatus.PENDING.value,
            "created_at": datetime.now(timezone.utc),
            "paid_at": None,
        }
        return await self._donations_repository.create(document)

    async def pay_donation(
        self, project_id: str, donation_id: str, payload: PayDonationRequest, user: User
    ) -> Donation:
        """Stands in for the payment provider's callback. Idempotent: a donation is
        resolved once and counted once."""
        donation = await self._donations_repository.get_by_id(donation_id)
        if donation is None or donation.project_id != project_id:
            raise HTTPException(status_code=404, detail="Donation not found.")
        if donation.donor_user_id != user.id:
            raise HTTPException(status_code=403, detail="This is not your donation.")

        if payload.outcome == "failure":
            resolved = await self._donations_repository.resolve_pending(
                donation_id, DonationStatus.FAILED
            )
            return resolved or donation

        already_donor = await self._donations_repository.has_succeeded_from(project_id, user.id)
        resolved = await self._donations_repository.resolve_pending(
            donation_id, DonationStatus.SUCCEEDED
        )
        if resolved is None:  # already processed
            return donation

        await self._projects_repository.apply_donation(
            project_id, resolved.amount, resolved.category_key, new_donor=not already_donor
        )
        return resolved

    async def list_donations(self, project_id: str, limit: int = 20) -> list[PublicDonation]:
        await self._get_project_or_404(project_id)
        donations = await self._donations_repository.list_succeeded(project_id, limit)
        return [
            PublicDonation(
                id=d.id,
                display_name="Anonim" if d.anonymous else d.display_name,
                message=d.message,
                amount=d.amount,
                category_key=d.category_key,
                created_at=d.paid_at or d.created_at,
            )
            for d in donations
        ]

    async def list_my_donations(self, user: User) -> list[MyDonation]:
        donations = await self._donations_repository.list_succeeded_by_donor(user.id)
        labels = await self._projects_repository.get_labels(
            list({d.project_id for d in donations})
        )
        place_names = await self._places_repository.get_names(
            [label["place_id"] for label in labels.values()]
        )

        result = []
        for donation in donations:
            label = labels.get(donation.project_id)
            if label is None:  # project was deleted
                continue
            result.append(
                MyDonation(
                    id=donation.id,
                    project_id=donation.project_id,
                    project_title=label["title"],
                    place_name=place_names.get(str(label["place_id"]), ""),
                    amount=donation.amount,
                    category_key=donation.category_key,
                    category_name=label["categories"].get(donation.category_key),
                    anonymous=donation.anonymous,
                    message=donation.message,
                    paid_at=donation.paid_at,
                )
            )
        return result
