from fastapi import APIRouter
from api.models.schemas import FeedbackCreate

router = APIRouter()

@router.post("/")
async def submit_feedback(feedback: FeedbackCreate):
    # In a real app, save to Supabase DB here
    return {"message": "Feedback submitted successfully", "data": feedback}
