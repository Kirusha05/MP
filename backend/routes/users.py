from fastapi import APIRouter
from config import DbSession
from models import MyDonation
from routes.deps.auth import CurrentUser
from usecases import ProjectsUseCase


router = APIRouter()

@router.get("/me")
async def get_self_profile(
    user: CurrentUser
):
    return user


@router.get("/me/donations")
async def list_my_donations(
    db: DbSession,
    user: CurrentUser,
) -> list[MyDonation]:
    return await ProjectsUseCase(db).list_my_donations(user)
