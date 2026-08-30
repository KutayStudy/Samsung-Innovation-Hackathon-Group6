# Backend — ScreenReflekt

FastAPI + Gemini. Stateless: nothing is stored (session-only).

## Setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows PowerShell:  .venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env        # then put GEMINI_API_KEY in .env
```

## Run

```bash
uvicorn main:app --reload --port 8000
```

- Swagger UI: http://localhost:8000/docs
- Health: http://localhost:8000/health

## Tests

```bash
pytest
```

Tests do not call the real Gemini API (`generate_reflection` / `generate_followup`
are monkeypatched; the deterministic crisis tests need neither a key nor Gemini).

`python scripts/eval_prompt.py` runs the prompt against fixed scenarios against
the real API (needs `GEMINI_API_KEY`).

## API

### `POST /reflect`

Request:

```json
{
  "activities": [
    { "app_name": "Instagram", "duration": "2 hours", "details": "browsed explore" }
  ],
  "day_context": "I had an exam and it went badly"
}
```

Response:

```json
{
  "patterns": ["..."],
  "triggers": [{ "context": "...", "action": "..." }],
  "reflections": ["..."],
  "not_inferred": "..."
}
```

### `POST /reflect/followup`

Request adds `"answers": [{ "question": "...", "answer": "..." }]`.
Response: `{ "mirror": ["..."], "closing_question": "..." }`.

- Empty `activities` or an unnamed activity → `422`.
- Gemini call fails / JSON malformed → `200` + fixed safe fallback (see `gemini.py`).
- A crisis phrase in the input short-circuits before Gemini (see `crisis.py`).
- The user's name is never sent to the backend.

## Files

| File | Responsibility |
|---|---|
| `main.py` | FastAPI app, CORS, routes |
| `schemas.py` | Pydantic request/response models + validation |
| `prompt.py` | System prompts + turning the structured request into model input |
| `gemini.py` | Gemini client, JSON guarantee, fallback |
| `crisis.py` | Deterministic crisis-signal check + fixed safe responses |
| `config.py` | Settings from .env |
