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
    patterns=["Girdigin veriyi su an isleyemedik, bu yuzden genel bir yansima sunuyoruz."],
    triggers=[],
    reflections=[
        "Bugun telefona uzandigin anlarda cogunlukla ne hissediyordun?",
        "Ekrandan uzak kaldigin kisa anlar sana ne hissettirdi?"
    ],
    not_inferred=""
)

async def generate_reflection(activities: list[Activity], day_context: str) -> ReflectionResponse:
    settings = get_settings()

    # 1. katman: deterministik kriz kontrolu - Gemini'ye hic gitme.
    if contains_crisis_signal(day_context, *(a.details for a in activities)):
        logger.info("Kriz sinyali tespit edildi (reflect) - guvenli yanit donuluyor")
        return CRISIS_REFLECTION

    if not settings.gemini_api_key:
        logger.warning("GEMINI_API_KEY bos - fallback donuluyor")
        return FALLBACK

    user_content = build_user_content(activities, day_context)

    # Client'i her istekte kur: yapimi aginsizdir ve global singleton, httpx
    # baglanti havuzunu ilk cagrinin event loop'una baglayip sonraki loop'larda
    # patliyor.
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
        logger.exception("Gemini reflection basarisiz - fallback donuluyor")
        return FALLBACK

FOLLOWUP_FALLBACK = FollowupResponse(
    mirror=["Verilerini islerken ufak bir sorun yasadik ama duyduklarinin degerli oldugunu bilmeni isteriz."],
    closing_question="Bugun kendine dair fark ettigin bir sey oldu mu?"
)

async def generate_followup(activities: list[Activity], day_context: str, answers: list[AnswerPair]) -> FollowupResponse:
    settings = get_settings()

    # 1. katman: deterministik kriz kontrolu - cevaplarda da tara.
    if contains_crisis_signal(day_context, *(a.answer for a in answers)):
        logger.info("Kriz sinyali tespit edildi (followup) - guvenli yanit donuluyor")
        return CRISIS_FOLLOWUP

    if not settings.gemini_api_key:
        logger.warning("GEMINI_API_KEY bos - followup fallback donuluyor")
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
        logger.exception("Gemini followup basarisiz - fallback donuluyor")
        return FOLLOWUP_FALLBACK
