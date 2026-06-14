# CSA Intelligence Hub — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete CSA Intelligence Hub MVP — backend API with 7 agents + frontend with 5 screens, fully integrated and tested.

**Architecture:** Monorepo with `/backend` (FastAPI + SQLAlchemy + SQLite) and `/frontend` (Next.js + TypeScript + shadcn/ui). Agents use Gemini AI when configured, with deterministic fallback. Frontend consumes REST API with typed client.

**Tech Stack:** Python 3.11+, FastAPI, SQLAlchemy, SQLite, uv, Next.js 15, TypeScript, TailwindCSS, shadcn/ui, Gemini Flash SDK

---

## Phase 1: Project Setup

### Task 1.1: Backend scaffolding

**Files:**
- Create: `backend/pyproject.toml`
- Create: `backend/.env.example`
- Create: `backend/main.py`

- [ ] **Step 1: Create pyproject.toml with dependencies**

```toml
[project]
name = "csa-intelligence-hub"
version = "0.1.0"
requires-python = ">=3.11"
dependencies = [
    "fastapi>=0.115.0",
    "uvicorn[standard]>=0.30.0",
    "sqlalchemy>=2.0.0",
    "google-genai>=1.0.0",
    "httpx>=0.28.0",
    "python-dotenv>=1.0.0",
    "pydantic>=2.0.0",
]

[project.optional-dependencies]
dev = [
    "pytest>=8.0",
    "pytest-asyncio>=0.24.0",
    "httpx>=0.28.0",
]
```

- [ ] **Step 2: Create .env.example**

```env
GEMINI_API_KEY=your_gemini_api_key_here
GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
DATABASE_URL=sqlite:///./csa_hub.db
FRONTEND_URL=http://localhost:3000
```

- [ ] **Step 3: Create main.py with health endpoint and CORS**

```python
import os
from contextlib import asynccontextmanager
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    from database import init_db
    init_db()
    yield

app = FastAPI(title="CSA Intelligence Hub", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("FRONTEND_URL", "http://localhost:3000")],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health():
    return {"status": "ok", "version": "0.1.0"}
```

- [ ] **Step 4: Run uv sync and verify server starts**

```bash
cd backend && uv sync && uv run uvicorn main:app --port 8000 &
curl http://localhost:8000/api/health
```

- [ ] **Step 5: Commit**

```bash
git add backend/ && git commit -m "feat: backend scaffolding — FastAPI + uv + health endpoint"
```

---

### Task 1.2: Frontend scaffolding

**Files:**
- Create: `frontend/` via `npx create-next-app@latest`

- [ ] **Step 1: Create Next.js app with TypeScript and TailwindCSS**

```bash
npx create-next-app@latest frontend --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack --use-npm
```

- [ ] **Step 2: Install shadcn/ui**

```bash
cd frontend && npx shadcn@latest init -d
```

- [ ] **Step 3: Install shadcn components needed for MVP**

```bash
npx shadcn@latest add button card table input badge select tabs separator
```

- [ ] **Step 4: Create API client lib**

Create `frontend/src/lib/api.ts`:

```typescript
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  getDashboard: () => fetchAPI<DashboardData>("/api/dashboard"),
  getCompanies: (params?: Record<string, string>) => {
    const qs = params ? "?" + new URLSearchParams(params).toString() : "";
    return fetchAPI<Company[]>(`/api/companies${qs}`);
  },
  getCompany: (id: number) => fetchAPI<CompanyDetail>(`/api/companies/${id}`),
  analyzeCompany: (id: number) =>
    fetchAPI(`/api/companies/${id}/analyze`, { method: "POST" }),
  getMessages: (id: number) =>
    fetchAPI(`/api/companies/${id}/messages`, { method: "POST" }),
  updateStatus: (id: number, status: string) =>
    fetchAPI(`/api/companies/${id}/status`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }),
  getPipeline: () => fetchAPI<PipelineData>("/api/pipeline"),
  getFollowUp: () => fetchAPI<FollowUpItem[]>("/api/follow-up"),
  triggerScout: (city: string, segment: string) =>
    fetchAPI("/api/scout", {
      method: "POST",
      body: JSON.stringify({ city, segment }),
    }),
};
```

- [ ] **Step 5: Create types**

Create `frontend/src/lib/types.ts`:

