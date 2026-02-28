from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # App
    APP_NAME: str = "AI Support Portal"

    # Database
    DATABASE_URL: str = "sqlite:///./support.db"

    # Security / JWT
    SECRET_KEY: str = "CHANGE_THIS_SECRET"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    ALGORITHM: str = "HS256"

    # OpenAI
    # OPENAI_API_KEY: str | None = None

    # Groq
    GROQ_API_KEY: str | None = None


    class Config:
        env_file = ".env"


settings = Settings()
