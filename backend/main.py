from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.routes import complaints, dashboard, feedback, auth

app = FastAPI(
    title="TN Governance System API",
    description="API for the AI-Based Digital Governance System for Tamil Nadu",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(complaints.router, prefix="/api/complaints", tags=["Complaints"])
app.include_router(dashboard.router, prefix="/api/dashboard", tags=["Dashboards"])
app.include_router(feedback.router, prefix="/api/feedback", tags=["Feedback"])
app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the TN Governance System API"}
