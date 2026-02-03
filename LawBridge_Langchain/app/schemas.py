from pydantic import BaseModel

class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    bot: str
    llm: str
    model: str
    scope: str
    query: str
    reply: dict
