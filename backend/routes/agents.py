from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db
from models import Company

router = APIRouter(prefix="/api", tags=["agents"])


@router.post("/scout")
def trigger_scout(body: dict, db: Session = Depends(get_db)):
    city = body.get("city", "")
    segment = body.get("segment", "")

    if not city or not segment:
        raise HTTPException(status_code=400, detail="city and segment are required")

    from agents.scout import Scout
    scout = Scout()
    result = scout.run({"city": city, "segment": segment})

    companies_found = 0
    for comp_data in result.get("companies", []):
        company = Company(
            name=comp_data.get("name", ""),
            phone=comp_data.get("phone", ""),
            website=comp_data.get("website", comp_data.get("address", "")),
            city=city,
            segment=segment,
            status="DISCOVERED",
        )
        db.add(company)
        companies_found += 1

    db.commit()
    return {
        "status": "completed",
        "companies_found": companies_found,
        "message": f"{companies_found} novas empresas descobertas em {city} ({segment})",
    }
