from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.core.database import Base

class Ticket(Base):
    __tablename__ = "tickets"

    id = Column(Integer, primary_key=True, index=True)
    subject = Column(String)
    description = Column(Text)

    status = Column(String, default="OPEN")     # OPEN / PENDING / CLOSED
    priority = Column(String)
    request_type = Column(String)

    user_id = Column(Integer, ForeignKey("users.id"))
    agent_id = Column(Integer, ForeignKey("users.id"), nullable=True)
