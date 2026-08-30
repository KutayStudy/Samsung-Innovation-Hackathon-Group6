# Yansı — Screen-Time Reflection Assistant

SIC Generative AI Hackathon — Digital Addiction / Group 6.

Kullanicinin kendi anlattigi ekran kullanimindan, yargilamadan oruntu ve
olasi tetikleyicileri yansitan asistan. Tani koymaz, terapist degildir.

## Yapi

```
.
├─ frontend/   React + TypeScript + Vite + Tailwind (Samet)
└─ backend/    FastAPI + Gemini (Kutay)
```

## Calistirma

**Backend** (bkz. [backend/README.md](backend/README.md)):
```bash
cd backend
python -m venv .venv && .venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env          # GEMINI_API_KEY doldur
uvicorn main:app --reload --port 8000
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev                     # http://localhost:5173
```
`frontend/.env` icine `VITE_API_BASE=http://localhost:8000`.

## API

`POST /reflect`

```json
{
  "activities": [
    { "app_name": "Instagram", "duration": "2 saat", "details": "kesfette gezdim" }
  ],
  "day_context": "Sinavim vardi, kotu gecti"
}
```
```json
{
  "patterns": ["..."],
  "triggers": [{ "context": "...", "action": "..." }],
  "reflections": ["..."]
}
```

- Bos / isimsiz aktivite → `422`.
- Gemini basarisiz → `200` + guvenli fallback.
- Isim (kullanici adi) backend'e hic gonderilmez; veri saklanmaz (session-only).
