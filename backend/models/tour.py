from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field, field_validator


class GeoJsonLineString(BaseModel):
    type: Literal["LineString"] = "LineString"
    coordinates: list[list[float]]  # [lon, lat] pairs


class TourRoute(BaseModel):
    geometry: GeoJsonLineString
    distance_m: float
    duration_s: float
    profile: str
    computed_at: datetime


class Tour(BaseModel):
    id: str
    name: str
    description: str
    duration_minutes: int | None = None  # admin-set duration of the whole visit
    place_ids: list[str]  # ordered: the visiting order
    route: TourRoute
    created_at: datetime | None = None
    updated_at: datetime | None = None


def _validate_place_ids(place_ids: list[str]) -> list[str]:
    for previous, current in zip(place_ids, place_ids[1:]):
        if previous == current:
            raise ValueError("The same place cannot be two consecutive stops.")
    return place_ids


class CreateTourRequest(BaseModel):
    name: str = Field(min_length=1)
    description: str = ""
    duration_minutes: int | None = Field(default=None, gt=0)
    place_ids: list[str] = Field(min_length=2, max_length=50)

    @field_validator("place_ids")
    @classmethod
    def _check_place_ids(cls, place_ids: list[str]) -> list[str]:
        return _validate_place_ids(place_ids)


class UpdateTourRequest(BaseModel):
    name: str | None = Field(default=None, min_length=1)
    description: str | None = None
    duration_minutes: int | None = Field(default=None, gt=0)
    place_ids: list[str] | None = Field(default=None, min_length=2, max_length=50)

    @field_validator("place_ids")
    @classmethod
    def _check_place_ids(cls, place_ids: list[str] | None) -> list[str] | None:
        return None if place_ids is None else _validate_place_ids(place_ids)
