from datetime import datetime, timezone
import pytest
from fastapi import HTTPException
from pydantic import ValidationError
from models import (
    CreateTourRequest, GeoJsonLineString, Tour, TourRoute, UpdateTourRequest, User, UserRole,
)
from services import RoutingError
from usecases import ToursUseCase

ADMIN = User(id="u1", auth0_id="a", email="a@a.a", name="Admin", role=UserRole.ADMIN)
VISITOR = User(id="u2", auth0_id="b", email="b@b.b", name="Visitor", role=UserRole.USER)

PLACES = {"p1": (28.1, 47.1), "p2": (28.2, 47.2), "p3": (28.3, 47.3)}


def _route(coordinates=None) -> TourRoute:
    return TourRoute(
        geometry=GeoJsonLineString(coordinates=coordinates or [[0, 0], [1, 1]]),
        distance_m=100,
        duration_s=60,
        profile="foot-walking",
        computed_at=datetime.now(timezone.utc),
    )


class FakeRouting:
    def __init__(self, fail=False):
        self.calls: list[list[tuple[float, float]]] = []
        self.fail = fail

    async def compute_route(self, points):
        self.calls.append(points)
        if self.fail:
            raise RoutingError("boom")
        return _route([list(point) for point in points])


class FakePlacesRepository:
    async def get_coordinates(self, ids):
        return {id: PLACES[id] for id in ids if id in PLACES}


class FakeToursRepository:
    def __init__(self):
        self.docs: dict[str, dict] = {}

    def _entity(self, id, doc) -> Tour:
        return Tour(id=id, **{**doc, "route": TourRoute(**doc["route"])})

    async def create(self, doc):
        id = f"t{len(self.docs) + 1}"
        self.docs[id] = dict(doc)
        return self._entity(id, self.docs[id])

    async def get_by_id(self, id):
        return self._entity(id, self.docs[id]) if id in self.docs else None

    async def update(self, id, updates):
        if id not in self.docs:
            return None
        self.docs[id].update(updates)
        return self._entity(id, self.docs[id])

    async def delete(self, id):
        return self.docs.pop(id, None) is not None

    async def list_by_place_id(self, place_id):
        return [self._entity(id, doc) for id, doc in self.docs.items() if place_id in doc["place_ids"]]


def _use_case(routing=None) -> tuple[ToursUseCase, FakeRouting, FakeToursRepository]:
    routing = routing or FakeRouting()
    use_case = ToursUseCase({"tours": None, "places": None}, routing)
    tours = FakeToursRepository()
    use_case._tours_repository = tours
    use_case._places_repository = FakePlacesRepository()
    return use_case, routing, tours


async def _created(use_case, place_ids=("p1", "p2", "p3")) -> Tour:
    return await use_case.create_tour(
        CreateTourRequest(name="Centru", description="", duration_minutes=90, place_ids=list(place_ids)),
        ADMIN,
    )


async def test_create_computes_route_once_in_order():
    use_case, routing, tours = _use_case()
    tour = await _created(use_case)

    assert routing.calls == [[PLACES["p1"], PLACES["p2"], PLACES["p3"]]]
    assert tour.route.geometry.coordinates == [[28.1, 47.1], [28.2, 47.2], [28.3, 47.3]]
    assert tour.duration_minutes == 90
    assert tours.docs[tour.id]["route"]["geometry"]["type"] == "LineString"


async def test_update_with_same_place_ids_does_not_route():
    use_case, routing, _ = _use_case()
    tour = await _created(use_case)
    await use_case.update_tour(tour.id, UpdateTourRequest(place_ids=["p1", "p2", "p3"]), ADMIN)
    assert len(routing.calls) == 1


async def test_name_only_update_does_not_route():
    use_case, routing, _ = _use_case()
    tour = await _created(use_case)
    updated = await use_case.update_tour(tour.id, UpdateTourRequest(name="Nou"), ADMIN)
    assert updated.name == "Nou"
    assert len(routing.calls) == 1


async def test_reorder_recomputes_route():
    use_case, routing, _ = _use_case()
    tour = await _created(use_case)
    updated = await use_case.update_tour(tour.id, UpdateTourRequest(place_ids=["p3", "p2", "p1"]), ADMIN)
    assert len(routing.calls) == 2
    assert updated.route.geometry.coordinates[0] == [28.3, 47.3]


async def test_routing_failure_returns_502_and_saves_nothing():
    use_case, _, tours = _use_case(FakeRouting(fail=True))
    with pytest.raises(HTTPException) as e:
        await _created(use_case)
    assert e.value.status_code == 502
    assert tours.docs == {}


async def test_routing_failure_on_update_keeps_old_tour():
    use_case, routing, tours = _use_case()
    tour = await _created(use_case)
    routing.fail = True
    with pytest.raises(HTTPException) as e:
        await use_case.update_tour(tour.id, UpdateTourRequest(name="X", place_ids=["p2", "p1"]), ADMIN)
    assert e.value.status_code == 502
    assert tours.docs[tour.id]["name"] == "Centru"
    assert tours.docs[tour.id]["place_ids"] == ["p1", "p2", "p3"]


async def test_non_admin_forbidden():
    use_case, routing, _ = _use_case()
    with pytest.raises(HTTPException) as e:
        await use_case.create_tour(CreateTourRequest(name="X", place_ids=["p1", "p2"]), VISITOR)
    assert e.value.status_code == 403
    assert routing.calls == []


async def test_unknown_place_rejected():
    use_case, routing, _ = _use_case()
    with pytest.raises(HTTPException) as e:
        await _created(use_case, ("p1", "nope"))
    assert e.value.status_code == 422
    assert routing.calls == []


def test_request_validation():
    with pytest.raises(ValidationError):
        CreateTourRequest(name="X", place_ids=["p1"])
    with pytest.raises(ValidationError):
        CreateTourRequest(name="X", place_ids=["p1", "p1", "p2"])
    # non-adjacent repeats are fine
    CreateTourRequest(name="X", place_ids=["p1", "p2", "p1"])


async def test_place_move_recomputes_its_tours():
    use_case, routing, tours = _use_case()
    tour = await _created(use_case)
    other = await _created(use_case, ("p2", "p3"))
    PLACES["p1"] = (29.0, 48.0)
    try:
        await use_case.recompute_tours_for_place("p1")
    finally:
        PLACES["p1"] = (28.1, 47.1)

    assert len(routing.calls) == 3  # two creates + only the tour that uses p1
    assert tours.docs[tour.id]["route"]["geometry"]["coordinates"][0] == [29.0, 48.0]
    assert tours.docs[other.id]["route"]["geometry"]["coordinates"][0] == [28.2, 47.2]
