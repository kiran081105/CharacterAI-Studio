from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    GROQ_API_KEY: str
    GROQ_MODEL: str = "llama-3.1-8b-instant"
    DATABASE_URL: str = "sqlite:///./characters.db"
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
