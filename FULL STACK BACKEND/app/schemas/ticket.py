from pydantic import BaseModel


class TicketCreate(BaseModel):
    subject: str
    description: str


class TicketUpdate(BaseModel):
    status: str   # OPEN / PENDING / CLOSED


class TicketResponse(BaseModel):
    id: int
    subject: str
    description: str
    status: str
    priority: str
    request_type: str

    class Config:
        from_attributes = True
