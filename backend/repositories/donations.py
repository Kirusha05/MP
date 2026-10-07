from datetime import datetime, timezone
from bson import ObjectId
from bson.errors import InvalidId
from pymongo import ReturnDocument
from pymongo.asynchronous.database import AsyncDatabase
from models import Donation, DonationStatus


def _object_id(id: str) -> ObjectId | None:
    try:
        return ObjectId(id)
    except InvalidId:
        return None


class DonationsRepository:
    def __init__(self, db: AsyncDatabase):
        self.collection = db["donations"]

    def _map_db_model_to_entity(self, doc: dict) -> Donation:
        return Donation.model_validate(
            {**doc, "id": str(doc["_id"]), "project_id": str(doc["project_id"])}
        )

    async def create(self, doc: dict) -> Donation:
        doc["project_id"] = ObjectId(doc["project_id"])
        result = await self.collection.insert_one(doc)
        doc["_id"] = result.inserted_id
        return self._map_db_model_to_entity(doc)

    async def get_by_id(self, id: str) -> Donation | None:
        object_id = _object_id(id)
        if object_id is None:
            return None
        document = await self.collection.find_one({"_id": object_id})
        return self._map_db_model_to_entity(document) if document else None

    async def list_succeeded(self, project_id: str, limit: int = 20) -> list[Donation]:
        object_id = _object_id(project_id)
        if object_id is None:
            return []
        documents = (
            await self.collection.find(
                {"project_id": object_id, "status": DonationStatus.SUCCEEDED.value}
            )
            .sort("paid_at", -1)
            .to_list(length=limit)
        )
        return [self._map_db_model_to_entity(document) for document in documents]

    async def has_succeeded_from(self, project_id: str, donor_user_id: str) -> bool:
        count = await self.collection.count_documents(
            {
                "project_id": ObjectId(project_id),
                "donor_user_id": donor_user_id,
                "status": DonationStatus.SUCCEEDED.value,
            },
            limit=1,
        )
        return count > 0

    async def resolve_pending(self, id: str, status: DonationStatus) -> Donation | None:
        """Move a pending donation to its final status. Returns None if it was not pending,
        which makes repeated payment confirmations harmless."""
        object_id = _object_id(id)
        if object_id is None:
            return None
        document = await self.collection.find_one_and_update(
            {"_id": object_id, "status": DonationStatus.PENDING.value},
            {"$set": {"status": status.value, "paid_at": datetime.now(timezone.utc)}},
            return_document=ReturnDocument.AFTER,
        )
        return self._map_db_model_to_entity(document) if document else None

    async def list_succeeded_by_donor(self, donor_user_id: str) -> list[Donation]:
        documents = (
            await self.collection.find(
                {"donor_user_id": donor_user_id, "status": DonationStatus.SUCCEEDED.value}
            )
            .sort("paid_at", -1)
            .to_list(length=None)
        )
        return [self._map_db_model_to_entity(document) for document in documents]
