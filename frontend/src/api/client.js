import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:8003",
  timeout: 30000,
});

export async function getStatus() {
  const { data } = await api.get("/api/status");
  return data;
}

export async function transcribeAudio(file) {
  const formData = new FormData();
  formData.append("file", file);

  const { data } = await api.post("/api/transcribe", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
}

export async function respond(text, sessionId) {
  const { data } = await api.post("/api/respond", {
    text,
    session_id: sessionId || null,
  });
  return data;
}
