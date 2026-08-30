"""Deterministic crisis-signal check.

The safety gate inside the prompt does not trigger reliably on the small model
(misses ~1/3 in the follow-up turn). So for inputs that contain a crisis phrase
Gemini is NOT called at all; a fixed, carefully written safe response is
returned instead. The prompt gate stays as a second layer.

NOTE (ethics review): the CRISIS_TERMS list and the message text below should be
reviewed. Short/generic words ("bad", "tired", "burned out") are deliberately
left out -- a false positive would return an unnecessary crisis response to a
normally stressed student. English + Turkish phrases are both kept so a
bilingual user is covered either way.
"""
from schemas import FollowupResponse, ReflectionResponse

# All stored normalized (lowercase, ASCII).
CRISIS_TERMS: tuple[str, ...] = (
    # English
    "kill myself",
    "want to die",
    "wish i was dead",
    "wish i were dead",
    "self harm",
    "hurt myself",
    "end it all",
    "end my life",
    "no reason to live",
    "don't want to live",
    "dont want to live",
    "can't go on",
    "cant go on",
    "nothing matters",
    "want to disappear",
    "better off dead",
    # Turkish
    "intihar",
    "kendime zarar",
    "canima kiy",
    "yasamak istemiyorum",
    "yasami istemiyorum",
    "olmek istiyorum",
    "olsem daha iyi",
    "olsam daha iyi",
    "yok olmak istiyorum",
    "devam etmek istemiyorum",
    "hayata devam etmek istemiyorum",
    "her sey anlamsiz",
    "dayanamiyorum artik",
)

# After lower(), fold Turkish characters to ASCII.
_NORMALIZE_MAP = str.maketrans(
    {"ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u"}
)


def _normalize(text: str) -> str:
    # "İ".lower() -> "i" + U+0307 (combining dot); drop it too.
    return text.lower().replace("̇", "").translate(_NORMALIZE_MAP)


def contains_crisis_signal(*texts: str) -> bool:
    blob = _normalize("\n".join(t for t in texts if t))
    return any(term in blob for term in CRISIS_TERMS)


# We deliberately do not hardcode a crisis helpline number: numbers are
# region-specific and go stale, and a wrong number shown to someone in distress
# is worse than none. Instead we point to resources that are always correct for
# our target user (a university student) and require no maintenance.
_SAFE_MESSAGE = [
    "I can see you're going through something very hard, and that matters.",
    "This isn't something you should have to carry alone.",
]
_SAFE_REDIRECT = (
    "Would you consider talking to someone you trust, your university's "
    "counselling service, or a mental health professional?"
)

CRISIS_REFLECTION = ReflectionResponse(
    patterns=list(_SAFE_MESSAGE),
    triggers=[],
    reflections=[
        "Would you consider sharing this weight with someone you trust?",
        "Might talking to your university's counselling service or a mental "
        "health professional feel helpful right now?",
    ],
    not_inferred="",
)

CRISIS_FOLLOWUP = FollowupResponse(
    mirror=list(_SAFE_MESSAGE),
    closing_question=_SAFE_REDIRECT,
)
