from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import case
from sqlalchemy.orm import Session

from app.api.deps import get_db, require_role
from app.models.ticket import Ticket
from app.models.uploaded_file import UploadedFile
from app.models.ticket_reply import TicketReply
from app.schemas.ticket_update import TicketUpdate
from app.schemas.ticket_reply import ReplyCreate

router = APIRouter(tags=["Agent"])


# ==================================================
# Agent Ticket Queue (Priority-based, OPEN only)
# ==================================================
@router.get("/queue")
def view_queue(
    db: Session = Depends(get_db),
    agent=Depends(require_role("agent"))
):
    priority_order = case(
        (Ticket.priority == "HIGH", 1),
        (Ticket.priority == "MEDIUM", 2),
        (Ticket.priority == "LOW", 3),
        else_=4
    )

    tickets = (
        db.query(Ticket)
        .filter(Ticket.agent_id == agent.id)
        .order_by(priority_order, Ticket.id.desc())
        .all()
    )

    return tickets


# ==================================================
# Update Ticket Status (OPEN / IN_PROGRESS / CLOSED)
# ==================================================
@router.put("/ticket/{ticket_id}/status")
def update_ticket_status(
    ticket_id: int,
    update: TicketUpdate,
    db: Session = Depends(get_db),
    agent=Depends(require_role("agent"))
):
    ticket = db.query(Ticket).filter(
        Ticket.id == ticket_id,
        Ticket.agent_id == agent.id
    ).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    ticket.status = update.status
    db.commit()

    return {
        "ticket_id": ticket.id,
        "status": ticket.status,
        "message": "Ticket status updated successfully"
    }


# ==================================================
# Filter Agent Queue
# ==================================================
@router.get("/queue/filter")
def filter_queue(
    request_type: str | None = None,
    priority: str | None = None,
    status: str | None = None,
    db: Session = Depends(get_db),
    agent=Depends(require_role("agent"))
):
    query = db.query(Ticket).filter(Ticket.agent_id == agent.id)

    if request_type:
        query = query.filter(Ticket.request_type == request_type)
    if priority:
        query = query.filter(Ticket.priority == priority)
    if status:
        query = query.filter(Ticket.status == status)

    return query.order_by(Ticket.id.desc()).all()


# ==================================================
# View Uploaded File Summaries (AI-generated)
# ==================================================
@router.get("/ticket/{ticket_id}/summaries")
def view_ticket_summaries(
    ticket_id: int,
    db: Session = Depends(get_db),
    agent=Depends(require_role("agent"))
):
    ticket = db.query(Ticket).filter(
        Ticket.id == ticket_id,
        Ticket.agent_id == agent.id
    ).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    files = (
        db.query(UploadedFile)
        .filter(UploadedFile.ticket_id == ticket_id)
        .order_by(UploadedFile.created_at)
        .all()
    )

    return [
        {
            "filename": f.filename,
            "summary": f.summary,
            "uploaded_at": f.created_at
        }
        for f in files
    ]


# ==================================================
# Agent Reply to Customer (Conversation)
# ==================================================
@router.post("/ticket/{ticket_id}/reply")
def reply_to_ticket(
    ticket_id: int,
    reply: ReplyCreate,
    db: Session = Depends(get_db),
    agent=Depends(require_role("agent"))
):
    ticket = db.query(Ticket).filter(
        Ticket.id == ticket_id,
        Ticket.agent_id == agent.id
    ).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    new_reply = TicketReply(
        ticket_id=ticket_id,
        agent_id=agent.id,
        message=reply.message
    )

    # Auto-set status when agent replies
    if ticket.status == "OPEN":
        ticket.status = "IN_PROGRESS"

    db.add(new_reply)
    db.commit()
    db.refresh(new_reply)

    return {
        "ticket_id": ticket.id,
        "agent_id": agent.id,
        "message": new_reply.message,
        "status": ticket.status
    }


# ==================================================
# View Ticket Replies (Agent)  ✅ NEW (ADDED)
# ==================================================
@router.get("/ticket/{ticket_id}/replies")
def view_ticket_replies(
    ticket_id: int,
    db: Session = Depends(get_db),
    agent=Depends(require_role("agent"))
):
    ticket = db.query(Ticket).filter(
        Ticket.id == ticket_id,
        Ticket.agent_id == agent.id
    ).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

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
