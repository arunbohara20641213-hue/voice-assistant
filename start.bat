@echo off
setlocal enabledelayedexpansion

if not exist backend\requirements.txt (
  echo [ERROR] backend\requirements.txt not found.
  exit /b 1
)

if not exist frontend\package.json (
  echo [ERROR] frontend\package.json not found.
  exit /b 1
)

where python >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Python not found in PATH.
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js not found in PATH.
  exit /b 1
)

echo [INFO] Starting backend on port 8001...
start "voice-backend" cmd /c "cd /d backend && uvicorn app:app --reload --port 8001"

echo [INFO] Starting frontend on port 3000...
start "voice-frontend" cmd /c "cd /d frontend && npm start"

echo [INFO] Startup commands launched.
exit /b 0
