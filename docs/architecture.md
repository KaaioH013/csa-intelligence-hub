# Architecture

## Visão Geral

```
┌──────────────────────────────────────────────────────────┐
│                    Browser (localhost:3000)               │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Next.js 16 App Router                             │  │
│  │  ┌──────────┬──────────┬──────────┬─────────────┐  │  │
│  │  │Dashboard │  Leads   │ Pipeline │  Follow-up  │  │  │
│  │  │    /     │  /leads  │/pipeline │ /follow-up  │  │  │
│  │  └──────────┴──────────┴──────────┴─────────────┘  │  │
│  │              ┌──────────────────────┐               │  │
│  │              │ Company Detail       │               │  │
│  │              │ /companies/[id]      │               │  │
│  │              └──────────────────────┘               │  │
│  │         shadcn/ui + Plus Jakarta Sans + Inter       │  │
│  └──────────────────────┬─────────────────────────────┘  │
│                         │ REST/JSON                       │
└─────────────────────────┼────────────────────────────────┘
                          │
┌─────────────────────────▼────────────────────────────────┐
│                  FastAPI (localhost:8000)                 │
│  ┌──────────────────────────────────────────────────┐   │
│  │  Routes                                           │   │
│  │  GET/POST /api/companies/*                        │   │
│  │  GET /api/dashboard  GET /api/pipeline            │   │
│  │  GET /api/follow-up  POST /api/scout              │   │
│  └──────────────────────┬───────────────────────────┘   │
│  ┌──────────────────────▼───────────────────────────┐   │
│  │  7 AI Agents                                       │   │
│  │  Scout → Investigator → Evidence → Score          │   │
│  │  → Why Now → Strategy → SDR                       │   │
│  └──────────────────────┬───────────────────────────┘   │
│  ┌──────────────────────▼───────────────────────────┐   │
│  │  SQLAlchemy ORM                                    │   │
│  │  Company → Evidence → Analysis                    │   │
│  │  → Score → Contact → Activity                     │   │
│  └──────────────────────┬───────────────────────────┘   │
└─────────────────────────┼────────────────────────────────┘
                          │
┌─────────────────────────▼────────────────────────────────┐
│              SQLite (csa_hub.db)                          │
│  6 tabelas · 11 status pipeline · índices automáticos     │
└──────────────────────────────────────────────────────────┘
```

## Integrações Externas

```mermaid
graph LR
    A[FastAPI Backend] --> B[Gemini 2.5 Flash]
    A --> C[Google Maps Places API]
    D[Next.js Frontend] --> A
    E[WhatsApp Automation] -.-> A
```

## Fluxo do Pipeline de Análise

```mermaid
sequenceDiagram
    participant F as Frontend
    participant A as FastAPI
    participant I as Investigator
    participant E as Evidence Engine
    participant S as Score Engine
    participant W as Why Now Engine
    participant C as Commercial Strategist
    participant D as SDR

    F->>A: POST /api/companies/{id}/analyze
    A->>I: run(company data)
    I-->>A: analysis result
    A->>E: run(company + analysis)
    E-->>A: evidences list
    A->>S: run(segment + evidences + analysis)
    Note over S: Deterministic (no AI)
    S-->>A: scores (5 dimensions)
    A->>W: run(company + analysis + opportunities)
    W-->>A: why_now_score + recommendation
    A->>C: run(company + scores + pains)
    C-->>A: strategy (argument, pain, project)
    A-->>F: full analysis result
    Note over D: Manual trigger (POST /messages)
```

## Estrutura de Diretórios

```
CSA Intelligence Hub/
├── backend/
│   ├── main.py                     ← FastAPI entrypoint + CORS
│   ├── database.py                 ← SQLAlchemy engine + session
│   ├── models.py                   ← ORM: Company, Evidence, Analysis, Score, Contact, Activity
│   ├── seed.py                     ← 5 empresas de exemplo
│   ├── agents/
│   │   ├── __init__.py
│   │   ├── base.py                 ← BaseAgent: Gemini REST client + fallback
│   │   ├── scout.py                ← Google Maps Places API
│   │   ├── investigator.py         ← Análise de empresa via site
│   │   ├── evidence_engine.py      ← Extração de evidências
│   │   ├── score_engine.py         ← Determinístico (5 dimensões)
│   │   ├── why_now_engine.py       ← Timing de compra
│   │   ├── commercial_strategist.py← Estratégia de abordagem
│   │   └── sdr.py                  ← Mensagens WhatsApp/LinkedIn/Email
│   ├── routes/
│   │   ├── companies.py            ← CRUD + analyze + messages + status
│   │   ├── pipeline.py             ← dashboard + pipeline + follow-up
│   │   └── agents.py               ← POST /api/scout
│   └── tests/
│       ├── test_score_engine.py    ← 3 testes unitários
│       ├── test_integration.py     ← 10 testes end-to-end
│       └── test_live_apis.py       ← Teste com Gemini + Maps reais
├── frontend/
│   └── src/
│       ├── app/
│       │   ├── layout.tsx          ← Sidebar + navegação
│       │   ├── globals.css         ← Tailwind + paleta + fontes CSA
│       │   ├── page.tsx            ← Dashboard
│       │   ├── leads/page.tsx      ← Tabela de leads
│       │   ├── companies/[id]/page.tsx ← Detalhe da empresa
│       │   ├── pipeline/page.tsx   ← Kanban
│       │   └── follow-up/page.tsx  ← Ações pendentes
│       └── lib/
│           ├── api.ts              ← API client tipado
│           └── types.ts            ← TypeScript interfaces
├── docs/                           ← Documentação
├── .cursor/rules/                  ← Regras Cursor AI
├── PROJECT_MASTER.md               ← Especificação original
├── README.md
└── start.bat                       ← Script de inicialização
```

## Padrões Arquiteturais

### Agent Pattern
Cada agente implementa `run(data: dict) -> dict`. Consome JSON, retorna JSON. Se `GEMINI_API_KEY` existe → chama Gemini 2.5 Flash. Se não → usa fallback determinístico baseado no segmento/análise.

### API Pattern
Rotas são finas — delegam lógica para os agentes. FastAPI com `Depends(get_db)` para injeção de sessão SQLAlchemy.

### Frontend Pattern
Client Components (`"use client"`) com `useEffect` para fetch. API client em `src/lib/api.ts` com tipagem TypeScript. shadcn/ui para componentes.

## Decisões Arquiteturais

| Decisão | Motivo |
|---------|--------|
| Backend + Frontend separados | Agentes em Python (Gemini nativo), frontend em Next.js |
| SQLite (não Postgres) | Zero-config para MVP, sem necessidade de multi-usuário concorrente |
| REST (não GraphQL) | Simplicidade, adequado para as 5 telas do MVP |
| Gemini via HTTP (não SDK) | Chave OAuth `AQ.Ab8...` não suportada pelo SDK Python |
| Processamento síncrono | MVP sem fila/background jobs — simplicidade |
| Fallback determinístico | Sistema funciona offline sem API keys |
| Monorepo | Simplicidade de setup, sem overhead de múltiplos repositórios |
