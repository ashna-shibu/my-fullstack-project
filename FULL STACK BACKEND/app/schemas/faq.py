from pydantic import BaseModel

class FAQCreate(BaseModel):
    question: str
    answer: str
    category: str | None = None

class FAQResponse(FAQCreate):
    id: int

    class Config:
        from_attributes = True
