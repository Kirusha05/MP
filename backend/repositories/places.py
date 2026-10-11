import re
from pymongo.asynchronous.database import AsyncDatabase
from bson import ObjectId
from bson.errors import InvalidId
from models import Place, PlaceFilters, ProjectSummary


class PlacesRepository:
    def __init__(self, db: AsyncDatabase):
        self.collection = db["places"]

    def _map_db_model_to_entity(self, doc: dict) -> Place:
        return Place(
            id=str(doc["_id"]),
            name=doc["name"],
            address=doc["address"],
            latitude=doc["latitude"],
            longitude=doc["longitude"],
            category=doc["category"],
            architecturalStyle=doc["architecturalStyle"],
            status=doc["status"],
            yearBuilt=doc["yearBuilt"],
            shortDescription=doc["shortDescription"],
            fullHistory=doc["fullHistory"],
            photo_urls=doc.get("photo_urls", []),
            project=self._map_project_summary(doc.get("project")),
            created_at=doc.get("created_at"),
            updated_at=doc.get("updated_at"),
        )

    def _map_project_summary(self, doc: dict | None) -> ProjectSummary | None:
        if not doc:
            return None
        return ProjectSummary(
            id=str(doc["_id"]),
            status=doc["status"],
            currency=doc.get("currency", "MDL"),
            target_amount=doc["target_amount"],
            collected_amount=doc.get("collected_amount", 0),
            donors_count=doc.get("donors_count", 0),
            fundraising_deadline=doc["fundraising_deadline"],
            eur_rate=doc["eur_rate"],
            rate_date=doc["rate_date"],
        )

    def _with_project(self, match: dict) -> list[dict]:
        """Aggregation pipeline that attaches the place's project summary as `project`."""
        return [
            {"$match": match},
            {
                "$lookup": {
                    "from": "projects",
                    "localField": "_id",
                    "foreignField": "place_id",  # both ObjectId
                    "pipeline": [
                        {
                            "$project": {
                                "status": 1,
                                "currency": 1,
                                "target_amount": 1,
                                "collected_amount": 1,
                                "donors_count": 1,
                                "fundraising_deadline": 1,
                                "eur_rate": 1,
                                "rate_date": 1,
                            }
                        }
                    ],
                    "as": "project",
                }
            },
            {"$set": {"project": {"$first": "$project"}}},  # array -> object | null
        ]

    def _object_id(self, id: str) -> ObjectId | None:
        try:
            return ObjectId(id)
        except InvalidId:
            return None

    def _build_query(self, filters: PlaceFilters) -> dict:
        query: dict = {}

        # Escaped so user input is matched as plain text, not as a regex.
        if filters.name:
            query["name"] = {"$regex": re.escape(filters.name), "$options": "i"}
        if filters.address:
            query["address"] = {"$regex": re.escape(filters.address), "$options": "i"}
        if filters.category:
            query["category"] = filters.category
        if filters.architecturalStyle:
            query["architecturalStyle"] = filters.architecturalStyle
        if filters.status:
            query["status"] = filters.status

        year_range: dict = {}
        if filters.yearFrom is not None:
            year_range["$gte"] = filters.yearFrom
        if filters.yearTo is not None:
            year_range["$lte"] = filters.yearTo
        if year_range:
            query["yearBuilt"] = year_range

        return query

    async def get_names(self, object_ids: list[ObjectId]) -> dict[str, str]:
        documents = await self.collection.find(
            {"_id": {"$in": object_ids}}, {"name": 1}
        ).to_list(length=None)
        return {str(doc["_id"]): doc["name"] for doc in documents}

    async def get_coordinates(self, ids: list[str]) -> dict[str, tuple[float, float]]:
        """Maps each existing place id to its (lon, lat). Unknown or invalid ids are left out."""
        object_ids = [oid for oid in (self._object_id(id) for id in set(ids)) if oid is not None]
        documents = await self.collection.find(
            {"_id": {"$in": object_ids}}, {"latitude": 1, "longitude": 1}
        ).to_list(length=None)
        return {str(doc["_id"]): (doc["longitude"], doc["latitude"]) for doc in documents}

    async def create(self, doc: dict) -> Place:
        insert_result = await self.collection.insert_one(doc)
        place = await self.get_by_id(str(insert_result.inserted_id))
        if place is None:
            raise RuntimeError("Failed to load created place.")
        return place

    async def list(self, filters: PlaceFilters) -> list[Place]:
        query = self._build_query(filters)
        cursor = await self.collection.aggregate(self._with_project(query))
        documents = await cursor.to_list(length=None)
        return [self._map_db_model_to_entity(document) for document in documents]

    async def get_by_id(self, id: str) -> Place | None:
        object_id = self._object_id(id)
        if object_id is None:
            return None

        cursor = await self.collection.aggregate(self._with_project({"_id": object_id}))
        documents = await cursor.to_list(length=1)
        if not documents:
            return None

        return self._map_db_model_to_entity(documents[0])

    async def update(self, id: str, updates: dict) -> Place | None:
        object_id = self._object_id(id)
        if object_id is None:
            return None

        result = await self.collection.update_one({"_id": object_id}, {"$set": updates})
        if result.matched_count == 0:
            return None

        return await self.get_by_id(id)

    async def delete(self, id: str) -> bool:
        object_id = self._object_id(id)
        if object_id is None:
            return False

        result = await self.collection.delete_one({"_id": object_id})
        return result.deleted_count > 0
