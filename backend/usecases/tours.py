import logging
from datetime import datetime, timezone
from fastapi import HTTPException
from pymongo.asynchronous.database import AsyncDatabase
from models import Tour, TourRoute, CreateTourRequest, UpdateTourRequest, User, UserRole
from repositories import PlacesRepository, ToursRepository
from services import RoutingClient, RoutingError

logger = logging.getLogger(__name__)


class ToursUseCase:
    def __init__(self, db: AsyncDatabase, routing_client: RoutingClient):
        self._tours_repository = ToursRepository(db)
        self._places_repository = PlacesRepository(db)
        self._routing_client = routing_client

    def _ensure_admin(self, user: User) -> None:
        if user.role != UserRole.ADMIN:
            raise HTTPException(status_code=403, detail="Admin access required.")

    async def _resolve_points(self, place_ids: list[str]) -> list[tuple[float, float]]:
        """(lon, lat) of every stop, in the requested order (repeats included)."""
        coordinates = await self._places_repository.get_coordinates(place_ids)
        missing = [place_id for place_id in place_ids if place_id not in coordinates]
        if missing:
            raise HTTPException(status_code=422, detail=f"Unknown place ids: {', '.join(missing)}")
        return [coordinates[place_id] for place_id in place_ids]

    async def _compute_route(self, place_ids: list[str]) -> TourRoute:
        points = await self._resolve_points(place_ids)
        try:
            return await self._routing_client.compute_route(points)
        except RoutingError as e:
            logger.error("Routing failed for places %s: %s", place_ids, e)
            raise HTTPException(status_code=502, detail="Could not compute the route.")

    async def create_tour(self, payload: CreateTourRequest, user: User) -> Tour:
        self._ensure_admin(user)

        route = await self._compute_route(payload.place_ids)

        now = datetime.now(timezone.utc)
        document = payload.model_dump()
        document["route"] = route.model_dump()
        document["created_at"] = now
        document["updated_at"] = now
        return await self._tours_repository.create(document)

    async def list_tours(self) -> list[Tour]:
        return await self._tours_repository.list()

    async def get_tour(self, tour_id: str) -> Tour:
        tour = await self._tours_repository.get_by_id(tour_id)
        if tour is None:
            raise HTTPException(status_code=404, detail="Tour not found.")
        return tour

    async def update_tour(self, tour_id: str, updates: UpdateTourRequest, user: User) -> Tour:
        self._ensure_admin(user)

        payload = updates.model_dump(exclude_unset=True)
        if not payload:
            raise HTTPException(status_code=400, detail="No fields to update.")
        if "name" in payload and payload["name"] is None:
            raise HTTPException(status_code=422, detail="Name cannot be empty.")
        if "place_ids" in payload and payload["place_ids"] is None:
            raise HTTPException(status_code=422, detail="A tour needs at least 2 stops.")

        existing = await self.get_tour(tour_id)

        # Only call the routing API when the stops (or their order) changed.
        if "place_ids" in payload and payload["place_ids"] != existing.place_ids:
            payload["route"] = (await self._compute_route(payload["place_ids"])).model_dump()

        payload["updated_at"] = datetime.now(timezone.utc)
        tour = await self._tours_repository.update(tour_id, payload)
        if tour is None:
            raise HTTPException(status_code=404, detail="Tour not found.")
        return tour

    async def delete_tour(self, tour_id: str, user: User) -> None:
        self._ensure_admin(user)

        deleted = await self._tours_repository.delete(tour_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="Tour not found.")

    async def recompute_tours_for_place(self, place_id: str) -> None:
        """Refreshes the routes of the tours that stop at a place whose coordinates changed.
        A routing failure keeps the old route, so the place edit itself never fails."""
        for tour in await self._tours_repository.list_by_place_id(place_id):
            try:
                points = await self._resolve_points(tour.place_ids)
                route = await self._routing_client.compute_route(points)
            except (RoutingError, HTTPException) as e:
                logger.error("Could not recompute the route of tour %s: %s", tour.id, e)
                continue
            await self._tours_repository.update(tour.id, {"route": route.model_dump()})
