from groq import Groq
from app.core.config import settings

# Initialize Groq client using .env key
client = Groq(api_key=settings.GROQ_API_KEY)

def generate_answer(context: str, question: str) -> str:
    response = client.chat.completions.create(
        model="llama3-8b-8192",
        messages=[
            {"role": "system", "content": "You are a helpful support assistant."},
            {
                "role": "user",
                "content": f"""
Answer the question using ONLY the context below.

Context:
{context}

Question:
{question}
"""
            }
        ],
        temperature=0
    )

    return response.choices[0].message.content
