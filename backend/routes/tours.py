from fastapi import APIRouter
from config import DbSession
from models import Tour, CreateTourRequest, UpdateTourRequest
from routes.deps.auth import CurrentUser
from services import Routing
from usecases import ToursUseCase


router = APIRouter()

@router.post("", status_code=201)
async def create_tour(
    request_body: CreateTourRequest,
    db: DbSession,
    user: CurrentUser,
    routing: Routing,
) -> Tour:
    tours_use_case = ToursUseCase(db, routing)
    return await tours_use_case.create_tour(request_body, user)


@router.get("")
async def list_tours(
    db: DbSession,
    routing: Routing,
) -> list[Tour]:
    tours_use_case = ToursUseCase(db, routing)
    return await tours_use_case.list_tours()


@router.get("/{tour_id}")
async def get_tour(
    tour_id: str,
    db: DbSession,
    routing: Routing,
) -> Tour:
    tours_use_case = ToursUseCase(db, routing)
    return await tours_use_case.get_tour(tour_id)


@router.patch("/{tour_id}")
async def update_tour(
    tour_id: str,
    request_body: UpdateTourRequest,
    db: DbSession,
    user: CurrentUser,
    routing: Routing,
) -> Tour:
    tours_use_case = ToursUseCase(db, routing)
    return await tours_use_case.update_tour(tour_id, request_body, user)


@router.delete("/{tour_id}", status_code=204)
async def delete_tour(
    tour_id: str,
    db: DbSession,
    user: CurrentUser,
    routing: Routing,
) -> None:
    tours_use_case = ToursUseCase(db, routing)
    await tours_use_case.delete_tour(tour_id, user)
