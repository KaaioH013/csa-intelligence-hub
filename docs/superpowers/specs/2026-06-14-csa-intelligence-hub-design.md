# CSA Intelligence Hub — Design Specification

**Date:** 2026-06-14
**Status:** Approved
**Stack:** Python/FastAPI + SQLite + Next.js + TailwindCSS + shadcn/ui + Gemini Flash/Pro

---

## 1. Overview

CSA Intelligence Hub is a Commercial Intelligence platform. The core question it answers:

> "Quais empresas devo abordar agora e por quê?"

It finds companies, analyzes them through 7 specialized agents, scores them deterministically, generates commercial strategies and SDR messages, and tracks the pipeline.

The system is NOT a CRM — CRM is a consequence, not the goal.

---

## 2. Architecture

### Approach: Backend API + Frontend Consumer (Approach A)

```
┌─────────────┐     REST/JSON      ┌──────────────┐
│  Next.js    │ ◄────────────────► │  FastAPI      │
│  Frontend   │                    │  Backend      │
│  (shadcn/ui)│                    │  (7 Agentes)  │
└─────────────┘                    └──────┬────────┘
                                          │
                                    ┌─────▼─────┐
                                    │  SQLite    │
                                    │ (SQLAlch)  │
                                    └───────────┘
```

- **Frontend:** Next.js App Router, TypeScript, TailwindCSS, shadcn/ui
- **Backend:** FastAPI, Python, async
- **Database:** SQLite via SQLAlchemy ORM
- **AI:** Gemini Flash (default), Gemini Pro (fallback for complex tasks)
- **Package management:** uv (Python), npm (Node)

### Project Structure

```
CSA Intelligence Hub/
├── PROJECT_MASTER.md
├── .gitignore
├── backend/
│   ├── pyproject.toml
│   ├── main.py                  (FastAPI entrypoint)
│   ├── database.py              (SQLAlchemy engine + session)
│   ├── models.py                (ORM models)
│   ├── agents/
│   │   ├── __init__.py
│   │   ├── scout.py             (find companies)
│   │   ├── investigator.py      (analyze company)
│   │   ├── evidence_engine.py   (extract evidences)
│   │   ├── score_engine.py      (deterministic scoring)
│   │   ├── why_now_engine.py    (purchase timing)
│   │   ├── commercial_strategist.py (strategy)
│   │   └── sdr.py              (messages)
│   ├── routes/
│   │   ├── __init__.py
│   │   ├── companies.py
│   │   ├── pipeline.py
│   │   └── agents.py
│   └── tests/
├── frontend/
│   ├── package.json
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── components.json          (shadcn/ui config)
│   └── src/
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx              (Dashboard)
│       │   ├── leads/page.tsx        (Leads table)
│       │   ├── companies/[id]/page.tsx (Company detail)
│       │   ├── pipeline/page.tsx     (Kanban)
│       │   └── follow-up/page.tsx    (Pending actions)
│       ├── components/
│       └── lib/
│           ├── api.ts           (API client)
│           └── types.ts         (TypeScript types)
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-06-14-csa-intelligence-hub-design.md
```

---

## 3. Agent Architecture

### Agent Rules (from PROJECT_MASTER.md)

1. Each agent has a single responsibility
2. No agent modifies data produced by another agent
3. All agents consume and return JSON
4. No free-text for internal communication
5. Every decision must have evidence
6. IA never calculates score — only explains
7. The system must be auditable — every score has justification

### Agent Pipeline (POST /api/companies/{id}/analyze)

```
Scout (discovery) → Investigator → Evidence Engine → Score Engine → Why Now Engine → Commercial Strategist → SDR (manual trigger)
```

### Agent Details

| # | Agent | Responsibility | Input | Output | Uses AI? |
|---|-------|---------------|-------|--------|----------|
| 1 | Scout | Find companies | city + segment | Company list (name, phone, website, city, category) | Gemini Flash |
| 2 | Investigator | Understand company | Company (website, name) | Description, estimated size, market, segment, estimated complexity | Gemini Flash |
| 3 | Evidence Engine | Extract objective evidences | Company + analysis | Structured evidence list (production, stock, logistics, ERP, CRM, etc.) | Gemini Flash |
| 4 | Score Engine | Calculate scores | Evidences + analysis | 5 dimension scores + Fit + ICP + Ranking + Classification | **No AI (deterministic)** |
| 5 | Why Now Engine | Determine purchase timing | Company + scores | Why Now Score (hirings, expansions, growth, new units) | Gemini Flash/Pro |
| 6 | Commercial Strategist | Define strategy | Company + scores + why_now | Should approach? Argument, pain to explore, project suggestion | Gemini Flash/Pro |
| 7 | SDR | Generate communication | Company + strategy | WhatsApp, LinkedIn, Email messages | Gemini Flash |

### Agent Contract

Every agent implements:

```python
def run(data: dict) -> dict:
    """Process input JSON, return output JSON."""
    ...
```

---

## 4. Score Engine (Deterministic)

### Dimensions

| Dimension | Weight | Evaluates |
|-----------|--------|-----------|
| Complexity | 30% | Production, stock, logistics, commercial, branches, export, reps |
| Pain | 35% | Growth, process-related job openings, scattered systems, operational complexity |
| Digital Maturity | 10% | Website, LinkedIn, domain, digital presence |
| Financial Potential | 15% | Size, employees, market |
| Urgency | 10% | Expansion, hirings, growth, recent changes |

### Formula

```
FIT_SCORE = (Complexity × 0.30) × (Pain × 0.35) × (Maturity × 0.10) × (Potential × 0.15) × (Urgency × 0.10)
```

