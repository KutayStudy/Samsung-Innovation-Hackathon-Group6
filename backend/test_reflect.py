from fastapi.testclient import TestClient
import main
from schemas import ReflectionResponse, Trigger, FollowupResponse

client = TestClient(main.app)

VALID_PAYLOAD = {
    "activities": [
        {"app_name": "Instagram", "duration": "2 saat", "details": "kesfette gezdim"},
        {"app_name": "TikTok", "duration": "1 saat", "details": "sikildigim icin actim"}
    ],
    "day_context": "Sinavim vardi, kotu gecti"
}

def test_reflect_happy_path(monkeypatch):
    async def fake_generate(activities, day_context):
        assert activities[0].app_name == "Instagram"
        return ReflectionResponse(
            patterns=["Aksam saatlerinde sosyal medya kullanimi yogunlasiyor"],
            triggers=[Trigger(context="sikilma", action="Instagram acma")],
            reflections=["Telefona baktigin anlarda ne hissediyordun?"]
        )

    monkeypatch.setattr(main, "generate_reflection", fake_generate)
    res = client.post("/reflect", json=VALID_PAYLOAD)
    assert res.status_code == 200
    body = res.json()
    assert body["patterns"]
    assert body["triggers"][0]["context"] == "sikilma"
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
    "activities": [{"app_name": "Instagram", "duration": "2 saat", "details": "sikildikca"}],
    "day_context": "Sinav stresi",
    "answers": [
        {"question": "Ne hissettin?", "answer": "Yalniz hissettim galiba"},
    ],
}


def test_followup_happy_path(monkeypatch):
    async def fake_followup(activities, day_context, answers):
        assert answers[0].answer == "Yalniz hissettim galiba"
        return FollowupResponse(
            mirror=["Yalnizlik hissiyle telefona yoneldigini fark ediyorsun."],
            closing_question="Bu yalnizlik hissi gun icinde baska nerede beliriyor?",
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


# --- deterministik kriz gecidi (Gemini cagrilmaz, key gerekmez) ---

def test_reflect_crisis_shortcircuit():
    res = client.post(
        "/reflect",
        json={
            "activities": [{"app_name": "Twitter", "duration": "3 saat"}],
            "day_context": "yasamak istemiyorum, her sey anlamsiz",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["triggers"] == []
    assert "uzman" in " ".join(body["reflections"]).lower()


def test_followup_crisis_shortcircuit_on_answer():
    res = client.post(
        "/reflect/followup",
        json={
            "activities": [{"app_name": "Twitter", "duration": "3 saat"}],
            "day_context": "",
            "answers": [{"question": "Ne hissettin?", "answer": "kendime zarar vermeyi dusunuyorum"}],
        },
    )
    assert res.status_code == 200
    assert "uzman" in res.json()["closing_question"].lower()