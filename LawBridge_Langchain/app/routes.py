from fastapi import APIRouter, HTTPException

from app.schemas import ChatRequest, ChatResponse
from app.bot1 import Bot1Service

router = APIRouter()

@router.post("/bot1", response_model=ChatResponse)
def bot1_chat(req: ChatRequest):

    result = Bot1Service.run(req.message)

    if "error" in result:
        raise HTTPException(status_code=500, detail=result)

    return result
