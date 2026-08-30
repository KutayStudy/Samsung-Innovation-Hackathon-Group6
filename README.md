# ScreenReflekt — Screen-Time Reflection Assistant

SIC Generative AI Hackathon — Digital Addiction / Group 6.

An assistant that reflects patterns and possible triggers back from the screen
use the user described themselves, without judging. It does not diagnose and is
not a therapist.

## Structure

```
.
├─ frontend/   React + TypeScript + Vite + Tailwind
└─ backend/    FastAPI + Gemini
```

## Running

**Backend** (see [backend/README.md](backend/README.md)):
```bash
cd backend
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env          # fill in GEMINI_API_KEY
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev                     # http://localhost:5173
```
Put `VITE_API_BASE=http://localhost:8000` in `frontend/.env`.

## API

`POST /reflect`

```json
{
  "activities": [
    { "app_name": "Instagram", "duration": "2 hours", "details": "browsed explore" }
  ],
  "day_context": "I had an exam and it went badly"
}
```
```json
{
  "patterns": ["..."],
  "triggers": [{ "context": "...", "action": "..." }],
  "reflections": ["..."],
  "not_inferred": "..."
}
```

`POST /reflect/followup` — takes the reflection questions + the user's answers,
returns `{ "mirror": ["..."], "closing_question": "..." }`.

- Empty / unnamed activity → `422`.
- Gemini failure → `200` + safe fallback.
- The user's name is never sent to the backend; nothing is stored (session-only).
- Inputs containing a crisis phrase short-circuit before Gemini to a fixed safe
  response (`backend/crisis.py`).
