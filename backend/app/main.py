from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.models.character import Character  # noqa: F401 - registers model
from app.routers import characters, chat

Base.metadata.create_all(bind=engine)
app = FastAPI(title="CharacterAI Studio API", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True, allow_methods=["*"], allow_headers=["*"]
)
app.include_router(characters.router, prefix="/api")
app.include_router(chat.router, prefix="/api")

@app.get("/")
def home():
    return {"message": "CharacterAI Studio API is running"}
