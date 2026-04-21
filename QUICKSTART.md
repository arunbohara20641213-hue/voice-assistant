# Quickstart

## 1. Configure
Create `.env` from `.env.example` and set:
- `PROFILE=offline` or `PROFILE=cloud`
- provider URLs/keys as needed

## 2. Backend
```bash
cd backend
python -m venv .venv
# activate env
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```

## 3. Frontend
```bash
cd frontend
npm install
npm start
```

## 4. Validate
- Health: `http://localhost:8001/health`
- Mode: `http://localhost:8001/api/status`
- UI: `http://localhost:3000`
