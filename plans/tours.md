# Tours feature: implementation plan

A **tour** is an ordered list of places to visit together. The backend computes a
walking route through all the stops **once, when the tour is saved**, and stores the
route geometry on the tour document. The frontend only reads the stored geometry and
draws it with MapLibre. It never calls a routing API.

## Decisions

| Topic | Decision | Why |
|---|---|---|
| Where the route is computed | Backend, on create/update | Keeps the API key off the client and avoids a routing call on every view |
| Where the geometry is stored | Same `tours` document, as a GeoJSON `LineString` | One read gets everything; no extra collection |
| Routing provider | OpenRouteService (ORS), `foot-walking` profile | Free tier, walking profile, one request for many waypoints |
| Provider coupling | Small `RoutingClient` class in its own module | Swapping to OSRM/GraphHopper later touches one file |
| When to recompute | Whenever the stops or their order change, or a stop's coordinates change (see below) | Stored geometry must never go stale |
| Routing failure | Fail the request with `502`, do **not** save | Never store a tour with a missing or stale route |
| Auth | Admin-only create/update/delete; list/get are public | Same as places |

> ORS facts to verify before relying on them (they can change): the directions endpoint
> takes coordinates as `[longitude, latitude]`, accepts up to ~50 waypoints per request,
> and the free tier has daily and per-minute rate limits. Check the current docs.

## Data model

Collection: `tours`

```json
{
  "_id": "ObjectId",
  "name": "Centrul istoric",
  "description": "A 2-hour walk through ...",
  "place_ids": ["<place id>", "<place id>", "<place id>"],
  "route": {
    "geometry": { "type": "LineString", "coordinates": [[28.83, 47.02], [28.84, 47.03]] },
    "distance_m": 2310.4,
    "duration_s": 1650.0,
    "profile": "foot-walking",
    "computed_at": "2026-10-04T10:00:00Z"
  },
  "created_at": "...",
  "updated_at": "..."
}
```

- `place_ids` is **ordered**. The order is the visiting order.
- Minimum 2 stops (a route needs at least 2 points). Validate in the request model.
- Reject duplicate IDs back to back (A, A). Non-adjacent repeats are fine.
- `route` is always present on a saved tour. It is never sent by the client.

## Backend

Follow the existing layering: `models/` → `repositories/` → `usecases/` → `routes/`.

### 1. Config: `backend/config/config.py`
- Add `RoutingConfig` (`env_prefix="ROUTING_"`) with `API_KEY: str = ""`,
  `BASE_URL: str = "https://api.openrouteservice.org"`, `PROFILE: str = "foot-walking"`,
  `TIMEOUT_S: float = 10.0`.
- Add `ROUTING: RoutingConfig = RoutingConfig()` to `Config`.
- Add `ROUTING_API_KEY` to the local `.env` and to the deployment config
  (check `backend/deploy.sh` and the Dockerfile for how other env vars such as
  `MONGO_*` and `AUTH0_*` are passed).

### 2. Models: `backend/models/tour.py` (+ export in `models/__init__.py`)
- `TourRoute` (geometry, distance_m, duration_s, profile, computed_at).
- `Tour` (id, name, description, place_ids, route, created_at, updated_at).
- `CreateTourRequest` (name, description, `place_ids: list[str]` with `min_length=2`).
- `UpdateTourRequest` (all optional; same constraints when present).
- `GeoJsonLineString` as a small model (`type: Literal["LineString"]`,
  `coordinates: list[list[float]]`).

### 3. Routing client: `backend/services/routing.py` (new `services/` package)
- `class RoutingClient` using `httpx.AsyncClient` (httpx is already a dependency).
- `async def compute_route(self, points: list[tuple[float, float]]) -> TourRoute`
  where `points` are `(lon, lat)`.
- POST to ORS `/v2/directions/{profile}/geojson` with `{"coordinates": [[lon, lat], ...]}`
  and the `Authorization` header.
- Map the response to `TourRoute`: geometry from `features[0].geometry`, and
  distance/duration from `features[0].properties.summary`.
- Raise a dedicated `RoutingError` for timeouts, non-2xx responses, "no route found"
  and unexpected response shapes. The use case turns it into HTTP 502.
- Raise a `RoutingError` with a clear message when `API_KEY` is empty.
- Register it as a FastAPI dependency (like `DbSession`) so tests can override it.

### 4. Repository: `backend/repositories/tours.py`
- Same shape as `PlacesRepository`: `create`, `list`, `get_by_id`, `update`, `delete`,
  `_object_id`, `_map_db_model_to_entity`.
- Extra queries:
  - `list_by_place_id(place_id)` → `{"place_ids": place_id}`, used when a place changes.
  - Optionally an index on `place_ids`.

### 5. Use case: `backend/usecases/tours.py`
- `_ensure_admin` as in `PlacesUseCase`.
- `_resolve_places(place_ids)`: load every place, raise `404`/`422` if any ID doesn't
  exist, and return them **in the requested order** (including repeats).
- `_compute_route(places)`: builds `(lon, lat)` points, calls `RoutingClient`, and
  converts `RoutingError` into `HTTPException(502, "Could not compute the route.")`.
- `create_tour`: admin check → resolve places → compute route → insert with route.
- `update_tour`: admin check → load existing →
  - **recompute only if `place_ids` is in the payload and differs** from the stored
    list (an order change counts as a change);
  - a name/description-only edit must **not** call the routing API;
  - on a routing failure, nothing is written.
- `delete_tour`, `get_tour`, `list_tours`.