```typescript
export interface DashboardData {
  total_companies: number;
  qualified: number;
  ready_to_contact: number;
  in_negotiation: number;
  top_opportunities: { id: number; name: string; ranking_score: number; classification: string }[];
  pending_actions: { count_no_followup: number; meetings_this_week: number };
}

export interface Company {
  id: number;
  name: string;
  city: string;
  segment: string;
  status: string;
  fit_score?: number;
  why_now_score?: number;
  classification?: string;
}

export interface CompanyDetail extends Company {
  phone?: string;
  website?: string;
  state?: string;
  analysis?: Analysis;
  evidences?: Evidence[];
  scores?: Scores;
  contacts?: Contact[];
  activities?: Activity[];
}

export interface Analysis {
  summary: string;
  estimated_size: string;
  complexity: string;
  likely_pains: string[];
  opportunities: string[];
}

export interface Evidence {
  evidence_type: string;
  source: string;
  confidence: number;
}

export interface Scores {
  complexity_score: number;
  pain_score: number;
  digital_score: number;
  financial_score: number;
  urgency_score: number;
  fit_score: number;
  icp_score: number;
  ranking_score: number;
  classification: string;
}

export interface Contact {
  name: string;
  role: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  decision_maker: boolean;
}

export interface Activity {
  type: string;
  status: string;
  notes?: string;
  created_at: string;
}

export interface PipelineData {
  columns: Record<string, Company[]>;
}

export interface FollowUpItem {
  company_id: number;
  company_name: string;
  reason: string;
  days_since_contact: number;
  status: string;
}
```

- [ ] **Step 6: Create layout with sidebar navigation**

Create `frontend/src/app/layout.tsx`:

```typescript
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { LayoutDashboard, Users, Kanban, Bell, Building2 } from "lucide-react";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CSA Intelligence Hub",
  description: "Inteligência Comercial",
};

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/follow-up", label: "Follow-up", icon: Bell },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={geist.className}>
        <div className="flex h-screen bg-zinc-950 text-zinc-100">
          <aside className="w-56 border-r border-zinc-800 flex flex-col">
            <div className="p-4 border-b border-zinc-800">
              <Link href="/" className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-400" />
                <span className="font-semibold text-sm">CSA Hub</span>
              </Link>
            </div>
            <nav className="flex-1 p-3 space-y-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 transition-colors"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </aside>
          <main className="flex-1 overflow-auto">{children}</main>
        </div>
      </body>
    </html>
  );
}
```

- [ ] **Step 7: Verify frontend starts**

```bash
cd frontend && npm run dev
# Open http://localhost:3000
```

- [ ] **Step 8: Commit**

```bash
git add frontend/ && git commit -m "feat: frontend scaffolding — Next.js + shadcn/ui + sidebar layout"
```

---

## Phase 2: Backend Core

### Task 2.1: Database models

**Files:**
- Create: `backend/database.py`
- Create: `backend/models.py`

- [ ] **Step 1: Create database.py**

```python
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import os

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./csa_hub.db")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

- [ ] **Step 2: Create models.py with all 6 tables**

```python
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, Text, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base

class Company(Base):
    __tablename__ = "companies"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    phone = Column(String, nullable=True)
    website = Column(String, nullable=True)
    city = Column(String, nullable=True)
    state = Column(String, nullable=True)
    segment = Column(String, nullable=True)
    status = Column(String, nullable=False, default="DISCOVERED")
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())

    evidence_list = relationship("Evidence", back_populates="company", cascade="all, delete-orphan")
    analysis = relationship("Analysis", back_populates="company", uselist=False, cascade="all, delete-orphan")
    score = relationship("Score", back_populates="company", uselist=False, cascade="all, delete-orphan")
    contacts = relationship("Contact", back_populates="company", cascade="all, delete-orphan")
    activities = relationship("Activity", back_populates="company", cascade="all, delete-orphan")

class Evidence(Base):
    __tablename__ = "evidences"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    evidence_type = Column(String, nullable=False)
    source = Column(String, nullable=True)
    confidence = Column(Float, default=0.0)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="evidence_list")

class Analysis(Base):
    __tablename__ = "analysis"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), unique=True, nullable=False)
    summary = Column(Text, nullable=True)
    estimated_size = Column(String, nullable=True)
    complexity = Column(String, nullable=True)
    likely_pains = Column(Text, nullable=True)
    opportunities = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="analysis")

class Score(Base):
    __tablename__ = "scores"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), unique=True, nullable=False)
    complexity_score = Column(Float, default=0)
    pain_score = Column(Float, default=0)
    digital_score = Column(Float, default=0)
    financial_score = Column(Float, default=0)
    urgency_score = Column(Float, default=0)
    fit_score = Column(Float, default=0)
    icp_score = Column(Float, default=0)
    ranking_score = Column(Float, default=0)
    classification = Column(String, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="score")

class Contact(Base):
    __tablename__ = "contacts"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    name = Column(String, nullable=True)
    role = Column(String, nullable=True)
    email = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    linkedin = Column(String, nullable=True)
    decision_maker = Column(Boolean, default=False)

    company = relationship("Company", back_populates="contacts")

