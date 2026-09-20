from fastapi import APIRouter
from routes.deps.auth import CurrentUser


router = APIRouter()

@router.get("/me")
async def get_self_profile(
    user: CurrentUser
):
    return user