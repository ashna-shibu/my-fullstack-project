from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from app.core.database import Base

class KBFile(Base):
    __tablename__ = "kb_files"

    id = Column(Integer, primary_key=True, index=True)
    file_name = Column(String, nullable=False)
    file_path = Column(String, nullable=False)
    uploaded_at = Column(DateTime, default=datetime.utcnow)
