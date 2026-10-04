from datetime import datetime
from pydantic import BaseModel
from models.project import ProjectSummary


class Place(BaseModel):
    id: str
    name: str
    
    # location
    address: str
    latitude: float
    longitude: float

    # classification
    category: str
    architecturalStyle: str
    status: str # at risk, restored, planned

    # dates
    yearBuilt: int

    # content
    shortDescription: str
    fullHistory: str

    # media
    photo_urls: list[str]

    # joined from the projects collection (read-only)
    project: ProjectSummary | None = None

    created_at: datetime | None = None
    updated_at: datetime | None = None


class CreatePlaceRequest(BaseModel):
    name: str
    address: str
    latitude: float
    longitude: float
    category: str
    architecturalStyle: str
    status: str
    yearBuilt: int
    shortDescription: str
    fullHistory: str
    photo_urls: list[str] = []


class PlaceFilters(BaseModel):
    name: str | None = None
    address: str | None = None
    category: str | None = None
    architecturalStyle: str | None = None
    status: str | None = None
    yearBuilt: int | None = None
    yearFrom: int | None = None  # inclusive lower bound on yearBuilt
    yearTo: int | None = None  # inclusive upper bound on yearBuilt


class UpdatePlaceRequest(BaseModel):
    name: str | None = None
    address: str | None = None
    latitude: float | None = None
    longitude: float | None = None
    category: str | None = None
    architecturalStyle: str | None = None
    status: str | None = None
    yearBuilt: int | None = None
    shortDescription: str | None = None
    fullHistory: str | None = None
    photo_urls: list[str] | None = None
