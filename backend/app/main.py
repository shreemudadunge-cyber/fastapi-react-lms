from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers import users, courses, assignments, submissions
from app.auth import auth_router

from app.database import Base, engine
import app.models.models  # ensure models are registered

Base.metadata.create_all(bind=engine)

app = FastAPI(title="LMS API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
app.include_router(users.router, prefix="/api/users", tags=["users"])
app.include_router(courses.router, prefix="/api/courses", tags=["courses"])
app.include_router(assignments.router, prefix="/api/courses", tags=["assignments"])
app.include_router(submissions.router, prefix="/api", tags=["submissions"])
