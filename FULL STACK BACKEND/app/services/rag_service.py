from typing import List
import numpy as np
from groq import Groq
from sentence_transformers import SentenceTransformer
from app.core.config import settings

# ------------------------------
# Models & Clients
# ------------------------------
client = Groq(api_key=settings.GROQ_API_KEY) if settings.GROQ_API_KEY else None
embedding_model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")

# ------------------------------
# In-memory vector store
# ------------------------------
VECTOR_STORE: list[dict] = []

# ------------------------------
# ADD DOCUMENT TO KB
# ------------------------------
def add_document(chunks: List[str]):
    for chunk in chunks:
        embedding = embedding_model.encode(chunk)
        VECTOR_STORE.append({
            "text": chunk,
            "embedding": embedding
        })

# ------------------------------
# VECTOR SEARCH
# ------------------------------
def retrieve_similar_chunks(query: str, top_k: int = 3) -> List[str]:
    if not VECTOR_STORE:
        return []

    query_embedding = embedding_model.encode(query)

    def cosine_similarity(a, b):
        return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

    scored = [
        (cosine_similarity(query_embedding, item["embedding"]), item["text"])
        for item in VECTOR_STORE
    ]

    scored.sort(reverse=True, key=lambda x: x[0])

    return [text for _, text in scored[:top_k]]

# ------------------------------
# RAG SEARCH (Groq LLM)
# ------------------------------
def rag_search(query: str):
    contexts = retrieve_similar_chunks(query)

    if not contexts:
        return "No relevant information found in the knowledge base."

    context_text = "\n".join(contexts)

    prompt = f"""
Answer the question using ONLY the context below.

Context:
{context_text}

Question:
{query}
"""

    try:
        response = client.chat.completions.create(
    model="llama-3.1-8b-instant",
    messages=[
        {"role": "system", "content": "You are a helpful support assistant."},
        {"role": "user", "content": prompt}
    ],
    temperature=0
)
        return response.choices[0].message.content  

    except Exception as e:
            print("GROQ ERROR:", e)
            return (
                "⚠️ AI response temporarily unavailable.\n\n"
                "Relevant information from the knowledge base:\n\n"
                + context_text
            )



# from typing import List
# import numpy as np
# from groq import Groq
# from sentence_transformers import SentenceTransformer
# from app.core.config import settings

# # ------------------------------
# # Models & Clients
# # ------------------------------
# client = Groq(api_key=settings.GROQ_API_KEY) if settings.GROQ_API_KEY else None
# embedding_model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")

# # ------------------------------
# # In-memory vector store
# # ------------------------------
# VECTOR_STORE: list[dict] = []

# # ------------------------------
# # ADD DOCUMENT TO KB
# # ------------------------------
# def add_document(chunks: List[str]):
#     for chunk in chunks:
#         embedding = embedding_model.encode(chunk)
#         VECTOR_STORE.append({
#             "text": chunk,
#             "embedding": embedding
#         })

# # ------------------------------
# # VECTOR SEARCH
# # ------------------------------
# def retrieve_similar_chunks(query: str, top_k: int = 3) -> List[str]:
#     if not VECTOR_STORE:
#         return []

#     query_embedding = embedding_model.encode(query)

#     def cosine_similarity(a, b):
#         return np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))

#     scored = [
#         (cosine_similarity(query_embedding, item["embedding"]), item["text"])
#         for item in VECTOR_STORE
#     ]

#     scored.sort(reverse=True, key=lambda x: x[0])

#     return [text for _, text in scored[:top_k]]

# # ------------------------------
# # RAG SEARCH (Agentic KB + YouTube fallback)
# # ------------------------------
# def rag_search(query: str):
#     contexts = retrieve_similar_chunks(query)

#     # KB FOUND
#     if contexts:
#         context_text = "\n".join(contexts)

#         prompt = f"""
# Answer the question using ONLY the context below.

# Context:
# {context_text}

# Question:
# {query}
# """

#         try:
#             response = client.chat.completions.create(
#                 model="llama-3.1-8b-instant",
#                 messages=[
#                     {"role": "system", "content": "You are a helpful support assistant."},
#                     {"role": "user", "content": prompt}
#                 ],
#                 temperature=0
#             )

#             return response.choices[0].message.content

#         except Exception as e:
#             print("GROQ ERROR:", e)
#             return (
#                 "⚠️ AI response temporarily unavailable.\n\n"
#                 "Relevant information from the knowledge base:\n\n"
#                 + context_text
#             )

#     # ------------------------------
#     # AGENTIC FALLBACK → YOUTUBE
#     # ------------------------------
#     youtube_link = f"https://www.youtube.com/results?search_query={query.replace(' ', '+')}"

#     return (
#         "No relevant information found in the knowledge base.\n\n"
#         "You can check related videos here:\n"
#         + youtube_link
#     )
