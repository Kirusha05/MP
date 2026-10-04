from collections.abc import Sequence
from bson import ObjectId
from bson.errors import InvalidId
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase
from models import Project, ProjectStatus


def _object_id(id: str) -> ObjectId | None:
    try:
        return ObjectId(id)
    except InvalidId:
        return None


class ProjectsRepository:
    def __init__(self, db: AsyncDatabase):
        self.collection = db["projects"]

    def _map_db_model_to_entity(self, doc: dict) -> Project:
        return Project.model_validate(
            {**doc, "id": str(doc["_id"]), "place_id": str(doc["place_id"])}
        )

    async def create(self, doc: dict) -> Project:
        # place_id is stored as an ObjectId so the places $lookup can match it
        doc["place_id"] = ObjectId(doc["place_id"])
        result = await self.collection.insert_one(doc)
        doc["_id"] = result.inserted_id
        return self._map_db_model_to_entity(doc)

    async def list(self, status: ProjectStatus | None = None) -> list[Project]:
        query = {"status": status.value} if status else {}
        documents = await self.collection.find(query).sort("created_at", -1).to_list(length=None)
        return [self._map_db_model_to_entity(document) for document in documents]

    async def get_by_id(self, id: str) -> Project | None:
        object_id = _object_id(id)
        if object_id is None:
            return None
        document = await self.collection.find_one({"_id": object_id})
        return self._map_db_model_to_entity(document) if document else None

    async def get_labels(self, ids: Sequence[str]) -> dict[str, dict]:
        """id -> {title, place_id, categories: {key: name}} for a set of projects."""
        object_ids = [oid for oid in (_object_id(i) for i in ids) if oid is not None]
        documents = await self.collection.find(
            {"_id": {"$in": object_ids}},
            {"title": 1, "place_id": 1, "budget_categories.key": 1, "budget_categories.name": 1},
        ).to_list(length=None)
        return {
            str(doc["_id"]): {
                "title": doc["title"],
                "place_id": doc["place_id"],
                "categories": {c["key"]: c["name"] for c in doc.get("budget_categories", [])},
            }
            for doc in documents
        }

    async def get_by_place_id(self, place_id: str) -> Project | None:
        object_id = _object_id(place_id)
        if object_id is None:
            return None
        document = await self.collection.find_one({"place_id": object_id})
        return self._map_db_model_to_entity(document) if document else None

    async def update(self, id: str, updates: dict) -> Project | None:
        object_id = _object_id(id)
        if object_id is None:
            return None
        document = await self.collection.find_one_and_update(
            {"_id": object_id},
            {"$set": updates},
            return_document=ReturnDocument.AFTER,
        )
        return self._map_db_model_to_entity(document) if document else None

    async def delete(self, id: str) -> bool:
        object_id = _object_id(id)
        if object_id is None:
            return False
        result = await self.collection.delete_one({"_id": object_id})
        return result.deleted_count > 0

    async def delete_by_place_id(self, place_id: str) -> None:
        object_id = _object_id(place_id)
        if object_id is not None:
            await self.collection.delete_many({"place_id": object_id})

    async def apply_donation(self, id: str, amount: int, category_key: str, new_donor: bool) -> None:
        """Add a succeeded donation to the cached totals (project, and category if given)."""
        object_id = ObjectId(id)
        inc: dict = {"collected_amount": amount}
        if new_donor:
            inc["donors_count"] = 1

        array_filters = None
        if category_key != "general":
            inc["budget_categories.$[c].collected_amount"] = amount
            array_filters = [{"c.key": category_key}]

        await self.collection.update_one(
            {"_id": object_id}, {"$inc": inc}, array_filters=array_filters
        )

        # Reaching the target closes the campaign
        await self.collection.update_one(
            {
                "_id": object_id,
                "status": ProjectStatus.FUNDRAISING.value,
                "$expr": {"$gte": ["$collected_amount", "$target_amount"]},
            },
            {"$set": {"status": ProjectStatus.FUNDED.value}},
        )
