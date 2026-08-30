import json
import logging
from google import genai
from google.genai import types
from config import get_settings
from crisis import CRISIS_FOLLOWUP, CRISIS_REFLECTION, contains_crisis_signal
from prompt import SYSTEM_PROMPT, build_user_content, FOLLOWUP_SYSTEM_PROMPT, build_followup_user_content
from schemas import Activity, ReflectionResponse, FollowupResponse, AnswerPair
logger = logging.getLogger(__name__)

FALLBACK = ReflectionResponse(
    patterns=["We couldn't process your input right now, so here's a general reflection."],
    triggers=[],
    reflections=[
        "In the moments you reached for your phone today, what were you mostly feeling?",
        "How did the short screen-free moments feel to you?",
    ],
    not_inferred="",
)


async def generate_reflection(activities: list[Activity], day_context: str) -> ReflectionResponse:
    settings = get_settings()

    # Layer 1: deterministic crisis check - do not call Gemini at all.
    if contains_crisis_signal(day_context, *(a.details for a in activities)):
        logger.info("Crisis signal detected (reflect) - returning safe response")
        return CRISIS_REFLECTION

    if not settings.gemini_api_key:
        logger.warning("GEMINI_API_KEY empty - returning fallback")
        return FALLBACK

    user_content = build_user_content(activities, day_context)

    # Build the client per request: construction is network-free, and a global
    # singleton binds the httpx connection pool to the first call's event loop
    # and then breaks on later loops.
    client = genai.Client(api_key=settings.gemini_api_key)

    try:
        response = await client.aio.models.generate_content(
            model=settings.gemini_model,
            contents=user_content,
            config=types.GenerateContentConfig(
                system_instruction=SYSTEM_PROMPT,
                response_mime_type="application/json",
                response_schema=ReflectionResponse,
                temperature=0.7,
                max_output_tokens=1024,
            ),
        )
        if isinstance(response.parsed, ReflectionResponse):
            return response.parsed
        return ReflectionResponse.model_validate(json.loads(response.text))
    except Exception:
        logger.exception("Gemini reflection failed - returning fallback")
        return FALLBACK


FOLLOWUP_FALLBACK = FollowupResponse(
    mirror=["We hit a small problem processing your input, but we want you to know what you shared matters."],
    closing_question="Was there anything you noticed about yourself today?",
)


async def generate_followup(activities: list[Activity], day_context: str, answers: list[AnswerPair]) -> FollowupResponse:
    settings = get_settings()

    # Layer 1: deterministic crisis check - also scan the answers.
    if contains_crisis_signal(day_context, *(a.answer for a in answers)):
        logger.info("Crisis signal detected (followup) - returning safe response")
        return CRISIS_FOLLOWUP

    if not settings.gemini_api_key:
        logger.warning("GEMINI_API_KEY empty - returning followup fallback")
        return FOLLOWUP_FALLBACK

    user_content = build_followup_user_content(activities, day_context, answers)
    client = genai.Client(api_key=settings.gemini_api_key)

    try:
        response = await client.aio.models.generate_content(
            model=settings.gemini_model,
            contents=user_content,
            config=types.GenerateContentConfig(
                system_instruction=FOLLOWUP_SYSTEM_PROMPT,
                response_mime_type="application/json",
                response_schema=FollowupResponse,
                temperature=0.7,
                max_output_tokens=512,
            ),
        )
        if isinstance(response.parsed, FollowupResponse):
            return response.parsed
        return FollowupResponse.model_validate(json.loads(response.text))
    except Exception:
        logger.exception("Gemini followup failed - returning fallback")
        return FOLLOWUP_FALLBACK
