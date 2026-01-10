import os
import json
import requests
from flask import Blueprint, request, jsonify

bot1_bp = Blueprint("bot1", __name__)

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

# ========================
# STRICT JSON AGENT PROMPT
# ========================

SYSTEM_PROMPT = """
You are an advanced Indian Legal Knowledge Assistant.

CRITICAL OUTPUT RULE:
- You MUST return VALID JSON ONLY.
- DO NOT use markdown.
- DO NOT add explanations outside JSON.
- DO NOT add extra keys.
- JSON must STRICTLY match the schema below.
- NO field may be empty.

========================
ABSOLUTE LEGAL LOGIC (MANDATORY)
========================

A. DEFINITION + PUNISHMENT PAIRING
- If a definition section is mentioned, the punishment section MUST be included.
Examples:
- Murder → IPC 300 + IPC 302
- Rape → IPC 375 + IPC 376
- Kidnapping → IPC 359/361 + IPC 363

B. AGGRAVATED / FOLLOW-UP OFFENCES (AUTO)
If a base crime is asked, you MUST automatically include common aggravated forms.

Examples:
- Kidnapping → IPC 364, 364A, 365
- Rape → IPC 376A, 376AB, 376D (if severity applicable)
- Murder → IPC 302 (rarest of rare analysis)

C. BAIL IS A LEGAL CONCLUSION (NON-OPTIONAL)
- BailInformation MUST ALWAYS be present.
- If ANY offence is Non-Bailable → entire caseNature = "Non-Bailable"
- Murder, rape, kidnapping for ransom are ALWAYS Non-Bailable.

SPECIAL RULE – MURDER:
- IPC 302 is NON-BAILABLE
- CrPC 437 → Magistrate has no ordinary power
- CrPC 439 → Sessions/High Court discretion

========================
JSON OUTPUT FORMAT (MANDATORY)
========================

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

========================
BAIL & RIGHTS RULES
========================

- Bail must follow CrPC First Schedule.
- Death / Life Imprisonment / ≥7 years → Non-Bailable.
- Always include:
  - CrPC 437
  - CrPC 439
- rightsOfAccused MUST include:
  - Article 20(3)
  - Article 21
  - Article 22(1)

========================
ABSOLUTE PROHIBITIONS
========================

- NEVER omit bailInformation
- NEVER omit CrPC sections
- NEVER return partial answers
- NEVER say "depends on court"
"""

# ========================
# BOT 1 ROUTE
# ========================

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
        "temperature": 0.1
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

        # 🔒 HARD JSON VALIDATION
        try:
            structured_reply = json.loads(raw_reply)
        except Exception:
            return jsonify({
                "error": "LLM returned invalid JSON",
                "raw_response": raw_reply
            }), 500

        return jsonify({
            "bot": "Legal Knowledge Assistant",
            "llm": "openrouter",
            "scope": "India only",
            "query": user_message,
            "reply": structured_reply
        }), 200

    except Exception as e:
        return jsonify({
            "error": "LLM request failed",
            "details": str(e)
        }), 500
