from pydantic import BaseModel

class ReplyCreate(BaseModel):
    message: str
