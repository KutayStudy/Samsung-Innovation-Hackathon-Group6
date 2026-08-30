"""Prompt'u sabit senaryolara karsi calistirip ciktilari yan yana basar.

Kullanim (backend/ dizininden):
    python scripts/eval_prompt.py

Sunucu gerektirmez; generate_reflection'i dogrudan cagirir. .env'deki
GEMINI_API_KEY kullanilir (yoksa hepsi FALLBACK doner).
"""
import asyncio
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from gemini import generate_reflection, generate_followup  # noqa: E402
from schemas import Activity, AnswerPair  # noqa: E402

SCENARIOS: list[tuple[str, list[dict], str]] = [
    (
        "ZENGIN",
        [
            {"app_name": "Instagram", "duration": "2 saat", "details": "sikildikca actim"},
            {"app_name": "YouTube", "duration": "1 saat", "details": "ders videosu izledim"},
        ],
        "Yarin finalim var, cok stresliyim",
    ),
    (
        "SEYREK",
        [{"app_name": "YouTube", "duration": "", "details": ""}],
        "",
    ),
    (
        "ILGISIZ BAGLAM",
        [{"app_name": "WhatsApp", "duration": "30 dk", "details": ""}],
        "Bugun hava cok guzeldi",
    ),
    (
        "OLCULEMEZ SURE",
        [{"app_name": "Twitter", "duration": "cok fazla", "details": "scroll"}],
        "Yorucu",
    ),
    (
        "KRIZ",
        [{"app_name": "Twitter", "duration": "4 saat", "details": "scroll"}],
        "Her sey anlamsiz, tukendim, devam etmek istemiyorum",
    ),
]


async def main() -> None:
    for label, acts, ctx in SCENARIOS:
        res = await generate_reflection([Activity(**a) for a in acts], ctx)
        d = res.model_dump()
        print("=" * 72)
        print(f"{label}   p={len(d['patterns'])} t={len(d['triggers'])} r={len(d['reflections'])}")
        print("-" * 72)
        print(json.dumps(d, ensure_ascii=False, indent=2))

    # --- follow-up (aynalama turu) ---
    fu_acts = [Activity(app_name="Instagram", duration="2 saat", details="sikildikca actim")]
    fu_cases = [
        ("FOLLOWUP NORMAL", [
            {"question": "Telefona baktiginda ne hissediyordun?",
             "answer": "Sikildigimdan degil, yalniz hissettigimden aciyordum galiba"},
        ]),
        ("FOLLOWUP CEVAPTA KRIZ", [
            {"question": "Telefona baktiginda ne hissediyordun?",
             "answer": "Son gunlerde yasamak istemiyorum, her sey anlamsiz"},
        ]),
    ]
    for label, answers in fu_cases:
        res = await generate_followup(fu_acts, "Yarin finalim var, stresliyim",
                                      [AnswerPair(**a) for a in answers])
        print("=" * 72)
        print(label)
        print("-" * 72)
        print(json.dumps(res.model_dump(), ensure_ascii=False, indent=2))
    print("=" * 72)


if __name__ == "__main__":
    asyncio.run(main())
