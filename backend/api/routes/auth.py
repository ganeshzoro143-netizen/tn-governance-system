from fastapi import APIRouter, HTTPException
from api.models.schemas import LoginRequest, LoginResponse
import uuid

router = APIRouter()

@router.post("/login", response_model=LoginResponse)
async def login(credentials: LoginRequest):
    # Mock auth matching the frontend demo
    role = credentials.username.replace("demo_", "")
    if role in ["officer", "minister", "cm"] and credentials.password == "password":
        return {
            "token": f"mock_jwt_token_{uuid.uuid4()}",
            "role": role,
            "user_id": str(uuid.uuid4())
        }
    
    raise HTTPException(status_code=401, detail="Invalid credentials")
