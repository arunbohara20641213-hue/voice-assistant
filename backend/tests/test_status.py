from fastapi.testclient import TestClient

from app import app


client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"


def test_status_endpoint():
    response = client.get("/api/status")
    assert response.status_code == 200
    body = response.json()
    assert "profile" in body
    assert "providers" in body


def test_transcribe_endpoint_accepts_audio_file():
    response = client.post(
        "/api/transcribe",
        files={"file": ("sample.wav", b"RIFF....WAVE", "audio/wav")},
    )
    assert response.status_code == 200
    body = response.json()
    assert "transcript" in body
    assert "provider" in body
