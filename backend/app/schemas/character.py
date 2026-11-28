from pydantic import BaseModel, ConfigDict, Field

class CharacterCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    description: str = ""
    personality: str = Field(min_length=1)
    system_prompt: str = Field(min_length=1)
    avatar_url: str | None = None

class CharacterResponse(CharacterCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)
