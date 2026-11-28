from sqlalchemy import Column, Integer, String, Text
from app.database import Base

class Character(Base):
    __tablename__ = "characters"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    description = Column(Text, default="")
    personality = Column(Text, nullable=False)
    system_prompt = Column(Text, nullable=False)
    avatar_url = Column(String(500), nullable=True)
