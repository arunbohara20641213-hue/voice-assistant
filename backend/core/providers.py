import os
import tempfile

import requests


class STTProvider:
    def transcribe(self, _: bytes) -> str:
        return ""


class LocalWhisperSTT(STTProvider):
    def __init__(self, model_name: str = "base"):
        self.model_name = model_name
        self._model = None

    def _load_model(self):
        if self._model is not None:
            return self._model

        try:
            import whisper  # type: ignore

            self._model = whisper.load_model(self.model_name)
            return self._model
        except Exception:
            self._model = None
            return None

    def transcribe(self, audio_bytes: bytes) -> str:
        model = self._load_model()
        if model is None:
            return "[whisper unavailable] Install whisper/ffmpeg or switch STT provider."

        with tempfile.NamedTemporaryFile(delete=False, suffix=".wav") as tmp:
            tmp.write(audio_bytes)
            tmp_path = tmp.name

        try:
            result = model.transcribe(tmp_path)
            text = result.get("text", "").strip()
            return text or "[whisper] No speech detected."
        except Exception:
            return "[whisper error] Failed to transcribe audio."
        finally:
            try:
                os.remove(tmp_path)
            except OSError:
                pass


class PlaceholderCloudSTT(STTProvider):
    def transcribe(self, _: bytes) -> str:
        return "[cloud-stt stub transcript]"


class LLMProvider:
    def respond(self, text: str, session_context: list[dict]) -> str:
        raise NotImplementedError


class OllamaLLM(LLMProvider):
    def __init__(self, base_url: str, model: str):
        self.base_url = base_url
        self.model = model

    def respond(self, text: str, session_context: list[dict]) -> str:
        payload = {
            "model": self.model,
            "messages": session_context + [{"role": "user", "content": text}],
            "stream": False,
        }
        try:
            response = requests.post(f"{self.base_url}/api/chat", json=payload, timeout=30)
            response.raise_for_status()
            data = response.json()
            message = data.get("message", {})
            return message.get("content", "") or "I could not generate a response."
        except Exception:
            return "[ollama unavailable] Please start Ollama or switch to cloud profile."


class ClaudeLLM(LLMProvider):
    def __init__(self, model: str):
        self.model = model

    def respond(self, text: str, _: list[dict]) -> str:
        return f"[claude stub:{self.model}] {text}"


class TTSProvider:
    def synthesize(self, text: str) -> str:
        raise NotImplementedError


class Pyttsx3TTS(TTSProvider):
    def synthesize(self, text: str) -> str:
        return f"[pyttsx3 stub] {text}"


class ElevenLabsTTS(TTSProvider):
    def synthesize(self, text: str) -> str:
        return f"[elevenlabs stub] {text}"
