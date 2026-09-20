from fastapi import HTTPException
from pymongo.asynchronous.database import AsyncDatabase
from datetime import datetime, timezone
from repositories import UsersRepository
from models import User, UserRole

class UsersUseCase:
    def __init__(self, db: AsyncDatabase):
        self._users_repository = UsersRepository(db)

    async def create_user(self, email, name, auth0_id) -> User:
        if await self._users_repository.get_by_email(email):
            raise HTTPException(status_code=400, detail="User with this email already exists.")

        now = datetime.now(timezone.utc)
        document = {
            "name": name,
            "email": email,
            "auth0_id": auth0_id,
            "role": UserRole.USER,
            "created_at": now,
            "updated_at": now
        }

        return await self._users_repository.create(document)

    async def get_by_auth0_id(self, auth0_id: str):
        user = await self._users_repository.get_by_auth0_id(auth0_id)
        return user