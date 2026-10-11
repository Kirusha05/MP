from datetime import datetime, timezone
from fastapi import HTTPException
from pymongo.asynchronous.database import AsyncDatabase
from models import Place, CreatePlaceRequest, PlaceFilters, UpdatePlaceRequest, User, UserRole
from repositories import PlacesRepository, ProjectsRepository, ToursRepository


class PlacesUseCase:
    def __init__(self, db: AsyncDatabase):
        self._places_repository = PlacesRepository(db)
        self._projects_repository = ProjectsRepository(db)
        self._tours_repository = ToursRepository(db)

    def _ensure_admin(self, user: User) -> None:
        if user.role != UserRole.ADMIN:
            raise HTTPException(status_code=403, detail="Admin access required.")

    async def create_place(self, payload: CreatePlaceRequest, user: User) -> Place:
        self._ensure_admin(user)

        now = datetime.now(timezone.utc)
        document = payload.model_dump()
        document["created_at"] = now
        document["updated_at"] = now
        return await self._places_repository.create(document)

    async def list_places(self, filters: PlaceFilters | None = None) -> list[Place]:
        return await self._places_repository.list(filters or PlaceFilters())

    async def get_place(self, place_id: str) -> Place:
        place = await self._places_repository.get_by_id(place_id)
        if place is None:
            raise HTTPException(status_code=404, detail="Place not found.")
        return place

    async def update_place(self, place_id: str, updates: UpdatePlaceRequest, user: User) -> Place:
        self._ensure_admin(user)

        payload = updates.model_dump(exclude_unset=True)
        if not payload:
            raise HTTPException(status_code=400, detail="No fields to update.")

        payload["updated_at"] = datetime.now(timezone.utc)
        place = await self._places_repository.update(place_id, payload)
        if place is None:
            raise HTTPException(status_code=404, detail="Place not found.")
        return place

    async def delete_place(self, place_id: str, user: User) -> None:
        self._ensure_admin(user)

        tours = await self._tours_repository.list_by_place_id(place_id)
        if tours:
            names = ", ".join(f"„{tour.name}”" for tour in tours)
            raise HTTPException(
                status_code=409,
                detail=f"This place is a stop in these tours and cannot be deleted: {names}.",
            )

        project = await self._projects_repository.get_by_place_id(place_id)
        if project and project.collected_amount > 0:
            raise HTTPException(
                status_code=409,
                detail="This place has a project with donations and cannot be deleted.",
            )

        deleted = await self._places_repository.delete(place_id)
        if deleted and project:
            await self._projects_repository.delete_by_place_id(place_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="Place not found.")