class Activity(Base):
    __tablename__ = "activities"

    id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.id"), nullable=False)
    type = Column(String, nullable=True)
    status = Column(String, nullable=True)
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    company = relationship("Company", back_populates="activities")
```

- [ ] **Step 3: Test database initialization**

```bash
cd backend && uv run python -c "from database import init_db; init_db(); print('DB created')"
ls csa_hub.db
```

- [ ] **Step 4: Commit**

```bash
git add backend/database.py backend/models.py && git commit -m "feat: database models — SQLAlchemy ORM with 6 tables"
```

### Task 2.2: Score Engine (deterministic, no AI)

**Files:**
- Create: `backend/agents/__init__.py`
- Create: `backend/agents/score_engine.py`

- [ ] **Step 1: Create score_engine.py**

Full implementation of the 5-dimension scoring with ICP table and formulas from the design doc.

- [ ] **Step 2: Write tests**

```python
# backend/tests/test_score_engine.py
import pytest
from agents.score_engine import ScoreEngine

def test_score_engine_with_full_data():
    engine = ScoreEngine()
    result = engine.run({
        "segment": "Indústria",
        "evidences": [
            {"evidence_type": "production", "confidence": 0.9},
            {"evidence_type": "stock", "confidence": 0.8},
            {"evidence_type": "logistics", "confidence": 0.7},
            {"evidence_type": "branches", "confidence": 0.6},
        ],
        "analysis": {
            "estimated_size": "Médio",
            "complexity": "Alta",
            "likely_pains": ["crescimento rápido", "sistemas dispersos"],
            "opportunities": ["ERP integrado"]
        }
    })
    assert 0 <= result["fit_score"] <= 100
    assert result["icp_score"] == 100
    assert result["classification"] in ["A+", "A", "B", "C", "D"]

def test_score_engine_minimum():
    engine = ScoreEngine()
    result = engine.run({"segment": "MEI", "evidences": [], "analysis": {}})
    assert result["icp_score"] == 10
    assert result["classification"] == "D"
```

- [ ] **Step 3: Run tests → pass**

```bash
cd backend && uv run pytest tests/test_score_engine.py -v
```

- [ ] **Step 4: Commit**

```bash
git add backend/agents/ backend/tests/ && git commit -m "feat: score engine — deterministic 5-dimension scoring with tests"
```

### Task 2.3: AI Agents (Investigator, Evidence, Why Now, Strategy, SDR)

**Files:**
- Create: `backend/agents/base.py`
- Create: `backend/agents/investigator.py`
- Create: `backend/agents/evidence_engine.py`
- Create: `backend/agents/why_now_engine.py`
- Create: `backend/agents/commercial_strategist.py`
- Create: `backend/agents/sdr.py`

Each agent follows the pattern:
- If `GEMINI_API_KEY` is set → use Gemini Flash
- If not → use deterministic fallback based on input analysis

- [ ] **Steps 1-10: Implement each agent with fallback and tests**

- [ ] **Step 11: Commit**

```bash
git add backend/agents/ && git commit -m "feat: AI agents — Investigator, Evidence, Why Now, Strategy, SDR with fallback"
```

### Task 2.4: Scout Agent (Google Maps + fallback)

**Files:**
- Create: `backend/agents/scout.py`

- [ ] **Step 1: Implement Scout**

Uses Google Maps Places API if `GOOGLE_MAPS_API_KEY` is set, otherwise falls back to seed data (pre-loaded companies).

- [ ] **Step 2: Create seed data script**

```python
# backend/seed.py
SEED_COMPANIES = [
    {"name": "Indústria ABC Ltda", "city": "São Paulo", "segment": "Indústria", ...},
    ...
]
```

- [ ] **Step 3: Test and commit**

### Task 2.5: API Routes

**Files:**
- Create: `backend/routes/__init__.py`
- Create: `backend/routes/companies.py`
- Create: `backend/routes/pipeline.py`
- Create: `backend/routes/agents.py`
- Modify: `backend/main.py` (register routes)

- [ ] **Step 1-3: Implement all routes with Pydantic schemas**

- [ ] **Step 4: Test all endpoints with curl/httpx**

```bash
curl http://localhost:8000/api/health
curl http://localhost:8000/api/dashboard
curl http://localhost:8000/api/companies
```

- [ ] **Step 5: Commit**

---

## Phase 3: Frontend Pages

### Task 3.1: Dashboard page

**Files:**
- Create: `frontend/src/app/page.tsx`

### Task 3.2: Leads page

**Files:**
- Create: `frontend/src/app/leads/page.tsx`

### Task 3.3: Company detail page

**Files:**
- Create: `frontend/src/app/companies/[id]/page.tsx`

### Task 3.4: Pipeline page

**Files:**
- Create: `frontend/src/app/pipeline/page.tsx`

### Task 3.5: Follow-up page

**Files:**
- Create: `frontend/src/app/follow-up/page.tsx`

---

## Phase 4: Integration & Polish

### Task 4.1: End-to-end flow test

### Task 4.2: Loading/empty/error states

### Task 4.3: Responsive design

### Task 4.4: Final commit and README
