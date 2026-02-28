from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_db, require_role
from app.models.faq import FAQ
from app.schemas.faq import FAQCreate, FAQResponse

router = APIRouter(
    prefix="/faq",
    tags=["FAQ"]
)

# ---------------------------------
# CREATE FAQ (ADMIN ONLY)
# ---------------------------------
@router.post("/", response_model=FAQResponse)
def create_faq(
    faq: FAQCreate,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    new_faq = FAQ(
        question=faq.question,
        answer=faq.answer,
        category=faq.category
    )

    db.add(new_faq)
    db.commit()
    db.refresh(new_faq)

    return new_faq


# ---------------------------------
# GET ALL FAQS (PUBLIC)
# ---------------------------------
@router.get("/", response_model=list[FAQResponse])
def get_faqs(db: Session = Depends(get_db)):
    return db.query(FAQ).all()


# ---------------------------------
# DELETE FAQ (ADMIN ONLY)
# ---------------------------------
@router.delete("/{faq_id}")
def delete_faq(
    faq_id: int,
    db: Session = Depends(get_db),
    admin=Depends(require_role("admin"))
):
    faq = db.query(FAQ).filter(FAQ.id == faq_id).first()

    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")

    db.delete(faq)
    db.commit()

    return {"message": "FAQ deleted successfully"}


# ---------------------------------
# SEARCH FAQ (PUBLIC)
# ---------------------------------
@router.get("/search", response_model=list[FAQResponse])
def search_faq(query: str, db: Session = Depends(get_db)):
    results = (
        db.query(FAQ)
        .filter(FAQ.question.ilike(f"%{query}%"))
        .all()
    )

    return results
