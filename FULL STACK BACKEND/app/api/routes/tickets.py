from fastapi import (
    APIRouter,
    Depends,
    HTTPException,
    UploadFile,
    File,
    Form
)
from sqlalchemy.orm import Session
import os
import shutil
import re

from app.api.deps import get_current_user, require_role, get_db
from app.models.ticket import Ticket
from app.models.ticket_reply import TicketReply
from app.models.uploaded_file import UploadedFile
from app.models.user import User
from app.schemas.ticket_reply import ReplyCreate
from app.services.llm_classifier import classify_ticket
from app.services.queue_service import assign_ticket
from app.services.agentic_summarizer import generate_summary
from app.services.ocr_agent import extract_text_with_ocr
from pypdf import PdfReader

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


# --------------------------------------------------
# Create Ticket (Customer) + File Upload
# --------------------------------------------------
@router.post("/raise")
def create_ticket(
    subject: str = Form(...),
    description: str = Form(...),
    file: UploadFile | None = File(None),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    file_text = ""
    file_path = None

    # --------------------------------------------------
    # FILE PROCESSING FIRST
    # --------------------------------------------------
    if file:
        file_path = f"{UPLOAD_DIR}/{file.filename}"

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        reader = PdfReader(file_path)

        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                file_text += page_text + "\n"

        if not file_text.strip():
            file_text = extract_text_with_ocr(file_path)

    # --------------------------------------------------
    # AI CLASSIFICATION (SUBJECT + DESCRIPTION + FILE)
    # --------------------------------------------------
    classification = classify_ticket(subject, description, file_text)

    priority = classification.get("priority", "LOW")
    request_type = classification.get("request_type", "IT")

    print("AI CLASSIFICATION:", classification)

    # --------------------------------------------------
    # CREATE TICKET
    # --------------------------------------------------
    new_ticket = Ticket(
        subject=subject,
        description=description,
        status="OPEN",
        priority=priority,
        request_type=request_type,
        user_id=current_user.id
    )

    assign_ticket(db, new_ticket)

    db.add(new_ticket)
    db.commit()
    db.refresh(new_ticket)

    # --------------------------------------------------
    # FILE SUMMARY STORAGE
    # --------------------------------------------------
    if file and file_path:
        try:
            summary = generate_summary(file_text) if file_text else "No readable text found"
            summary = re.sub(r"[*#_`]", "", summary).strip()
        except Exception:
            summary = "AI summary temporarily unavailable"

        uploaded_file = UploadedFile(
            ticket_id=new_ticket.id,
            filename=file.filename,
            file_path=file_path,
            summary=summary
        )

        db.add(uploaded_file)
        db.commit()

    return {
        "ticket_id": new_ticket.id,
        "message": "Ticket raised successfully",
        "file_uploaded": bool(file)
    }


# --------------------------------------------------
# Get My Tickets (Customer Dashboard)
# --------------------------------------------------
@router.get("/my")
def get_my_tickets(
    db: Session = Depends(get_db),
    user: User = Depends(require_role("customer"))
):
    tickets = (
        db.query(Ticket)
        .filter(Ticket.user_id == user.id)
        .order_by(Ticket.id.desc())
        .all()
    )
    return tickets


# --------------------------------------------------
# Get Ticket Replies (Customer View)
# --------------------------------------------------
@router.get("/{ticket_id}/replies")
def get_ticket_replies(
    ticket_id: int,
    db: Session = Depends(get_db),
    user = Depends(require_role("customer"))
):
    replies = (
        db.query(TicketReply)
        .filter(TicketReply.ticket_id == ticket_id)
        .order_by(TicketReply.created_at)
        .all()
    )

    return [
        {
            "agent_id": r.agent_id,
            "message": r.message,
            "created_at": r.created_at
        }
        for r in replies
    ]


# --------------------------------------------------
# Customer Reply
# --------------------------------------------------
@router.post("/{ticket_id}/reply")
def customer_reply_to_ticket(
    ticket_id: int,
    reply: ReplyCreate,
    db: Session = Depends(get_db),
    user = Depends(require_role("customer"))
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    new_reply = TicketReply(
        ticket_id=ticket_id,
        agent_id=None,
        message=reply.message
    )

    # ticket.status = "OPEN"
    text = reply.message.lower()

    if any(word in text for word in ["thank you", "thanks", "resolved", "issue solved", "ok fixed"]):
       ticket.status = "CLOSED"
    else:
       ticket.status = "OPEN"

    db.add(new_reply)
    db.commit()
    db.refresh(new_reply)

    return {
        "ticket_id": ticket.id,
        "sender": "customer",
        "message": new_reply.message,
        "status": ticket.status
    }


# --------------------------------------------------
# Agent Reply
# --------------------------------------------------
@router.post("/{ticket_id}/agent-reply")
def agent_reply_to_ticket(
    ticket_id: int,
    reply: ReplyCreate,
    db: Session = Depends(get_db),
    agent: User = Depends(require_role("agent"))
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    new_reply = TicketReply(
        ticket_id=ticket_id,
        agent_id=agent.id,
        message=reply.message
    )

    # ticket.status = "OPEN"
    text = reply.message.lower()

    if any(word in text for word in ["resolved", "fixed", "completed", "done", "issue solved"]):
       ticket.status = "CLOSED"
    else:
       ticket.status = "OPEN"

    db.add(new_reply)
    db.commit()
    db.refresh(new_reply)

    return {
        "ticket_id": ticket.id,
        "sender": "agent",
        "message": new_reply.message,
        "status": ticket.status
    }
