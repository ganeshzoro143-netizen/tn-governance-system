from fastapi import APIRouter

router = APIRouter()

@router.get("/cm")
async def get_cm_dashboard():
    return {
        "metrics": {
            "total_complaints": 124352,
            "resolved": 98210,
            "pending": 18745,
            "escalated": 7397
        },
        "district_stats": [
            {"name": "Chennai", "count": 18500},
            {"name": "Coimbatore", "count": 12300}
        ],
        "alerts": [
            {"title": "Water Crisis", "district": "Tirunelveli", "severity": "critical"}
        ]
    }

@router.get("/minister")
async def get_minister_dashboard():
    return {
        "department": "Water Resources",
        "metrics": {
            "total_complaints": 14500,
            "resolved": 12700,
            "avg_resolution_time": "36 hrs"
        },
        "top_officers": [
            {"name": "Ravi S.", "district": "Coimbatore", "score": "98%"}
        ]
    }

@router.get("/officer")
async def get_officer_dashboard():
    return {
        "officer": "Mr. Kumar V.",
        "metrics": {
            "assigned_today": 12,
            "high_priority": 4,
            "overdue": 1
        },
        "active_complaints": [
            {"id": "TN-491023", "category": "Water", "priority": "High"}
        ]
    }
