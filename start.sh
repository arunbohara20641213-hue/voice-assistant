#!/usr/bin/env bash
set -euo pipefail

if [[ ! -f backend/requirements.txt ]]; then
  echo "[ERROR] backend/requirements.txt not found"
  exit 1
fi

if [[ ! -f frontend/package.json ]]; then
  echo "[ERROR] frontend/package.json not found"
  exit 1
fi

if ! command -v python >/dev/null 2>&1; then
  echo "[ERROR] python not found in PATH"
  exit 1
fi

if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] node not found in PATH"
  exit 1
fi

echo "[INFO] Starting backend on port 8001"
(cd backend && uvicorn app:app --reload --port 8001) &

echo "[INFO] Starting frontend on port 3000"
(cd frontend && npm start) &

echo "[INFO] Services launched"
wait
