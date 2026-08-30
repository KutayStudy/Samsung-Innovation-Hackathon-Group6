import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config import get_settings
from gemini import generate_reflection, generate_followup
from schemas import ReflectRequest, ReflectionResponse, FollowupRequest, FollowupResponse

logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Screen-Time Reflection Assistant", version="0.1.0")

_settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=_settings.allowed_origins,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"])

@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}

@app.post("/reflect", response_model=ReflectionResponse)
async def reflect(payload: ReflectRequest) -> ReflectionResponse:
    return await generate_reflection(payload.activities, payload.day_context)

@app.post("/reflect/followup", response_model=FollowupResponse)
async def followup(payload: FollowupRequest) -> FollowupResponse:
    return await generate_followup(payload.activities, payload.day_context, payload.answers)
