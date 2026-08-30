from pydantic import BaseModel, Field, model_validator

class Activity(BaseModel):
    app_name: str = Field(default="", max_length=120)
    duration: str = Field(default="", max_length=120)
    details: str = Field(default="", max_length=1000)

class ReflectRequest(BaseModel):
    activities: list[Activity] = Field(min_length=1)
    day_context: str = Field(default="", max_length=4000)
    
    @model_validator(mode="after")
    def _require_named_activity(self) -> "ReflectRequest":
        if not any(a.app_name.strip() for a in self.activities):
            raise ValueError("en az bir aktivitede uygulama adi olmali")
        return self

class Trigger(BaseModel):
    context: str
    action: str

class ReflectionResponse(BaseModel):
    patterns: list[str]
    triggers: list[Trigger]
    reflections: list[str]
    # What the model deliberately did not assume because it wasn't in the data;
    # may be empty.
    not_inferred: str = ""

class AnswerPair(BaseModel):
    question: str = Field(max_length=500)
    answer: str = Field(max_length=2000)

class FollowupRequest(BaseModel):
    activities: list[Activity] = Field(min_length=1)
    day_context: str = Field(default="", max_length=4000)
    answers: list[AnswerPair] = Field(min_length=1)

class FollowupResponse(BaseModel):
    mirror: list[str]
    closing_question: str = ""