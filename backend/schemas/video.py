from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class VideoBase(BaseModel):
    title: str
    description: str
    videoUrl: str
    thumbnail: str
    channel: str = "Anonymous Channel"
    avatar: Optional[str] = "https://i.pravatar.cc/150"
    views: str = "0"
    duration: str = "0:00"
    tags: List[str] = []

class VideoCreate(VideoBase):
    pass

class VideoDB(VideoBase):
    id: str = Field(alias="_id")
    createdAt: datetime = Field(default_factory=datetime.utcnow)
    likes: int = 0
    dislikes: int = 0
    userId: Optional[str] = None

class VideoResponse(VideoBase):
    id: str
    createdAt: datetime
    likes: int
    dislikes: int
    userId: Optional[str] = None
