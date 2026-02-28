from pydantic import BaseModel, EmailStr
from typing import Literal

class AdminUserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: Literal["admin", "agent", "customer"]
