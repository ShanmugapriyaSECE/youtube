from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    PROJECT_NAME: str = "YouTube Clone"
    PROJECT_VERSION: str = "1.0.0"
    
    MONGO_URL: str = "mongodb://localhost:27017"
    DATABASE_NAME: str = "youtube_clone_db"
    
    JWT_SECRET_KEY: str = "super-secret-key-change-this-in-production"
    JWT_ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days

    class Config:
        env_file = ".env"

settings = Settings()
