from typing import Literal

from pydantic import BaseModel, Field

class ChatRequest(BaseModel):
    message: str
    language: Literal["auto", "en", "te", "hi", "kn", "ta", "mr"] = Field(
        default="auto"
    )

class ChatResponse(BaseModel):
    bot: str
    llm: str
    model: str
    scope: str
    query: str
    reply: dict
