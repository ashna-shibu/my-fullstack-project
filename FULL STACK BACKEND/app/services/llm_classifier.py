from groq import Groq
from app.core.config import settings
import json

client = Groq(api_key=settings.GROQ_API_KEY)


def classify_ticket(subject: str, description: str, file_text: str = "") -> dict:
    prompt = f"""
You are an IT helpdesk classifier.

Classify the ticket using:
- subject
- description
- attached file content (if available)

Return JSON only in this format:
{{
  "request_type": "IT | HR | Facilities",
  "priority": "HIGH | MEDIUM | LOW"
}}

Subject:
{subject}

Description:
{description}

File Content:
{file_text}
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[{"role": "user", "content": prompt}],
            temperature=0
        )

        return json.loads(response.choices[0].message.content)

    except Exception:
        return {
            "request_type": "IT",
            "priority": "LOW"
        }
