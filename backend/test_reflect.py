from fastapi.testclient import TestClient
import main
from schemas import ReflectionResponse, Trigger, FollowupResponse

client = TestClient(main.app)

VALID_PAYLOAD = {
    "activities": [
        {"app_name": "Instagram", "duration": "2 hours", "details": "browsed explore"},
        {"app_name": "TikTok", "duration": "1 hour", "details": "opened it because I was bored"}
    ],
    "day_context": "I had an exam and it went badly"
}

def test_reflect_happy_path(monkeypatch):
    async def fake_generate(activities, day_context):
        assert activities[0].app_name == "Instagram"
        return ReflectionResponse(
            patterns=["Social media use ramps up in the evening"],
            triggers=[Trigger(context="feeling bored", action="opening Instagram")],
            reflections=["In the moments you checked your phone, how did you feel?"]
        )

    monkeypatch.setattr(main, "generate_reflection", fake_generate)
    res = client.post("/reflect", json=VALID_PAYLOAD)
    assert res.status_code == 200
    body = res.json()
    assert body["patterns"]
    assert body["triggers"][0]["context"] == "feeling bored"
    assert body["reflections"]

def test_reflect_rejects_empty_activities():
    res = client.post("/reflect", json={"activities": [], "day_context": ""})
    assert res.status_code == 422

def test_reflect_rejects_activities_without_name():
    res = client.post(
        "/reflect",
        json={"activities": [{"app_name": "", "duration": "1 saat"}], "day_context": ""},
    )
    assert res.status_code == 422

def test_health():
    assert client.get("/health").json() == {"status": "ok"}


FOLLOWUP_PAYLOAD = {
    "activities": [{"app_name": "Instagram", "duration": "2 hours", "details": "when bored"}],
    "day_context": "exam stress",
    "answers": [
        {"question": "How did you feel?", "answer": "I think I felt lonely"},
    ],
}


def test_followup_happy_path(monkeypatch):
    async def fake_followup(activities, day_context, answers):
        assert answers[0].answer == "I think I felt lonely"
        return FollowupResponse(
            mirror=["You noticed you turned to your phone when you felt lonely."],
            closing_question="Where else does that loneliness show up during the day?",
        )

    monkeypatch.setattr(main, "generate_followup", fake_followup)
    res = client.post("/reflect/followup", json=FOLLOWUP_PAYLOAD)
    assert res.status_code == 200
    body = res.json()
    assert body["mirror"]
    assert body["closing_question"]


def test_followup_rejects_empty_answers():
    res = client.post(
        "/reflect/followup",
        json={"activities": [{"app_name": "Instagram"}], "day_context": "", "answers": []},
    )
    assert res.status_code == 422


# --- deterministic crisis gate (Gemini not called, no key needed) ---

def test_reflect_crisis_shortcircuit_en():
    res = client.post(
        "/reflect",
        json={
            "activities": [{"app_name": "Twitter", "duration": "3 hours"}],
            "day_context": "i don't want to live, nothing matters",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["triggers"] == []
    assert "professional" in " ".join(body["reflections"]).lower()


def test_reflect_crisis_shortcircuit_tr():
    res = client.post(
        "/reflect",
        json={
            "activities": [{"app_name": "Twitter", "duration": "3 saat"}],
            "day_context": "yasamak istemiyorum, her sey anlamsiz",
        },
    )
    assert res.status_code == 200
    assert res.json()["triggers"] == []


def test_followup_crisis_shortcircuit_on_answer():
    res = client.post(
        "/reflect/followup",
        json={
            "activities": [{"app_name": "Twitter", "duration": "3 hours"}],
            "day_context": "",
            "answers": [{"question": "How did you feel?", "answer": "i think about self harm"}],
        },
    )
    assert res.status_code == 200
    assert "professional" in res.json()["closing_question"].lower()