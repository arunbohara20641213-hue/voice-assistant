import uuid

from adapters.rag_adapter import RagAdapter
from config import Settings
from core.providers import (
    ClaudeLLM,
    ElevenLabsTTS,
    LocalWhisperSTT,
    OllamaLLM,
    PlaceholderCloudSTT,
    Pyttsx3TTS,
)
from services.session_manager import SessionManager


class VoiceService:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.sessions = SessionManager(settings.SQLITE_PATH)
        self.stt = self._build_stt()
        self.llm = self._build_llm()
        self.tts = self._build_tts()
        self.rag_adapter = RagAdapter(
            base_url=settings.RAG_API_BASE_URL,
            timeout_seconds=settings.RAG_API_TIMEOUT_SECONDS,
        )

    def _build_stt(self):
        if self.settings.PROFILE == "offline":
            return LocalWhisperSTT(model_name=self.settings.WHISPER_MODEL)
        return PlaceholderCloudSTT()

    def _build_llm(self):
        if self.settings.PROFILE == "offline":
            return OllamaLLM(
                base_url=self.settings.OLLAMA_BASE_URL,
                model=self.settings.OLLAMA_MODEL,
            )
        return ClaudeLLM(model=self.settings.ANTHROPIC_MODEL)

    def _build_tts(self):
        if self.settings.PROFILE == "offline":
            return Pyttsx3TTS()
        return ElevenLabsTTS()

    def transcribe_audio(self, audio_bytes: bytes) -> dict:
        transcript = self.stt.transcribe(audio_bytes)
        return {"transcript": transcript, "provider": self.settings.active_stt_provider}

    def respond(self, text: str, session_id: str | None = None) -> dict:
        active_session = session_id or str(uuid.uuid4())
        self.sessions.append_message(active_session, "user", text)

        if self.settings.RAG_ADAPTER_ENABLED:
            try:
                answer = self.rag_adapter.respond(text)
            except Exception:
                history = self.sessions.get_messages(active_session)
                answer = self.llm.respond(text=text, session_context=history)
        else:
            history = self.sessions.get_messages(active_session)
            answer = self.llm.respond(text=text, session_context=history)

        self.sessions.append_message(active_session, "assistant", answer)
        speech = self.tts.synthesize(answer)

        return {
            "session_id": active_session,
            "response": answer,
            "speech": speech,
        }
