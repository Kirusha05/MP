from __future__ import annotations  # the `list` method shadows the builtin inside the class
from pymongo.asynchronous.database import AsyncDatabase
from bson import ObjectId
from bson.errors import InvalidId
from models import Tour, TourRoute


class ToursRepository:
    def __init__(self, db: AsyncDatabase):
        self.collection = db["tours"]

    def _map_db_model_to_entity(self, doc: dict) -> Tour:
        return Tour(
            id=str(doc["_id"]),
            name=doc["name"],
            description=doc.get("description", ""),
            duration_minutes=doc.get("duration_minutes"),
            place_ids=doc["place_ids"],
            route=TourRoute(**doc["route"]),
            created_at=doc.get("created_at"),
            updated_at=doc.get("updated_at"),
        )

    def _object_id(self, id: str) -> ObjectId | None:
        try:
            return ObjectId(id)
        except InvalidId:
            return None

    async def create(self, doc: dict) -> Tour:
        insert_result = await self.collection.insert_one(doc)
        tour = await self.get_by_id(str(insert_result.inserted_id))
        if tour is None:
            raise RuntimeError("Failed to load created tour.")
        return tour

    async def list(self) -> list[Tour]:
        documents = await self.collection.find().sort("created_at", -1).to_list(length=None)
        return [self._map_db_model_to_entity(document) for document in documents]

    async def list_by_place_id(self, place_id: str) -> list[Tour]:
        documents = await self.collection.find({"place_ids": place_id}).to_list(length=None)
        return [self._map_db_model_to_entity(document) for document in documents]

    async def get_by_id(self, id: str) -> Tour | None:
        object_id = self._object_id(id)
        if object_id is None:
            return None

        document = await self.collection.find_one({"_id": object_id})
        if document is None:
            return None
        return self._map_db_model_to_entity(document)

    async def update(self, id: str, updates: dict) -> Tour | None:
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
