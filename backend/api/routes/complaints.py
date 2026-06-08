from fastapi import APIRouter, HTTPException
from typing import List
from datetime import datetime
import uuid
import random

from api.models.schemas import ComplaintCreate, ComplaintResponse, StatusUpdate
from api.services.ai_router import process_complaint

router = APIRouter()

# In-memory mock database for demo purposes
mock_db = {}

@router.post("/", response_model=ComplaintResponse)
async def create_complaint(complaint: ComplaintCreate):
    # Process through AI routing
    ai_results = process_complaint(complaint.description, complaint.category)
    
    complaint_id = f"TN-{random.randint(100000, 999999)}"
    db_id = str(uuid.uuid4())
    
    new_complaint = {
        "id": db_id,
        "complaint_id": complaint_id,
        "citizen_id": "citizen_123", # Mock
        "category": ai_results["category"],
        "description": complaint.description,
        "district": complaint.district,
        "taluk": complaint.taluk,
        "department": ai_results["department"],
        "assigned_officer": ai_results["assigned_officer"],
        "priority": ai_results["priority"],
        "status": "Submitted",
        "deadline": ai_results["deadline"],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    mock_db[complaint_id] = new_complaint
    return new_complaint

@router.get("/{complaint_id}", response_model=ComplaintResponse)
async def get_complaint(complaint_id: str):
    if complaint_id not in mock_db:
        # For demo, return a generated one if not found in memory
        return {
            "id": "mock_id",
            "complaint_id": complaint_id,
            "citizen_id": "mock_cit",
            "category": "Water Supply",
            "description": "Mock description",
            "district": "Chennai",
            "taluk": "Egmore",
            "department": "TWAD",
            "assigned_officer": "Mr. Kumar",
            "priority": "High",
            "status": "Assigned",
            "deadline": datetime.utcnow(),
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    return mock_db[complaint_id]

@router.put("/{complaint_id}/status")
async def update_status(complaint_id: str, status_update: StatusUpdate):
    if complaint_id in mock_db:
        mock_db[complaint_id]["status"] = status_update.status
        mock_db[complaint_id]["updated_at"] = datetime.utcnow()
        return {"message": "Status updated successfully", "complaint": mock_db[complaint_id]}
    raise HTTPException(status_code=404, detail="Complaint not found")
