from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db, get_current_user
from app.models.ticket import Ticket
from app.models.message import Message
from app.models.user import User
from app.schemas.message import MessageCreate
from app.api.deps import get_db, get_current_user
router = APIRouter()

@router.get("/ticket/{ticket_id}")
def get_ticket_messages(
    ticket_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    # Customer can see only their tickets
    if current_user.role == "customer" and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403)

    messages = db.query(Message)\
        .filter(Message.ticket_id == ticket_id)\
        .order_by(Message.created_at)\
        .all()

    return messages

@router.post("/ticket/{ticket_id}")
def send_message(
    ticket_id: int,
    message: MessageCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    # Customer can see only their tickets
    if current_user.role == "customer" and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not authorized")

    new_message = Message(
        ticket_id=ticket_id,
        sender_id=current_user.id,
        sender_role=current_user.role,
        content=message.content
    )

    db.add(new_message)
    db.commit()
    db.refresh(new_message)

    return new_message
