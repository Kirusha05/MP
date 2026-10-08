"""Shared plumbing for the per-building project seed scripts."""
import argparse
import asyncio
import re
from collections.abc import Callable
from datetime import datetime, timezone

from bson import ObjectId
from config import close_db, get_db
from models import CreateProjectRequest
from repositories import ProjectsRepository


async def _seed(
    build_request: Callable[[str], CreateProjectRequest],
    place_name: str,
    place_id: str | None,
    replace: bool,
) -> None:
    db = await get_db()
    projects = ProjectsRepository(db)

    if place_id:
        doc = await db["places"].find_one({"_id": ObjectId(place_id)})
    else:
        doc = await db["places"].find_one(
            {"name": {"$regex": re.escape(place_name), "$options": "i"}}
        )
    if doc is None:
        raise SystemExit("Place not found. Create the place in the app first.")
    place_id = str(doc["_id"])

    existing = await projects.get_by_place_id(place_id)
    if existing and not replace:
        raise SystemExit(f'"{doc["name"]}" already has a project ({existing.id}). Use --replace.')
    if existing:
        await projects.delete(existing.id)

    request = build_request(place_id)
    now = datetime.now(timezone.utc)
    document = request.model_dump(mode="python")
    document.update(collected_amount=0, donors_count=0, created_at=now, updated_at=now)
    project = await projects.create(document)
    print(f'Created project {project.id} for place "{doc["name"]}" ({place_id}).')
    await close_db()


def run(build_request: Callable[[str], CreateProjectRequest], default_place_name: str) -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--place-name", default=default_place_name)
    parser.add_argument("--place-id")
    parser.add_argument("--replace", action="store_true")
    args = parser.parse_args()
    asyncio.run(_seed(build_request, args.place_name, args.place_id, args.replace))
