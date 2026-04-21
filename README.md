# Voice Assistant

Standalone voice assistant project with offline and cloud runtime profiles.

## Features
- Wake-word ready architecture (provider-pluggable)
- STT -> LLM -> TTS orchestration pipeline
- Optional adapter to call `rag-system` chat API
- Session memory with SQLite by default
- FastAPI backend + React frontend

## Modes
- `offline`: local providers (e.g., Whisper + Ollama + pyttsx3)
- `cloud`: hosted providers (e.g., Claude + ElevenLabs)

## Quick Start
1. Copy `.env.example` to `.env` and choose `PROFILE`.
2. Start backend and frontend:
   - Windows: `start.bat`
   - Linux/macOS: `bash start.sh`
3. Open frontend at `http://localhost:3000`.

## Project Layout
- `backend/` API, orchestration, adapters, storage
- `frontend/` UI and API client
- `start.bat` / `start.sh` local startup scripts

## Current Status
Initial scaffold implemented. Core provider integrations are stubbed and ready for incremental implementation.
