from functools import lru_cache
from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    PROFILE: str = Field(default="offline")

    APP_NAME: str = Field(default="Voice Assistant")
    API_HOST: str = Field(default="0.0.0.0")
    API_PORT: int = Field(default=8001)
    FRONTEND_ORIGIN: str = Field(default="http://localhost:3000")

    RAG_ADAPTER_ENABLED: bool = Field(default=False)
    RAG_API_BASE_URL: str = Field(default="http://localhost:8000")
    RAG_API_TIMEOUT_SECONDS: int = Field(default=30)

    MEMORY_BACKEND: str = Field(default="sqlite")
    SQLITE_PATH: str = Field(default="storage/sessions.db")
    CHROMA_ENABLED: bool = Field(default=False)
    CHROMA_PERSIST_DIR: str = Field(default="storage/chroma")

    OFFLINE_STT_PROVIDER: str = Field(default="whisper_local")
    OFFLINE_LLM_PROVIDER: str = Field(default="ollama")
    OFFLINE_TTS_PROVIDER: str = Field(default="pyttsx3")
    OLLAMA_BASE_URL: str = Field(default="http://localhost:11434")
    OLLAMA_MODEL: str = Field(default="llama3.1:8b")
    WHISPER_MODEL: str = Field(default="base")

    WAKE_WORD_ENABLED: bool = Field(default=False)
    PORCUPINE_ACCESS_KEY: str = Field(default="")
    PORCUPINE_KEYWORD_PATH: str = Field(default="")

    CLOUD_STT_PROVIDER: str = Field(default="placeholder_stt")
    CLOUD_LLM_PROVIDER: str = Field(default="claude")
    CLOUD_TTS_PROVIDER: str = Field(default="elevenlabs")
    ANTHROPIC_API_KEY: str = Field(default="")
    ANTHROPIC_MODEL: str = Field(default="claude-3-7-sonnet-latest")
    ELEVENLABS_API_KEY: str = Field(default="")
    ELEVENLABS_VOICE_ID: str = Field(default="")

    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True)

    @property
    def active_stt_provider(self) -> str:
        return self.OFFLINE_STT_PROVIDER if self.PROFILE == "offline" else self.CLOUD_STT_PROVIDER

    @property
    def active_llm_provider(self) -> str:
        return self.OFFLINE_LLM_PROVIDER if self.PROFILE == "offline" else self.CLOUD_LLM_PROVIDER

    @property
    def active_tts_provider(self) -> str:
        return self.OFFLINE_TTS_PROVIDER if self.PROFILE == "offline" else self.CLOUD_TTS_PROVIDER


@lru_cache
def get_settings() -> Settings:
    return Settings()