### ICP Score

| Segment | Score |
|---------|-------|
| Indústria | 100 |
| Distribuidor | 95 |
| Transportadora | 85 |
| Atacadista | 80 |
| Tecnologia B2B | 75 |
| Serviços B2B | 60 |
| Comércio | 40 |
| MEI | 10 |

### Final Ranking

```
RANKING_FINAL = (FIT_SCORE × 0.7) × (ICP_SCORE × 0.3)
```

### Classifications

| Range | Class |
|-------|-------|
| 90-100 | A+ |
| 75-89 | A |
| 60-74 | B |
| 40-59 | C |
| 0-39 | D |

---

## 5. Database Schema

### Tables

#### companies
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | autoincrement |
| name | TEXT NOT NULL | |
| phone | TEXT | |
| website | TEXT | |
| city | TEXT | |
| state | TEXT | |
| segment | TEXT | |
| status | TEXT NOT NULL | default: DISCOVERED |
| created_at | DATETIME | |
| updated_at | DATETIME | |

#### evidences
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| company_id | INTEGER FK | → companies.id |
| evidence_type | TEXT | |
| source | TEXT | |
| confidence | REAL | 0-1 |
| created_at | DATETIME | |

#### analysis
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| company_id | INTEGER FK UNIQUE | → companies.id (1:1) |
| summary | TEXT | |
| estimated_size | TEXT | |
| complexity | TEXT | |
| likely_pains | TEXT | JSON array |
| opportunities | TEXT | JSON array |
| created_at | DATETIME | |

#### scores
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| company_id | INTEGER FK | → companies.id |
| complexity_score | REAL | 0-100 |
| pain_score | REAL | 0-100 |
| digital_score | REAL | 0-100 |
| financial_score | REAL | 0-100 |
| urgency_score | REAL | 0-100 |
| fit_score | REAL | 0-100 |
| icp_score | REAL | 0-100 |
| ranking_score | REAL | 0-100 |
| classification | TEXT | A+, A, B, C, D |
| created_at | DATETIME | |

#### contacts
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| company_id | INTEGER FK | → companies.id |
| name | TEXT | |
| role | TEXT | |
| email | TEXT | |
| phone | TEXT | |
| linkedin | TEXT | |
| decision_maker | BOOLEAN | default: false |

#### activities
| Column | Type | Notes |
|--------|------|-------|
| id | INTEGER PK | |
| company_id | INTEGER FK | → companies.id |
| type | TEXT | |
| status | TEXT | |
| notes | TEXT | |
| created_at | DATETIME | |

### Pipeline Statuses (enum)

```
DISCOVERED → ANALYZED → SCORED → QUALIFIED → READY_TO_CONTACT → CONTACTED → RESPONDED → MEETING → OPPORTUNITY → WON / LOST
```

---

## 6. API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| `POST` | `/api/scout` | Trigger Scout: find companies by city + segment |
| `POST` | `/api/companies/{id}/analyze` | Run full pipeline: Investigator → Evidence → Score → Why Now → Strategy |
| `POST` | `/api/companies/{id}/messages` | Generate SDR messages (WhatsApp, LinkedIn, Email) |
| `GET` | `/api/companies` | List companies (filters: status, segment, city, classification) |
| `GET` | `/api/companies/{id}` | Company detail: company + evidences + scores + analysis + contacts |
| `PATCH` | `/api/companies/{id}/status` | Advance pipeline status |
| `GET` | `/api/dashboard` | Aggregated dashboard metrics |
| `GET` | `/api/pipeline` | Kanban: companies grouped by status |
| `GET` | `/api/follow-up` | Pending actions with deadlines |

---

## 7. Screens (MVP)

### Dashboard (`/`)
- 4 metric cards: total companies, qualified, ready to contact, in negotiation
- Top A+ opportunities list
- Pending actions (no follow-up >7 days, meetings this week)

### Leads (`/leads`)
- Main table with filters (search, city, segment)
- Columns: Company, City, Segment, Fit Score, Why Now Score, Status
- Sort by score descending (default)
- Click row → company detail

### Company Detail (`/companies/[id]`)
- Summary card + Scores card
- Evidences list with confidence %
- Pains & Opportunities
- Generated messages (WhatsApp, LinkedIn, Email)
- Activity history

### Pipeline (`/pipeline`)
- Kanban view (columns per status, no drag-and-drop in V1)
- Status changed via button/dropdown on each card
- Cards show: company name, score, follow-up deadline

### Follow-up (`/follow-up`)
- Sorted list of pending actions by urgency
- Companies without contact >7 days flagged
- Upcoming meetings

---

## 8. Trade-offs & Scope Boundaries

### V1 Scope
- All 7 agents implemented
- SQLite (single-file, zero-config)
- Synchronous processing (no background jobs/queues)
- No drag-and-drop in Kanban
- Charts: metric cards only (no line/bar/pie charts)
- No report export
- No proposals, no closer assistant, no meeting automation
- No multi-tenant SaaS

### V2 (future)
- Charts and graphs on Dashboard
- Drag-and-drop Kanban
- Closer Assistant (meeting prep, objection analysis)

### V3 (future)
- Automatic proposals
- ROI analysis
- Multi-tenant SaaS

---

## 9. Development Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- uv (Python package manager)
- Git

### Backend
```bash
cd backend
uv sync                    # install dependencies
uv run uvicorn main:app --reload  # dev server on :8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev                # dev server on :3000
```

### Environment Variables
```
# backend/.env
GEMINI_API_KEY=...
DATABASE_URL=sqlite:///./csa_hub.db
FRONTEND_URL=http://localhost:3000
```
