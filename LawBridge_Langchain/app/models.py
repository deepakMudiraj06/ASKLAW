from datetime import datetime

def chat_record(user_message, bot_reply):

    return {
        "user_message": user_message,
        "bot_reply": bot_reply,
        "timestamp": datetime.utcnow()
    }
