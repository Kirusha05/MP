import asyncio
from config import config
from pymongo.server_api import ServerApi
from pymongo import AsyncMongoClient
from pymongo.asynchronous.database import AsyncDatabase
from typing import Annotated
from fastapi import Depends

mongo_client: AsyncMongoClient | None = None
_init_lock = asyncio.Lock()


async def init_db():
    global mongo_client

    if mongo_client is not None:
        return

    async with _init_lock:
        if mongo_client is not None:  # re-check after acquiring lock
            return

        mongo_client = AsyncMongoClient(
            config.MONGO.connection_string,
            server_api=ServerApi("1"),
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=5000,
        )
        await mongo_client.admin.command("ping")
        print("MongoDB connection established")


async def close_db():
    global mongo_client
    if mongo_client:
        await mongo_client.close()
        mongo_client = None


async def get_db() -> AsyncDatabase:
    await init_db()  # no-op after first call in this container
    return mongo_client[config.MONGO.DATABASE]


DbSession = Annotated[AsyncDatabase, Depends(get_db)]