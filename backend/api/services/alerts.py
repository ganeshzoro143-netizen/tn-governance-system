from typing import List, Dict

def detect_spikes(recent_complaints: List[Dict]) -> List[Dict]:
    """Mock AI: Detects anomalies and spikes in complaint patterns."""
    # In reality, this would analyze complaints over time windows grouped by district/category
    alerts = []
    
    # Simulate finding a water crisis based on mock logic
    water_complaints = [c for c in recent_complaints if c.get("category") == "Water Supply"]
    if len(water_complaints) > 50:
        alerts.append({
            "alert_type": "Water Crisis Alert",
            "district": water_complaints[0].get("district", "Unknown"),
            "description": "50+ water supply complaints detected in the last 72 hours.",
            "severity": "critical",
            "recommended_action": "Auto-escalate to District Collector and Water Department Head"
        })
        
    return alerts