### 6. Keep routes in sync with place edits (easy to forget)
A tour's geometry depends on its places' coordinates, so changes to places matter:
- **Place coordinates edited** (`PlacesUseCase.update_place` with `latitude` or
  `longitude` in the payload): after the update, find tours via `list_by_place_id` and
  recompute each one. Decide the failure behaviour: log the error and leave the old route
  (the place edit shouldn't fail because of routing), or surface a warning.
  Recommended: log and keep the old route; add a `route.stale` flag if you want it visible.
- **Place deleted**: either block the delete with `409` while it is used by a tour
  (recommended, simplest and safest) or remove it from the tours and recompute.
- Avoid a circular import: have `PlacesUseCase` call a `ToursUseCase` method, or put the
  "recompute tours for place" logic in `ToursUseCase` and call it from the route handler.

### 7. Routes: `backend/routes/tours.py` (+ `routes/__init__.py`, `main.py`)
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/tours` | admin | 201, returns the `Tour` with its route |
| GET | `/tours` | public | list, route geometry included |
| GET | `/tours/{tour_id}` | public | |
| PATCH | `/tours/{tour_id}` | admin | recomputes only if stops changed |
| DELETE | `/tours/{tour_id}` | admin | 204 |

- `app.include_router(tours_router, prefix="/tours")` in `main.py`.
- For the list endpoint, consider omitting `route.geometry` (return only distance and
  duration) and fetching the full geometry from `GET /tours/{id}`. Geometry can be large;
  it is only needed when a tour is displayed.

### 8. Backend tests (`pytest` and `asyncio_mode = "auto"` are already configured)
- Routing client: mock `httpx` and check request body (lon/lat order) and response mapping.
- Use case, with a fake `RoutingClient`:
  - create calls routing once and stores the geometry;
  - update with the same `place_ids` does **not** call routing;
  - update with reordered `place_ids` **does** call routing;
  - name-only update does not call routing;
  - routing failure → 502 and nothing saved;
  - non-admin → 403; unknown place ID → error; fewer than 2 stops → 422.
- Place-coordinate edit triggers a recompute of the tours that use the place.

## Frontend

Follow the existing feature layout under `frontend/src/features/`.

### 1. Types and API: `features/tours/`
- `types.ts`: `Tour`, `TourRoute`, `CreateTourRequest`, `UpdateTourRequest`.
- `api/`: `get-tours.ts`, `get-tour.ts`, `create-tour.ts`, `update-tour.ts`,
  `delete-tour.ts` (copy the places API files; the auth token pattern is the same).
  `apiFetch` already handles the 204 for delete.
- `hooks/`: `useGetTours`, `useGetTour`, `useCreateTour`, `useUpdateTour`,
  `useDeleteTour`; invalidate `["tours"]` on success.

### 2. Where it lives in the UI
Pick one (decide before starting):
- **A (recommended):** a "Locuri / Tururi" tab switcher at the top of the `LeftSidebar`
  on the Explore page. Tours share the map with places.
- **B:** a separate `/tours` route with its own page.

The rest of this plan assumes A.

### 3. Tour list: `left-sidebar/TourList.tsx`, `TourListItem.tsx`
- Show name, number of stops, distance (km) and walking time (min).
- Admins get the same options menu pattern as `PlaceListItem` (edit / delete with the
  confirmation dialog).
- Selecting a tour sets `selectedTourId` in `ExplorePage` state (mutually exclusive with
  `selectedPlaceId`, or allow both; decide in the UI).

### 4. Create/edit dialog: `TourDialog.tsx`
- Fields: name, description, and an **ordered** list of stops.
- Stop picker: a searchable list of places (reuse `useGetPlaces`) plus add / remove /
  move up / move down. Drag-and-drop is optional and can come later.
- Client-side validation: at least 2 stops, name required.
- Saving can take a few seconds, since the backend calls the routing API. Disable the
  button and show "Se calculează ruta...". Show the backend's error toast on a 502.

### 5. Map rendering: `map/PlacesMap.tsx` (or a new `TourLayer` helper)
- After the map `load` event, add one GeoJSON source `tour-route` and one `line` layer
  (empty `FeatureCollection` at first).
- When a tour is selected: `source.setData(tour.route.geometry)`, then
  `map.fitBounds` over the geometry's coordinates with padding (account for the sidebars).
- When no tour is selected: set the source to an empty collection.
- Add numbered stop markers for the tour's places (reuse the marker helper with a number
  badge), and optionally dim or hide the markers that aren't part of the tour.
- The existing map is created once and never rebuilt, so the source/layer survive filter
  changes. Don't add them inside the places-sync effect.
- Interaction notes: the "click empty map deselects" handler should also clear the
  selected tour (or leave it as is, per the decision in section 3).

### 6. Tour details (optional, second pass)
Right-sidebar view for a tour: description, the ordered stop list (clicking a stop
selects that place), total distance and time.

## Suggested order of work
1. Backend config + `RoutingClient` + tests (verify against the real ORS with a script).
2. Models, repository, use case, routes, tests. Manually test with the API docs page.
3. Place-edit/delete interactions (section 6 of the backend).
4. Frontend API/hooks, tour list, `TourDialog`.
5. Map line layer, stop markers, fit-to-bounds.
6. Polish: tour details sidebar, loading/error states.

## Open questions
- Walking only, or should admins choose a profile per tour (walking / cycling / driving)?
  The model already stores `profile`, so this is cheap to add.
- Should deleting a place used by a tour be blocked (recommended) or silently remove it?
- Public read access to tours (assumed) or logged-in only?
- Is ORS's free tier enough? Roughly one request per tour save, plus one per tour using an
  edited place. If not, self-host OSRM or Valhalla behind the same `RoutingClient`.
