from pydantic import BaseModel

class TicketUpdate(BaseModel):
    status: str  # OPEN / PENDING / CLOSED
