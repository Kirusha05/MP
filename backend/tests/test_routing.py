import json
import httpx
import pytest
from services import RoutingClient, RoutingError


def _client(handler) -> RoutingClient:
    return RoutingClient(
        api_key="key",
        base_url="https://ors.test",
        profile="foot-walking",
        transport=httpx.MockTransport(handler),
    )


async def test_sends_lon_lat_and_maps_response():
    seen = {}

    def handler(request: httpx.Request) -> httpx.Response:
        seen["url"] = str(request.url)
        seen["auth"] = request.headers["Authorization"]
        seen["body"] = json.loads(request.content)
        return httpx.Response(200, json={
            "features": [{
                "geometry": {"type": "LineString", "coordinates": [[28.83, 47.02], [28.84, 47.03]]},
                "properties": {"summary": {"distance": 1234.5, "duration": 900.0}},
            }],
        })

    route = await _client(handler).compute_route([(28.83, 47.02), (28.84, 47.03)])

    assert seen["url"] == "https://ors.test/v2/directions/foot-walking/geojson"
    assert seen["auth"] == "key"
    assert seen["body"] == {"coordinates": [[28.83, 47.02], [28.84, 47.03]]}
    assert route.geometry.coordinates == [[28.83, 47.02], [28.84, 47.03]]
    assert route.distance_m == 1234.5
    assert route.duration_s == 900.0
    assert route.profile == "foot-walking"


async def test_non_2xx_raises():
    client = _client(lambda request: httpx.Response(404, json={"error": "no route"}))
    with pytest.raises(RoutingError):
        await client.compute_route([(0, 0), (1, 1)])


async def test_unexpected_shape_raises():
    client = _client(lambda request: httpx.Response(200, json={"features": []}))
    with pytest.raises(RoutingError):
        await client.compute_route([(0, 0), (1, 1)])


async def test_timeout_raises():
    def handler(request):
        raise httpx.ReadTimeout("timeout", request=request)

    with pytest.raises(RoutingError):
        await _client(handler).compute_route([(0, 0), (1, 1)])


async def test_missing_api_key_raises():
    with pytest.raises(RoutingError, match="ROUTING_API_KEY"):
        await RoutingClient(api_key="").compute_route([(0, 0), (1, 1)])
