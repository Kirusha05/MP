import re
from pymongo.asynchronous.database import AsyncDatabase
from pymongo import ReturnDocument
from bson import ObjectId
from bson.errors import InvalidId
from models import Place, PlaceFilters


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
            created_at=doc.get("created_at"),
            updated_at=doc.get("updated_at"),
        )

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

    async def create(self, doc: dict) -> Place:
        insert_result = await self.collection.insert_one(doc)
        document = await self.collection.find_one({"_id": insert_result.inserted_id})
        if document is None:
            raise RuntimeError("Failed to load created place.")
        return self._map_db_model_to_entity(document)

    async def list(self, filters: PlaceFilters) -> list[Place]:
        query = self._build_query(filters)
        documents = await self.collection.find(query).to_list(length=None)
        return [self._map_db_model_to_entity(document) for document in documents]

    async def get_by_id(self, id: str) -> Place | None:
        object_id = self._object_id(id)
        if object_id is None:
            return None

        document = await self.collection.find_one({"_id": object_id})
        if document is None:
            return None

        return self._map_db_model_to_entity(document)

    async def update(self, id: str, updates: dict) -> Place | None:
        object_id = self._object_id(id)
        if object_id is None:
            return None

        document = await self.collection.find_one_and_update(
            {"_id": object_id},
            {"$set": updates},
            return_document=ReturnDocument.AFTER,
        )
        if document is None:
            return None

        return self._map_db_model_to_entity(document)

    async def delete(self, id: str) -> bool:
        object_id = self._object_id(id)
        if object_id is None:
            return False

        result = await self.collection.delete_one({"_id": object_id})
        return result.deleted_count > 0
