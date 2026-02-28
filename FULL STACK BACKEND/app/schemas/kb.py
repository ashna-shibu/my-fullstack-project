from pydantic import BaseModel

class KBCreate(BaseModel):
    title: str
    content: str

class KBResponse(KBCreate):
    id: int

    class Config:
        from_attributes = True
