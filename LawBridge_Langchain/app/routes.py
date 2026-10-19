from fastapi import APIRouter, HTTPException
from app.schemas import ChatRequest, ChatResponse
from app.bot1 import Bot1Service
from app.database import get_db

router = APIRouter()


@router.post("/bot1", response_model=ChatResponse)
def bot1_chat(req: ChatRequest):

    result = Bot1Service.run(req.message, req.language)

    if "error" in result:
        raise HTTPException(status_code=500, detail=result)

    return result


@router.get("/history")
def get_history():

    db = get_db()
    collection = db["chat_history"]

    history = list(
        collection.find({}, {"_id": 0})
        .sort("timestamp", -1)
    )

    return history
