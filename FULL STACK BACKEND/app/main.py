from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import auth, tickets, agent, admin, kb, uploads, messages, faq
from app.core.database import Base, engine

Base.metadata.create_all(bind=engine)

from app.core.config import settings



app = FastAPI()

# -------------------------------
# CORS (VERY IMPORTANT)
# -------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------
# Routers
# -------------------------------
app.include_router(auth.router, prefix="/auth", tags=["Auth"])
app.include_router(tickets.router, prefix="/tickets", tags=["Tickets"])
app.include_router(agent.router, prefix="/agent", tags=["Agent"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])
app.include_router(kb.router,tags=["Knowledge Base"])
app.include_router(messages.router, prefix="/messages", tags=["Messages"])
app.include_router(uploads.router, tags=["Uploads"])
app.include_router(faq.router, tags=["FAQ"])
