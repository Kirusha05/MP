from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import init_db, close_db, config

from routes import users_router, places_router, projects_router, tours_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # These will run on app startup
    await init_db()
    yield
    # Everything here is for cleanup
    await close_db()


app = FastAPI(lifespan=lifespan)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        config.CORS.MAIN_ORIGIN
    ],  # Avoid wildcard * in prod
    allow_credentials=False,
    allow_methods=["*"],  # Open only necessary methods
    allow_headers=["Authorization", "Content-Type"]
)
# cannot use allow_credentials=True with allow_origins=["*"] in production. 
# The CORS specification forbids this combination. 
# When credentials are allowed, you must explicitly list the allowed origins

@app.get('/')
async def root():
    return {"message": "What's good bro?!?!?!"}

@app.get('/health')
async def health():
    return {"status": "ok"}

app.include_router(users_router, prefix="/users")
app.include_router(places_router, prefix="/places")
app.include_router(projects_router, prefix="/projects")
app.include_router(tours_router, prefix="/tours")

# Start with
# uv run uvicorn main:app --host 0.0.0.0 --port 8000