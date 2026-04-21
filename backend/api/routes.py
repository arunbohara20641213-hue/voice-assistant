from fastapi import APIRouter, File, UploadFile
from pydantic import BaseModel

from config import get_settings
from services.voice_service import VoiceService


router = APIRouter(prefix="/api", tags=["voice-assistant"])
settings = get_settings()
voice_service = VoiceService(settings=settings)


class TextRequest(BaseModel):
    text: str
    session_id: str | None = None


@router.get("/status")
def status() -> dict:
    return {
        "profile": settings.PROFILE,
        "providers": {
            "stt": settings.active_stt_provider,
            "llm": settings.active_llm_provider,
            "tts": settings.active_tts_provider,
        },
        "rag_adapter_enabled": settings.RAG_ADAPTER_ENABLED,
    }


@router.post("/transcribe")
async def transcribe(file: UploadFile = File(...)) -> dict:
    audio_bytes = await file.read()
    return voice_service.transcribe_audio(audio_bytes)


@router.post("/respond")
def respond(request: TextRequest) -> dict:
    return voice_service.respond(text=request.text, session_id=request.session_id)
