from datetime import datetime, timedelta
import random

def detect_category(description: str) -> str:
    """Mock AI: detects category based on keywords."""
    desc_lower = description.lower()
    if "water" in desc_lower or "pipe" in desc_lower or "leak" in desc_lower:
        return "Water Supply"
    if "road" in desc_lower or "pothole" in desc_lower or "accident" in desc_lower:
        return "Roads & Transport"
    if "current" in desc_lower or "power" in desc_lower or "electricity" in desc_lower:
        return "Electricity"
    if "pension" in desc_lower or "money" in desc_lower:
        return "Pension & Welfare"
    return "General Public Grievance"

def assign_department(category: str) -> str:
    """Mock AI: assigns department based on category."""
    mapping = {
        "Water Supply": "TWAD Board / Local Body",
        "Roads & Transport": "State Highways Department",
        "Electricity": "TANGEDCO",
        "Pension & Welfare": "Social Welfare Department",
    }
    return mapping.get(category, "General Administration")

def determine_priority(description: str) -> str:
    """Mock AI: determines priority from keywords."""
    desc_lower = description.lower()
    if "accident" in desc_lower or "emergency" in desc_lower or "immediate" in desc_lower:
        return "High"
    if "delay" in desc_lower or "days" in desc_lower:
        return "Medium"
    return "Low"

def set_deadline(priority: str) -> datetime:
    """Mock AI: sets SLA deadline based on priority."""
    now = datetime.utcnow()
    if priority == "High":
        return now + timedelta(hours=48)
    elif priority == "Medium":
        return now + timedelta(days=5)
    return now + timedelta(days=14)

def process_complaint(description: str, category_override: str = None):
    """Orchestrates AI routing logic for a new complaint."""
    category = category_override if category_override else detect_category(description)
    department = assign_department(category)
    priority = determine_priority(description)
    deadline = set_deadline(priority)
    
    return {
        "category": category,
        "department": department,
        "priority": priority,
        "deadline": deadline,
        "assigned_officer": f"Officer_{random.randint(100, 999)}"
    }
