# from groq import Groq
# from app.core.config import settings

# client = Groq(api_key=settings.GROQ_API_KEY)


# def generate_summary(text: str) -> str:
#     """
#     Agentic AI: summarize uploaded content for agents
#     """

#     prompt = f"""
# Summarize the following content clearly for a support agent.
# Focus on the main issue, key facts, and actionable details.

# Content:
# {text}
# """

#     try:
#         response = client.chat.completions.create(
#             model="llama-3.1-8b-instant",   # ✅ updated model
#             messages=[
#                 {"role": "system", "content": "You are a helpful support assistant."},
#                 {"role": "user", "content": prompt}
#             ],
#             temperature=0.3
#         )

#         return response.choices[0].message.content.strip()

#     except Exception:
#         return "Summary temporarily unavailable."


from groq import Groq
from app.core.config import settings

client = Groq(api_key=settings.GROQ_API_KEY)


def generate_summary(text: str) -> str:
    """
    Agentic AI: summarize uploaded content for agents
    Returns a clean 2-line summary without markdown.
    """

    prompt = f"""
Summarize the following support document in EXACTLY TWO LINES.

Rules:
- Do NOT use bullet points
- Do NOT use symbols like *, #, or -
- Do NOT use markdown formatting
- Use plain text only
- First line: main issue
- Second line: action required

Content:
{text}
"""

    try:
        response = client.chat.completions.create(
            model="llama-3.1-8b-instant",
            messages=[
                {"role": "system", "content": "You are a support assistant."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.2
        )

        return response.choices[0].message.content.strip()

    except Exception:
        return "Summary temporarily unavailable."
