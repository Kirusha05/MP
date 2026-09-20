from fastapi import APIRouter, Query
from config import DbSession
from models import Place, CreatePlaceRequest, PlaceFilters, UpdatePlaceRequest
from routes.deps.auth import CurrentUser
from usecases import PlacesUseCase


router = APIRouter()

@router.post("", status_code=201)
async def create_place(
    request_body: CreatePlaceRequest,
    db: DbSession,
    user: CurrentUser,
) -> Place:
    places_use_case = PlacesUseCase(db)
    return await places_use_case.create_place(request_body, user)


@router.get("")
async def list_places(
    db: DbSession,
    filters: PlaceFilters = Query(),
) -> list[Place]:
    places_use_case = PlacesUseCase(db)
    return await places_use_case.list_places(filters)


@router.get("/{place_id}")
async def get_place(
    place_id: str,
    db: DbSession,
) -> Place:
    places_use_case = PlacesUseCase(db)
    return await places_use_case.get_place(place_id)


@router.patch("/{place_id}")
async def update_place(
    place_id: str,
    request_body: UpdatePlaceRequest,
    db: DbSession,
    user: CurrentUser,
) -> Place:
    places_use_case = PlacesUseCase(db)
    return await places_use_case.update_place(place_id, request_body, user)


@router.delete("/{place_id}", status_code=204)
async def delete_place(
    place_id: str,
    db: DbSession,
    user: CurrentUser,
) -> None:
    places_use_case = PlacesUseCase(db)
    await places_use_case.delete_place(place_id, user)
