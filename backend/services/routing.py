from datetime import datetime, timezone
from typing import Annotated
from fastapi import Depends
import httpx
from config import config
from models import GeoJsonLineString, TourRoute

__all__ = ["RoutingError", "RoutingClient", "get_routing_client", "Routing"]


class RoutingError(Exception):
    pass


class RoutingClient:
    """Computes routes through OpenRouteService. Swap this class to change the provider."""

    def __init__(
        self,
        api_key: str = config.ROUTING.API_KEY,
        base_url: str = config.ROUTING.BASE_URL,
        profile: str = config.ROUTING.PROFILE,
        timeout_s: float = config.ROUTING.TIMEOUT_S,
        transport: httpx.AsyncBaseTransport | None = None,  # for tests
    ):
        self._api_key = api_key
        self._base_url = base_url.rstrip("/")
        self._profile = profile
        self._timeout_s = timeout_s
        self._transport = transport

    async def compute_route(self, points: list[tuple[float, float]]) -> TourRoute:
        """`points` are (lon, lat) pairs, in visiting order."""
        if not self._api_key:
            raise RoutingError("ROUTING_API_KEY is not configured.")
        if len(points) < 2:
            raise RoutingError("A route needs at least 2 points.")

        url = f"{self._base_url}/v2/directions/{self._profile}/geojson"
        body = {"coordinates": [[lon, lat] for lon, lat in points]}
        headers = {"Authorization": self._api_key}

        try:
            async with httpx.AsyncClient(timeout=self._timeout_s, transport=self._transport) as client:
                response = await client.post(url, json=body, headers=headers)
        except httpx.HTTPError as e:
            raise RoutingError(f"Routing request failed: {e!r}") from e

        if response.status_code != 200:
            raise RoutingError(f"Routing API returned {response.status_code}: {response.text[:500]}")

        try:
            feature = response.json()["features"][0]
            summary = feature["properties"].get("summary", {})
            geometry = GeoJsonLineString(**feature["geometry"])
        except (ValueError, KeyError, IndexError, TypeError) as e:
            raise RoutingError(f"Unexpected routing response: {e!r}") from e

        if len(geometry.coordinates) < 2:
            raise RoutingError("No route found.")

        return TourRoute(
            geometry=geometry,
            # ORS omits distance/duration when all points coincide
            distance_m=float(summary.get("distance", 0.0)),
            duration_s=float(summary.get("duration", 0.0)),
            profile=self._profile,
            computed_at=datetime.now(timezone.utc),
        )


def get_routing_client() -> RoutingClient:
    return RoutingClient()


Routing = Annotated[RoutingClient, Depends(get_routing_client)]
