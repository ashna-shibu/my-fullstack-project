from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from pypdf import PdfReader

from app.api.deps import require_role, get_db
from app.services.rag_service import add_document, rag_search
import os
from uuid import uuid4
from app.models.kb_file import KBFile


KB_FILES = []

router = APIRouter(
    prefix="/kb",
    tags=["Knowledge Base"]
)

# -------------------------------------------------
# ADMIN ONLY: Upload Knowledge Base Document (PDF)
# -------------------------------------------------

UPLOAD_DIR = "uploads/kb"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
def upload_kb(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(400, "Only PDF files allowed")

    file_path = f"{UPLOAD_DIR}/{file.filename}"

    # Save file to disk
    with open(file_path, "wb") as buffer:
        buffer.write(file.file.read())

    # Save DB record
    kb_file = KBFile(
        file_name=file.filename,
        file_path=file_path
    )

    db.add(kb_file)
    db.commit()

    # Process RAG
    reader = PdfReader(file_path)
    text = ""
    for page in reader.pages:
        text += page.extract_text() or ""

    chunks = [text[i:i+500] for i in range(0, len(text), 500)]
    add_document(chunks)

    return {"message": "KB uploaded"}



# -------------------------------------------------
# PUBLIC / CUSTOMER: Search Knowledge Base (RAG)
# -------------------------------------------------
@router.post("/search")
def search_kb(query: str):
    if not query or not query.strip():
        raise HTTPException(
            status_code=400,
            detail="Search query cannot be empty"
        )

    answer = rag_search(query)

    return {
        "query": query,
        "answer": answer
    }

@router.get("/files")
def list_kb_files(
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    files = db.query(KBFile).all()
    return files

@router.delete("/files/{file_id}")
def delete_kb_file(
    file_id: int,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    file = db.query(KBFile).filter(KBFile.id == file_id).first()

    if not file:
        raise HTTPException(404, "File not found")

    if os.path.exists(file.file_path):
        os.remove(file.file_path)

    db.delete(file)
    db.commit()

    return {"message": "File deleted"}


