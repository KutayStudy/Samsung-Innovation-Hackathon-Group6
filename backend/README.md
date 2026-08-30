# Backend — Screen-Time Reflection Assistant

FastAPI + Gemini. Stateless: hicbir veri saklanmaz (session-only karari).

## Kurulum

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate        # Windows PowerShell:  .venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env        # sonra .env icine GEMINI_API_KEY yaz
```

## Calistirma

```bash
uvicorn main:app --reload --port 8000
```

- Swagger UI: http://localhost:8000/docs
- Health: http://localhost:8000/health

## Test

```bash
pytest
```

Testler gercek Gemini cagrisi yapmaz (`generate_reflection` monkeypatch'lenir).

## API

### `POST /reflect`

İstek:

```json
{
  "activities": [
    { "app_name": "Instagram", "duration": "2 saat", "details": "kesfette gezdim" },
    { "app_name": "TikTok", "duration": "1 saat", "details": "sikildigim icin actim" }
  ],
  "day_context": "Sinavim vardi, kotu gecti"
}
```

Yanit:

```json
{
  "patterns": ["..."],
  "triggers": [{ "context": "...", "action": "..." }],
  "reflections": ["..."]
}
```

- Bos `activities` veya isimsiz aktivite → `422`.
- Gemini cagrisi basarisiz / JSON bozuk → `200` + sabit guvenli fallback (bkz. `gemini.py` FALLBACK).
- İsim (`userName`) backend'e hic gonderilmez.

### curl

```bash
curl -X POST http://localhost:8000/reflect \
  -H "Content-Type: application/json" \
  -d "{\"activities\":[{\"app_name\":\"Instagram\",\"duration\":\"2 saat\",\"details\":\"kesfet\"}],\"day_context\":\"Sinavim vardi\"}"
```

## Dosyalar

| Dosya | Sorumluluk |
|---|---|
| `main.py` | FastAPI app, CORS, route'lar |
| `schemas.py` | Pydantic istek/yanit modelleri + validation |
| `prompt.py` | RGCCSO sablonu + yapilandirilmis girdiyi metne cevirme |
| `gemini.py` | Gemini client, JSON garantisi, fallback |
| `config.py` | .env'den ayarlar |
