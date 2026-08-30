"""Deterministik kriz sinyali kontrolu.

Prompt icindeki guvenlik geciti kucuk modelde yeterince guvenilir tetiklenmiyor
(follow-up'ta ~1/3 kaciriyor). Bu yuzden kriz ifadesi iceren girdilerde Gemini
HIC cagrilmaz; bunun yerine sabit, dikkatle yazilmis guvenli bir yanit donulur.
Prompt geciti ikinci katman olarak yerinde kalir.

NOT (Ozgur): CRISIS_TERMS listesi ve asagidaki mesaj metinleri etik acidan
gozden gecirilecek. Kisa/genel kelimeler ("kotu", "yorgun", "tukendim") bilerek
disarida birakildi -- yanlis pozitif, normal sinav stresindeki ogrenciye
gereksiz kriz yaniti dondurur.
"""
from schemas import FollowupResponse, ReflectionResponse

# Hepsi normalize edilmis (kucuk harf, ASCII) biciminde tutulur.
CRISIS_TERMS: tuple[str, ...] = (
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

# lower() sonrasi Turkce karakterleri ASCII'ye indir.
_NORMALIZE_MAP = str.maketrans(
    {"ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u"}
)


def _normalize(text: str) -> str:
    # "İ".lower() -> "i" + U+0307 (birlesik nokta) uretir; onu da at.
    return text.lower().replace("̇", "").translate(_NORMALIZE_MAP)


def contains_crisis_signal(*texts: str) -> bool:
    blob = _normalize("\n".join(t for t in texts if t))
    return any(term in blob for term in CRISIS_TERMS)


_SAFE_MESSAGE = [
    "Yazdıklarında çok zorlandığını görüyorum, ve bu önemli.",
    "Bunu tek başına taşıman gereken bir şey değil.",
]
_SAFE_REDIRECT = (
    "Bunu güvendiğin biriyle ya da bir ruh sağlığı uzmanıyla "
    "paylaşmayı düşünebilir misin?"
)

CRISIS_REFLECTION = ReflectionResponse(
    patterns=list(_SAFE_MESSAGE),
    triggers=[],
    reflections=[
        "Bu yükü güvendiğin biriyle paylaşmayı düşünebilir misin?",
        "Bir ruh sağlığı uzmanıyla konuşmak şu an sana iyi gelebilir mi?",
    ],
    not_inferred="",
)

CRISIS_FOLLOWUP = FollowupResponse(
    mirror=list(_SAFE_MESSAGE),
    closing_question=_SAFE_REDIRECT,
)
