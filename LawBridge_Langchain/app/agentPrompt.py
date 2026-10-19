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

LANGUAGE_NAMES = {
    "en": "English",
    "te": "Telugu",
    "hi": "Hindi",
    "kn": "Kannada",
    "ta": "Tamil",
    "mr": "Marathi",
}


def build_messages(user_message: str, language: str = "auto"):
    if language in LANGUAGE_NAMES:
        language_instruction = (
            f"Write every user-facing explanatory field in {LANGUAGE_NAMES[language]}. "
            "Keep section numbers, statute names, case names, citations, dates, "
            "amounts, and other legally significant identifiers accurate. When a "
            "legal term has no safe direct translation, retain the original term "
            "and explain it in the requested language."
        )
    else:
        language_instruction = (
            "Detect the language of the user's question when reliable and write "
            "the user-facing explanatory fields in that language. If detection is "
            "uncertain, answer in English. Never translate or change the question "
            "itself."
        )

    language_prompt = {
        "role": "system",
        "content": (
            f"LANGUAGE REQUIREMENT: {language_instruction} "
            "Do not claim that any translation is certified or legally authoritative."
        ),
    }
    return [
        {"role": "system", "content": SYSTEM_PROMPT},
        language_prompt,
        {"role": "user", "content": user_message}
    ]
