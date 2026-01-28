import os
import json
import requests
from flask import Blueprint, request, jsonify

# ========================
# Blueprint
# ========================

bot1_bp = Blueprint("bot1", __name__)

# ========================
# OpenRouter Config
# ========================

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

# ========================
# SYSTEM PROMPT
# (Keep rules strict but concise)
# ========================

SYSTEM_PROMPT = """
You are an advanced Indian Legal Knowledge Assistant.

CRITICAL OUTPUT RULES:
- Return ONLY valid JSON.
- No markdown, no explanations outside JSON.
- JSON must strictly follow the provided schema.
- No field may be omitted.

LEGAL RULES:
1. Definition + punishment must always be paired.
2. Include aggravated offences automatically.
3. BailInformation is mandatory.
4. If ANY offence is non-bailable → caseNature = "Non-Bailable"
5. Always include:
   - CrPC 437
   - CrPC 439
6. Rights of accused must include:
   - Article 20(3)
   - Article 21
   - Article 22(1)

OUTPUT SCHEMA:
{
  "title": "",
  "primaryOffences": [
    {
      "crime": "",
      "act": "",
      "definition": "",
      "sections": [
        {
          "section": "",
          "heading": "",
          "description": ""
        }
      ],
      "punishment": {
        "minimum": "",
        "maximum": "",
        "fine": ""
      }
    }
  ],
  "combinedAnalysis": {
    "applicable": false,
    "description": "",
    "additionalSections": [],
    "overallPunishment": ""
  },
  "bailInformation": {
    "caseNature": "",
    "reason": "",
    "offenceWiseStatus": [
      {
        "section": "",
        "crime": "",
        "bailStatus": ""
      }
    ],
    "crpcProvisions": [
      {
        "section": "",
        "description": ""
      }
    ],
    "rightsOfAccused": []
  },
  "references": [
    {
      "label": "India Code",
      "url": ""
    }
  ],
  "simpleExplanation": ""
}
"""

# ========================
# JSON SAFE LOADER
# ========================

def safe_json_load(text: str):
    """
    Attempts strict JSON parsing.
    If failed, tries to extract the first valid JSON object.
    """
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        start = text.find("{")
        end = text.rfind("}") + 1
        if start != -1 and end != -1:
            return json.loads(text[start:end])
        raise

# ========================
# BOT 1 ROUTE
# ========================

@bot1_bp.route("/bot1", methods=["POST"])
def bot1_chat():
    data = request.get_json(silent=True) or {}
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"error": "Message is required"}), 400

    if not OPENROUTER_API_KEY:
        return jsonify({"error": "OPENROUTER_API_KEY not loaded"}), 500

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
        "HTTP-Referer": "http://localhost",
        "X-Title": "LawBridge AI"
    }

    payload = {
        # ✅ STRONG JSON-COMPLIANT MODEL
        "model": "openai/gpt-4o-mini",
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_message}
        ],
        # ✅ Deterministic output
        "temperature": 0,
        # ✅ FORCE JSON OUTPUT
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

        response.raise_for_status()

        raw_reply = response.json()["choices"][0]["message"]["content"]

        # ========================
        # HARD JSON VALIDATION
        # ========================

        try:
            structured_reply = safe_json_load(raw_reply)
        except Exception:
            return jsonify({
                "error": "LLM returned invalid JSON",
                "raw_response": raw_reply
            }), 500

        return jsonify({
            "bot": "Legal Knowledge Assistant",
            "llm": "openrouter",
            "model": "gpt-4o-mini",
            "scope": "India only",
            "query": user_message,
            "reply": structured_reply
        }), 200

    except requests.exceptions.RequestException as e:
        return jsonify({
            "error": "LLM request failed",
            "details": str(e)
        }), 500
