from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from pypdf import PdfReader
import os
import shutil
import re

from app.api.deps import get_db, get_current_user
from app.models.uploaded_file import UploadedFile
from app.models.ticket import Ticket
from app.services.agentic_summarizer import generate_summary

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/ticket/{ticket_id}/upload")
def upload_file_with_summary(
    ticket_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    # --------------------------------------------------
    # Validate ticket
    # --------------------------------------------------
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()
    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    # --------------------------------------------------
    # Validate file type
    # --------------------------------------------------
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")

    # --------------------------------------------------
    # Save file to disk
    # --------------------------------------------------
    file_path = f"{UPLOAD_DIR}/{ticket_id}_{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # --------------------------------------------------
    # Extract text from PDF
    # --------------------------------------------------
    reader = PdfReader(file_path)
    text = ""

    for page in reader.pages:
        page_text = page.extract_text()
        if page_text:
            text += page_text + "\n"

    if not text.strip():
        raise HTTPException(status_code=400, detail="Empty or unreadable PDF")

    # --------------------------------------------------
    # 🔥 AGENTIC AI SUMMARIZATION
    # --------------------------------------------------
    summary = generate_summary(text)
    summary = re.sub(r"[*#_`]", "", summary).strip()

    # --------------------------------------------------
    # Save metadata to DB
    # --------------------------------------------------
    uploaded = UploadedFile(
        ticket_id=ticket_id,
        filename=file.filename,
        file_path=file_path,
        summary=summary
    )

    db.add(uploaded)
    db.commit()
    db.refresh(uploaded)

    return {
        "message": "File uploaded and summarized successfully",
        "ticket_id": ticket_id,
        "filename": file.filename,
        "summary": summary
    }
