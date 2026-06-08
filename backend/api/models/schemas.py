from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class ComplaintCreate(BaseModel):
    name: str
    mobile: str
    district: str
    taluk: str
    address: str
    category: str
    description: str
    preferred_language: str = "English"

class ComplaintResponse(BaseModel):
    id: str
    complaint_id: str
    citizen_id: str
    category: str
    description: str
    district: str
    taluk: str
    department: str
    assigned_officer: str
    priority: str
    status: str
    deadline: datetime
    created_at: datetime
    updated_at: datetime

class StatusUpdate(BaseModel):
    status: str
    resolution_proof: Optional[str] = None

class FeedbackCreate(BaseModel):
    complaint_id: str
    rating: int
    comment: Optional[str] = None

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    token: str
    role: str
    user_id: str
