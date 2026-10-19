import traceback
import os
from urllib import response
import requests
from dotenv import load_dotenv

from app.database import get_db
from app.models import chat_record
from app.agentPrompt import build_messages
from app.utils import safe_json_load

load_dotenv()

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"


class Bot1Service:

    @staticmethod
    def run(user_message: str, language: str = "auto"):

        if not OPENROUTER_API_KEY:
            return {"error": "OPENROUTER_API_KEY not loaded"}

        headers = {
            "Authorization": f"Bearer {OPENROUTER_API_KEY}",
            "Content-Type": "application/json",
            "HTTP-Referer": "http://localhost",
            "X-Title": "LawBridge AI"
        }

        payload = {
        "model": "openai/gpt-4o-mini",
        "messages": build_messages(user_message, language),
        "temperature": 0,
        "max_tokens": 1024,   # <-- explicitly cap it, well under your ~3493 budget
        "response_format": {
            "type": "json_object"
        }
    }
       
        try:
            response = requests.post(
                OPENROUTER_URL,
                headers=headers,
                json=payload,
                timeout=30
            )

            print("=" * 60)
            print("Status Code:", response.status_code)
            print("Response Body:")
            print(response.text)
            print("=" * 60)

            response.raise_for_status()

            raw_reply = response.json()["choices"][0]["message"]["content"]

            structured_reply = safe_json_load(raw_reply)

            # -------- SAVE TO MONGODB --------
            db = get_db()
            collection = db["chat_history"]

            record = chat_record(user_message, structured_reply)
            collection.insert_one(record)
            # --------------------------------

            return {
                "bot": "Legal Knowledge Assistant",
                "llm": "openrouter",
                "model": "gpt-4o-mini",
                "scope": "India only",
                "query": user_message,
                "reply": structured_reply
            }

        except Exception as e:
            traceback.print_exc()
            return {
                "error": "LLM request failed",
                "details": str(e)
            }
