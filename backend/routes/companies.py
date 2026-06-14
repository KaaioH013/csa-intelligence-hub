from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
import json

from database import get_db
from models import Company, Evidence, Analysis, Score, Contact, Activity

router = APIRouter(prefix="/api/companies", tags=["companies"])


@router.get("")
def list_companies(
    status: Optional[str] = Query(None),
    segment: Optional[str] = Query(None),
    city: Optional[str] = Query(None),
    classification: Optional[str] = Query(None),
    db: Session = Depends(get_db),
):
    q = db.query(Company)
    if status:
        q = q.filter(Company.status == status)
    if segment:
        q = q.filter(Company.segment == segment)
    if city:
        q = q.filter(Company.city.ilike(f"%{city}%"))
    if classification and classification != "all":
        q = q.join(Company.score, isouter=True).filter(Score.classification == classification)

    companies = q.order_by(Company.updated_at.desc()).all()
    return [
        {
            "id": c.id,
            "name": c.name,
            "city": c.city,
            "segment": c.segment,
            "status": c.status,
            "fit_score": c.score.fit_score if c.score else None,
            "why_now_score": c.score.why_now_score if c.score else None,
            "classification": c.score.classification if c.score else None,
            "website": c.website,
        }
        for c in companies
    ]


@router.get("/{company_id}")
def get_company(company_id: int, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    def parse_json_field(val):
        if isinstance(val, str):
            try:
                return json.loads(val)
            except (json.JSONDecodeError, TypeError):
                return [val] if val else []
        return val or []

    return {
        "id": company.id,
        "name": company.name,
        "phone": company.phone,
        "website": company.website,
        "city": company.city,
        "state": company.state,
        "segment": company.segment,
        "status": company.status,
        "created_at": str(company.created_at) if company.created_at else None,
        "analysis": {
            "summary": company.analysis.summary,
            "estimated_size": company.analysis.estimated_size,
            "complexity": company.analysis.complexity,
            "likely_pains": parse_json_field(company.analysis.likely_pains) if company.analysis else [],
            "opportunities": parse_json_field(company.analysis.opportunities) if company.analysis else [],
        } if company.analysis else None,
        "evidences": [
            {
                "id": e.id,
                "evidence_type": e.evidence_type,
                "source": e.source,
                "confidence": e.confidence,
            }
            for e in company.evidence_list
        ] if company.evidence_list else [],
        "scores": {
            "complexity_score": company.score.complexity_score,
            "pain_score": company.score.pain_score,
            "digital_score": company.score.digital_score,
            "financial_score": company.score.financial_score,
            "urgency_score": company.score.urgency_score,
            "fit_score": company.score.fit_score,
            "icp_score": company.score.icp_score,
            "ranking_score": company.score.ranking_score,
            "why_now_score": company.score.why_now_score,
            "classification": company.score.classification,
        } if company.score else None,
        "contacts": [
            {
                "id": c.id,
                "name": c.name,
                "role": c.role,
                "email": c.email,
                "phone": c.phone,
                "linkedin": c.linkedin,
                "decision_maker": c.decision_maker,
            }
            for c in company.contacts
        ] if company.contacts else [],
        "activities": [
            {
                "id": a.id,
                "type": a.type,
                "status": a.status,
                "notes": a.notes,
                "created_at": str(a.created_at) if a.created_at else None,
            }
            for a in company.activities
        ] if company.activities else [],
    }


@router.patch("/{company_id}/status")
def update_status(company_id: int, body: dict, db: Session = Depends(get_db)):
    company = db.query(Company).filter(Company.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    new_status = body.get("status")
    if not new_status:
        raise HTTPException(status_code=400, detail="status is required")

    valid_statuses = [
        "DISCOVERED", "ANALYZED", "SCORED", "QUALIFIED", "READY_TO_CONTACT",
        "CONTACTED", "RESPONDED", "MEETING", "OPPORTUNITY", "WON", "LOST"
    ]
    if new_status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")

    old_status = company.status
    company.status = new_status

    activity = Activity(
        company_id=company.id,
        type="status_change",
        status="completed",
        notes=f"Status changed from {old_status} to {new_status}",
    )
    db.add(activity)
    db.commit()
    return {"status": new_status}


@router.post("/{company_id}/analyze")
def analyze_company(company_id: int, db: Session = Depends(get_db)):
    """Run full analysis pipeline: Investigator -> Evidence -> Score -> Why Now -> Strategy"""
    company = db.query(Company).filter(Company.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    from agents.investigator import Investigator
    from agents.evidence_engine import EvidenceEngine
    from agents.score_engine import ScoreEngine
    from agents.why_now_engine import WhyNowEngine
    from agents.commercial_strategist import CommercialStrategist

    # 1. Investigator
    inv = Investigator()
    analysis_result = inv.run({
        "name": company.name,
        "website": company.website or "",
        "segment": company.segment or "",
    })

    # Save analysis
    if company.analysis:
        db.delete(company.analysis)
        db.flush()

    pains = analysis_result.get("likely_pains", [])
    opportunities = analysis_result.get("opportunities", [])
    analysis = Analysis(
        company_id=company.id,
        summary=analysis_result.get("summary", ""),
        estimated_size=analysis_result.get("estimated_size", ""),
        complexity=analysis_result.get("complexity", ""),
        likely_pains=json.dumps(pains) if isinstance(pains, list) else str(pains),
        opportunities=json.dumps(opportunities) if isinstance(opportunities, list) else str(opportunities),
    )
    db.add(analysis)
    db.flush()

    # 2. Evidence Engine
    ev = EvidenceEngine()
    evidence_result = ev.run({
        "name": company.name,
        "website": company.website or "",
        "segment": company.segment or "",
        "analysis_summary": analysis_result.get("summary", ""),
    })

    # Clear old evidences
    db.query(Evidence).filter(Evidence.company_id == company.id).delete()
    for ev_data in evidence_result.get("evidences", []):
        db.add(Evidence(
            company_id=company.id,
            evidence_type=ev_data.get("evidence_type", ""),
            source=ev_data.get("source", ""),
            confidence=ev_data.get("confidence", 0.5),
        ))
    db.flush()

    # Reload evidences for scoring
    fresh_evidences = db.query(Evidence).filter(Evidence.company_id == company.id).all()

    # 3. Score Engine (deterministic)
    se = ScoreEngine()
    score_result = se.run({
        "segment": company.segment or "",
        "evidences": [{"evidence_type": e.evidence_type, "confidence": e.confidence} for e in fresh_evidences],
        "analysis": {
            "estimated_size": analysis_result.get("estimated_size", ""),
            "complexity": analysis_result.get("complexity", ""),
            "likely_pains": pains,
            "opportunities": opportunities,
        },
    })

    if company.score:
        db.delete(company.score)
        db.flush()

    db.add(Score(company_id=company.id, **score_result))
    db.flush()

    # 4. Why Now Engine
    wne = WhyNowEngine()
    why_now_result = wne.run({
        "name": company.name,
        "analysis_summary": analysis_result.get("summary", ""),
        "complexity": analysis_result.get("complexity", ""),
        "opportunities": opportunities,
    })

    # Store why_now_score in the Score record
    company.score.why_now_score = why_now_result.get("why_now_score", 0)

    # 5. Commercial Strategist
    cs = CommercialStrategist()
    strategy_result = cs.run({
        "name": company.name,
        "segment": company.segment or "",
        "classification": score_result.get("classification", ""),
        "pains": pains,
        "opportunities": opportunities,
    })

    # Update status
    company.status = "SCORED"

    db.add(Activity(
        company_id=company.id,
        type="analysis",
        status="completed",
        notes=f"Pipeline completo. Score: {score_result.get('ranking_score', 0):.1f} ({score_result.get('classification', '')})",
    ))
    db.commit()

    return {
        "status": "completed",
        "analysis": analysis_result,
        "evidences": evidence_result,
        "scores": score_result,
        "why_now": why_now_result,
        "strategy": strategy_result,
    }


@router.post("/{company_id}/messages")
def generate_messages(company_id: int, db: Session = Depends(get_db)):
    """Generate SDR outreach messages for a company."""
    company = db.query(Company).filter(Company.id == company_id).first()
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")

    if not company.score:
        raise HTTPException(status_code=400, detail="Company must be analyzed and scored first")

    from agents.sdr import SDRAgent
    from agents.commercial_strategist import CommercialStrategist

    # Get strategy
    cs = CommercialStrategist()
    strategy = cs.run({
        "name": company.name,
        "segment": company.segment or "",
        "classification": company.score.classification or "",
        "pains": json.loads(company.analysis.likely_pains) if company.analysis and company.analysis.likely_pains else [],
        "opportunities": json.loads(company.analysis.opportunities) if company.analysis and company.analysis.opportunities else [],
    })

    # Get primary contact
    primary_contact = next((c for c in company.contacts if c.decision_maker), None)
    contact_name = primary_contact.name if primary_contact else ""
    contact_role = primary_contact.role if primary_contact else ""

    # Generate messages
    sdr = SDRAgent()
    messages = sdr.run({
        "name": company.name,
        "segment": company.segment or "",
        "main_argument": strategy.get("main_argument", ""),
        "pain_to_explore": strategy.get("pain_to_explore", ""),
        "contact_name": contact_name,
        "contact_role": contact_role,
    })

    db.add(Activity(
        company_id=company.id,
        type="messages_generated",
        status="completed",
        notes="Mensagens SDR geradas",
    ))
    db.commit()

    return messages
