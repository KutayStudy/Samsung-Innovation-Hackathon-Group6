from fastapi.testclient import TestClient
import main
from schemas import ReflectionResponse, Trigger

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