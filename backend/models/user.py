from datetime import datetime
from pydantic import BaseModel
from enum import Enum


class UserRole(str, Enum):
    USER = "user"
    ADMIN = "admin"


class User(BaseModel):
    id: str
    name: str
    email: str
    auth0_id: str
    role: UserRole
    created_at: datetime | None = None
    updated_at: datetime | None = None