from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from models import Company

router = APIRouter(prefix="/api", tags=["pipeline"])


@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):
    total = db.query(Company).count()
    qualified = db.query(Company).filter(Company.status.in_(["QUALIFIED", "READY_TO_CONTACT", "CONTACTED", "RESPONDED"])).count()
    ready = db.query(Company).filter(Company.status == "READY_TO_CONTACT").count()
    negotiation = db.query(Company).filter(Company.status.in_(["MEETING", "OPPORTUNITY"])).count()

    from models import Score
    top = (
        db.query(Company, Score)
        .join(Score, Company.id == Score.company_id)
        .order_by(Score.ranking_score.desc())
        .limit(5)
        .all()
    )

    top_opps = [
        {
            "id": c.id,
            "name": c.name,
            "ranking_score": s.ranking_score,
            "classification": s.classification,
        }
        for c, s in top
    ]

    # Pending actions
    from datetime import datetime, timedelta
    from models import Activity
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    companies_without_contact = (
        db.query(Company)
        .filter(
            Company.status.in_(["CONTACTED", "READY_TO_CONTACT"]),
            ~Company.id.in_(
                db.query(Activity.company_id).filter(
                    Activity.type == "contact",
                    Activity.created_at >= seven_days_ago
                )
            )
        )
        .count()
    )

    meetings = (
        db.query(Activity)
        .filter(Activity.type == "meeting", Activity.status == "scheduled")
        .count()
    )

    return {
        "total_companies": total,
        "qualified": qualified,
        "ready_to_contact": ready,
        "in_negotiation": negotiation,
        "top_opportunities": top_opps,
        "pending_actions": {
            "count_no_followup": companies_without_contact,
            "meetings_this_week": meetings,
        },
    }


@router.get("/pipeline")
def pipeline(db: Session = Depends(get_db)):
    statuses = [
        "DISCOVERED", "ANALYZED", "SCORED", "QUALIFIED",
        "READY_TO_CONTACT", "CONTACTED", "RESPONDED",
        "MEETING", "OPPORTUNITY", "WON", "LOST"
    ]

    columns = {}
    for status in statuses:
        companies = db.query(Company).filter(Company.status == status).all()
        columns[status] = [
            {
                "id": c.id,
                "name": c.name,
                "city": c.city,
                "segment": c.segment,
                "status": c.status,
                "fit_score": c.score.fit_score if c.score else None,
                "classification": c.score.classification if c.score else None,
            }
            for c in companies
        ]

    return {"columns": columns}


@router.get("/follow-up")
def follow_up(db: Session = Depends(get_db)):
    from datetime import datetime, timedelta
    from models import Activity

    now = datetime.utcnow()
    seven_days_ago = now - timedelta(days=7)

    items = []

    # Companies without recent contact
    stale = (
        db.query(Company)
        .filter(
            Company.status.in_(["CONTACTED", "READY_TO_CONTACT", "RESPONDED"]),
        )
        .all()
    )

    for c in stale:
        last_contact = (
            db.query(Activity)
            .filter(
                Activity.company_id == c.id,
                Activity.type == "contact",
            )
            .order_by(Activity.created_at.desc())
            .first()
        )

        days = 999
        if last_contact and last_contact.created_at:
            days = (now - last_contact.created_at).days

        if days >= 7:
            items.append({
                "company_id": c.id,
                "company_name": c.name,
                "reason": f"Sem follow-up há {days} dias",
                "days_since_contact": days,
                "status": c.status,
            })

    return sorted(items, key=lambda x: x["days_since_contact"], reverse=True)
