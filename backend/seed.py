"""Seed the database with sample companies for development and testing."""

import json
from database import SessionLocal, init_db
from models import Company, Evidence, Analysis, Score, Contact, Activity

SEED_COMPANIES = [
    {
        "name": "Indústria Metalúrgica ABC Ltda",
        "phone": "(11) 3456-7890",
        "website": "https://metalurgicaabc.com.br",
        "city": "São Paulo",
        "state": "SP",
        "segment": "Indústria",
        "status": "SCORED",
        "evidences": [
            {"evidence_type": "production", "source": "website", "confidence": 0.95},
            {"evidence_type": "stock", "source": "website", "confidence": 0.85},
            {"evidence_type": "logistics", "source": "website", "confidence": 0.80},
            {"evidence_type": "branches", "source": "website", "confidence": 0.70},
            {"evidence_type": "export", "source": "website", "confidence": 0.60},
        ],
        "analysis": {
            "summary": "Indústria metalúrgica com 3 filiais, produção própria e exportação para América Latina. 250+ funcionários.",
            "estimated_size": "Grande",
            "complexity": "Muito Alta",
            "likely_pains": json.dumps(["gestão de estoque manual", "filiais sem integração", "ERP desatualizado"]),
            "opportunities": json.dumps(["ERP integrado com WMS", "BI para tomada de decisão"]),
        },
        "scores": {
            "complexity_score": 82.5,
            "pain_score": 66.0,
            "digital_score": 50.0,
            "financial_score": 100.0,
            "urgency_score": 60.0,
            "fit_score": 77.25,
            "icp_score": 100.0,
            "ranking_score": 84.07,
            "why_now_score": 90,
            "classification": "A",
        },
        "contacts": [
            {"name": "Carlos Silva", "role": "Diretor de Operações", "email": "carlos@abc.com.br", "phone": "(11) 99999-0001", "linkedin": "linkedin.com/in/carlossilva", "decision_maker": True},
            {"name": "Ana Souza", "role": "Gerente de TI", "email": "ana@abc.com.br", "phone": "(11) 99999-0002", "linkedin": "linkedin.com/in/anasouza", "decision_maker": False},
        ],
        "activities": [
            {"type": "scout", "status": "completed", "notes": "Empresa encontrada via Google Maps"},
            {"type": "analysis", "status": "completed", "notes": "Pipeline de agentes executado"},
        ],
    },
    {
        "name": "Distribuidora XYZ S.A.",
        "phone": "(19) 3456-7891",
        "website": "https://distribuidoraxyz.com.br",
        "city": "Campinas",
        "state": "SP",
        "segment": "Distribuidor",
        "status": "QUALIFIED",
        "evidences": [
            {"evidence_type": "stock", "source": "website", "confidence": 0.90},
            {"evidence_type": "logistics", "source": "website", "confidence": 0.85},
            {"evidence_type": "commercial", "source": "website", "confidence": 0.70},
        ],
        "analysis": {
            "summary": "Distribuidora de alimentos com centro de distribuição em Campinas e frota própria. 150 funcionários.",
            "estimated_size": "Médio",
            "complexity": "Alta",
            "likely_pains": json.dumps(["rotas de entrega manuais", "controle de estoque por planilha"]),
            "opportunities": json.dumps(["WMS + TMS integrado", "automação de pedidos"]),
        },
        "scores": {
            "complexity_score": 65.0,
            "pain_score": 54.0,
            "digital_score": 50.0,
            "financial_score": 65.0,
            "urgency_score": 50.0,
            "fit_score": 57.65,
            "icp_score": 95.0,
            "ranking_score": 68.85,
            "why_now_score": 55,
            "classification": "B",
        },
        "contacts": [
            {"name": "Roberto Lima", "role": "Diretor Comercial", "email": "roberto@xyz.com.br", "phone": "(19) 99999-0003", "linkedin": "linkedin.com/in/robertolima", "decision_maker": True},
        ],
        "activities": [
            {"type": "scout", "status": "completed", "notes": "Encontrada via busca por segmento"},
        ],
    },
    {
        "name": "Transportadora Rápida Ltda",
        "phone": "(41) 3456-7892",
        "website": "https://transportadorarapida.com.br",
        "city": "Curitiba",
        "state": "PR",
        "segment": "Transportadora",
        "status": "READY_TO_CONTACT",
        "evidences": [
            {"evidence_type": "logistics", "source": "website", "confidence": 0.95},
            {"evidence_type": "branches", "source": "website", "confidence": 0.75},
        ],
        "analysis": {
            "summary": "Transportadora com frota de 80 veículos e 5 filiais no Sul do Brasil. 200 funcionários.",
            "estimated_size": "Médio-Grande",
            "complexity": "Alta",
            "likely_pains": json.dumps(["gestão de frota manual", "roteirização ineficiente"]),
            "opportunities": json.dumps(["TMS com otimização de rotas", "telemetria em tempo real"]),
        },
        "scores": {
            "complexity_score": 55.0,
            "pain_score": 54.0,
            "digital_score": 50.0,
            "financial_score": 85.0,
            "urgency_score": 50.0,
            "fit_score": 59.0,
            "icp_score": 85.0,
            "ranking_score": 66.8,
            "why_now_score": 70,
            "classification": "B",
        },
        "contacts": [
            {"name": "Fernanda Costa", "role": "CEO", "email": "fernanda@rapida.com.br", "phone": "(41) 99999-0004", "linkedin": "linkedin.com/in/fernandacosta", "decision_maker": True},
        ],
        "activities": [
            {"type": "scout", "status": "completed", "notes": "Empresa encontrada via Google Maps"},
            {"type": "analysis", "status": "completed", "notes": "Pipeline executado, pronta para contato"},
        ],
    },
    {
        "name": "Tech Solutions B2B Ltda",
        "phone": "(11) 3456-7893",
        "website": "https://techsolutions.com.br",
        "city": "São Paulo",
        "state": "SP",
        "segment": "Tecnologia B2B",
        "status": "DISCOVERED",
        "evidences": [],
        "analysis": None,
        "scores": None,
        "contacts": [],
        "activities": [
            {"type": "scout", "status": "completed", "notes": "Encontrada via busca por segmento"},
        ],
    },
    {
        "name": "Comércio Varejista Nacional S.A.",
        "phone": "(21) 3456-7894",
        "website": "https://varejistanacional.com.br",
        "city": "Rio de Janeiro",
        "state": "RJ",
        "segment": "Comércio",
        "status": "DISCOVERED",
        "evidences": [],
        "analysis": None,
        "scores": None,
        "contacts": [],
        "activities": [
            {"type": "scout", "status": "completed", "notes": "Encontrada via busca por segmento"},
        ],
    },
]


def seed():
    init_db()
    db = SessionLocal()

    try:
        existing = db.query(Company).count()
        if existing > 0:
            print(f"Database already has {existing} companies. Skipping seed.")
            return

        for data in SEED_COMPANIES:
            company = Company(
                name=data["name"],
                phone=data["phone"],
                website=data["website"],
                city=data["city"],
                state=data["state"],
                segment=data["segment"],
                status=data["status"],
            )
            db.add(company)
            db.flush()

            for ev_data in data.get("evidences", []):
                db.add(Evidence(company_id=company.id, **ev_data))

            if data.get("analysis"):
                analysis_data = data["analysis"].copy()
                db.add(Analysis(company_id=company.id, **analysis_data))

            if data.get("scores"):
                db.add(Score(company_id=company.id, **data["scores"]))

            for ct_data in data.get("contacts", []):
                db.add(Contact(company_id=company.id, **ct_data))

            for act_data in data.get("activities", []):
                db.add(Activity(company_id=company.id, **act_data))

        db.commit()
        print(f"Seeded {len(SEED_COMPANIES)} companies successfully.")
    except Exception as e:
        db.rollback()
        print(f"Error seeding: {e}")
        raise
    finally:
        db.close()


if __name__ == "__main__":
    seed()
