from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

class UserBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=50)
    email: EmailStr

class UserCreate(UserBase):
    password: str = Field(..., min_length=6)

class UserDB(UserBase):
    id: str = Field(alias="_id")
    avatar: Optional[str] = None
    subscribers: List[str] = []
    subscribedTo: List[str] = []
    createdAt: datetime = Field(default_factory=datetime.utcnow)

class UserResponse(UserBase):
    id: str
    avatar: Optional[str] = None
    subscribers: List[str] = []
    subscribedTo: List[str] = []
    
class Token(BaseModel):
    access_token: str
    token_type: str
