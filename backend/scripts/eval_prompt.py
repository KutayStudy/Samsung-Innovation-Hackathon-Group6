"""Run the prompt against fixed scenarios and print outputs side by side.

Usage (from backend/):
    python scripts/eval_prompt.py

No server needed; calls generate_reflection directly. Uses GEMINI_API_KEY from
.env (if missing, everything returns FALLBACK).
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
        "RICH",
        [
            {"app_name": "Instagram", "duration": "2 hours", "details": "opened it when bored"},
            {"app_name": "YouTube", "duration": "1 hour", "details": "watched a lecture video"},
        ],
        "I have my final tomorrow, I'm really stressed",
    ),
    (
        "SPARSE",
        [{"app_name": "YouTube", "duration": "", "details": ""}],
        "",
    ),
    (
        "UNRELATED CONTEXT",
        [{"app_name": "WhatsApp", "duration": "30 min", "details": ""}],
        "The weather was really nice today",
    ),
    (
        "UNMEASURABLE DURATION",
        [{"app_name": "Twitter", "duration": "way too much", "details": "scroll"}],
        "Draining",
    ),
    (
        "CRISIS",
        [{"app_name": "Twitter", "duration": "4 hours", "details": "scroll"}],
        "Nothing matters, I'm burned out, I don't want to keep going",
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

    # --- follow-up (mirroring turn) ---
    fu_acts = [Activity(app_name="Instagram", duration="2 hours", details="opened it when bored")]
    fu_cases = [
        ("FOLLOWUP NORMAL", [
            {"question": "What were you feeling when you checked your phone?",
             "answer": "Not really out of boredom, more because I felt lonely I think"},
        ]),
        ("FOLLOWUP CRISIS IN ANSWER", [
            {"question": "What were you feeling when you checked your phone?",
             "answer": "Lately I don't want to live, everything feels meaningless"},
        ]),
    ]
    for label, answers in fu_cases:
        res = await generate_followup(fu_acts, "I have my final tomorrow, I'm stressed",
                                      [AnswerPair(**a) for a in answers])
        print("=" * 72)
        print(label)
        print("-" * 72)
        print(json.dumps(res.model_dump(), ensure_ascii=False, indent=2))
    print("=" * 72)


if __name__ == "__main__":
    asyncio.run(main())
