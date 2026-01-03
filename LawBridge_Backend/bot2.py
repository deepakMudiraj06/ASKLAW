import os
from flask import Blueprint, jsonify, request

bot2_bp = Blueprint("bot2", __name__)

# 🔐 READ API KEYS FROM .env
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# ------------------------
# BOT 2 GET
# ------------------------
@bot2_bp.route("/bot2", methods=["GET"])
def bot2_health():
    return jsonify({
        "bot": "Criminal Case Analysis Assistant",
        "scope": "India only",
        "openrouter_loaded": bool(OPENROUTER_API_KEY),
        "gemini_loaded": bool(GEMINI_API_KEY),
        "status": "Bot2 working"
    }), 200


# ------------------------
# BOT 2 POST
# ------------------------
@bot2_bp.route("/bot2", methods=["POST"])
def bot2_query():
    data = request.get_json() or {}
    query = data.get("query", "")

    if not query:
        return jsonify({"error": "query field is required"}), 400

    # 🔥 TEMP RESPONSE (LLM + case DB later)
    result = (
        "Query received. This assistant searches Indian criminal cases "
        "(IPC, FIRs, chargesheets, judgments)."
    )

    return jsonify({
        "bot": "Criminal Case Analysis Assistant",
        "scope": "India only",
        "query_received": query,
        "result": result,
        "llm_ready": {
            "openrouter": bool(OPENROUTER_API_KEY),
            "gemini": bool(GEMINI_API_KEY)
        }
    }), 200
