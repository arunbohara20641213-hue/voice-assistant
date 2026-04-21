import requests


class RagAdapter:
    def __init__(self, base_url: str, timeout_seconds: int):
        self.base_url = base_url.rstrip("/")
        self.timeout_seconds = timeout_seconds

    def respond(self, text: str) -> str:
        payload = {"query": text}
        response = requests.post(
            f"{self.base_url}/api/chat",
            json=payload,
            timeout=self.timeout_seconds,
        )
        response.raise_for_status()
        data = response.json()

        if "answer" in data:
            return str(data["answer"])
        if "response" in data:
            return str(data["response"])
        return "[rag-adapter] No answer field in response."
