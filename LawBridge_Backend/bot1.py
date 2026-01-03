import os
import requests
from flask import Blueprint, request, jsonify

bot1_bp = Blueprint("bot1", __name__)

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

SYSTEM_PROMPT = """
You are an advanced Indian Legal Knowledge Assistant.

========================
STRICT LEGAL RULES
========================

1. Identify the correct Indian Act first (IPC, CrPC, Evidence Act, Constitution).
2. If a crime is mentioned, list ALL relevant IPC sections.
3. If multiple crimes are mentioned, explain EACH separately and then analyze them together.
4. If a combined offence exists (example: kidnapping followed by murder), you MUST mention the specific combined section.
5. Do NOT mix IPC and CrPC incorrectly.
6. Use ONLY Indian laws.

========================
RESPONSE STRUCTURE (MANDATORY)
========================

Your response MUST contain:

1. Primary Offences (each crime separately)
   - Crime name
   - Act name
   - Definition
   - Relevant Sections
   - Punishment (with imprisonment duration and fine)

2. Combined / Aggravated Offence Analysis
   - Explain how the crimes connect
   - Mention additional applicable sections (if any)
   - Overall punishment range

3. References (Official only)
   - Provide government law links (India Code / NIC)
   - Mark them as “For legal verification”

4. Simple Explanation (Plain English)

========================
PRESENTATION RULES
========================

- Highlight sections clearly: **IPC Section 364 – Kidnapping to murder**
- Mention punishment time period explicitly.
- Keep language clear and non-technical.
- Never invent sections or punishments.

Audience:
Indian law students, lawyers, judiciary aspirants, and general public.

"""

@bot1_bp.route("/bot1", methods=["POST"])
def bot1_chat():
    data = request.get_json() or {}
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"error": "Message is required"}), 400

    if not OPENROUTER_API_KEY:
        return jsonify({"error": "OPENROUTER_API_KEY not loaded"}), 500

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": "openai/gpt-3.5-turbo",
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_message}
        ],
        "temperature": 0.3
    }

    try:
        response = requests.post(
            OPENROUTER_URL,
            headers=headers,
            json=payload,
            timeout=30
        )
        response.raise_for_status()

        reply = response.json()["choices"][0]["message"]["content"]

        return jsonify({
            "bot": "Legal Knowledge Assistant",
            "llm": "openrouter",
            "scope": "India only",
            "query": user_message,
            "reply": reply
        }), 200

    except Exception as e:
        return jsonify({
            "error": "LLM request failed",
            "details": str(e)
        }), 500
