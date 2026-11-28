from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.character import Character
from app.services.llm_service import generate_response

router = APIRouter(prefix="/chat", tags=["Chat"])

class ChatRequest(BaseModel):
    character_id: int
    message: str = Field(min_length=1, max_length=4000)
    history: list[dict] = Field(default_factory=list)

@router.post("/")
async def chat(data: ChatRequest, db: Session = Depends(get_db)):
    character = db.get(Character, data.character_id)
    if not character:
        raise HTTPException(status_code=404, detail="Character not found")
    answer = await generate_response(
        character.system_prompt, character.personality,
        data.message, data.history
    )
    return {"character": character.name, "response": answer}
