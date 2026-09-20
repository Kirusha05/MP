from pymongo.asynchronous.database import AsyncDatabase
from bson import ObjectId
from bson.errors import InvalidId
from models import User


class UsersRepository:
    def __init__(self, db: AsyncDatabase):
        self.collection = db["users"]

    def _map_db_model_to_entity(self, doc: dict) -> User:
        return User(
            id=str(doc["_id"]),
            name=doc["name"],
            email=doc['email'],
            auth0_id=doc['auth0_id'],
            role=doc['role'],
            created_at=doc['created_at'],
            updated_at=doc['updated_at']
        )

    async def create(self, doc: dict) -> User:
        insert_result = await self.collection.insert_one(doc)
        doc["_id"] = insert_result.inserted_id
        return self._map_db_model_to_entity(doc)

    async def get_by_id(self, id: str) -> User | None:
        try:
            object_id = ObjectId(id)
        except InvalidId:
            return None

        document = await self.collection.find_one({"_id": object_id})
        if document is None:
            return None

        return self._map_db_model_to_entity(document)

    async def get_by_email(self, email: str) -> User | None:
        document = await self.collection.find_one({"email": email})
        if document is None:
            return None

        return self._map_db_model_to_entity(document)
            
    async def get_by_auth0_id(self, auth0_id: str) -> User | None:
        document = await self.collection.find_one({"auth0_id": auth0_id})
        if document is None:
            return None

        return self._map_db_model_to_entity(document)
