# Database

**Banco:** SQLite via SQLAlchemy ORM  
**Arquivo:** `backend/csa_hub.db`  
**Config:** `DATABASE_URL=sqlite:///./csa_hub.db`

---

## Schema

### companies

| Coluna | Tipo | Constraints | Descrição |
|--------|------|-------------|-----------|
| `id` | INTEGER | PK, autoincrement | Identificador único |
| `name` | TEXT | NOT NULL | Nome da empresa |
| `phone` | TEXT | nullable | Telefone |
| `website` | TEXT | nullable | Site |
| `city` | TEXT | nullable | Cidade |
| `state` | TEXT | nullable | Estado (UF) |
| `segment` | TEXT | nullable | Segmento de mercado |
| `status` | TEXT | NOT NULL, default="DISCOVERED" | Status no pipeline |
| `created_at` | DATETIME | server_default=now() | Data de criação |
| `updated_at` | DATETIME | onupdate=now() | Data de atualização |

**Relacionamentos:**
- `evidence_list` → Evidence (1:N)
- `analysis` → Analysis (1:1)
- `score` → Score (1:1)
- `contacts` → Contact (1:N)
- `activities` → Activity (1:N)

---

### evidences

| Coluna | Tipo | Constraints | Descrição |
|--------|------|-------------|-----------|
| `id` | INTEGER | PK | — |
| `company_id` | INTEGER | FK → companies.id, NOT NULL | Empresa |
| `evidence_type` | TEXT | NOT NULL | Tipo (production, stock, logistics...) |
| `source` | TEXT | nullable | Fonte da evidência |
| `confidence` | FLOAT | default=0.0 | Confiança (0.0–1.0) |
| `created_at` | DATETIME | server_default=now() | — |

---

### analysis

| Coluna | Tipo | Constraints | Descrição |
|--------|------|-------------|-----------|
| `id` | INTEGER | PK | — |
| `company_id` | INTEGER | FK → companies.id, UNIQUE, NOT NULL | Empresa (1:1) |
| `summary` | TEXT | nullable | Resumo da análise |
| `estimated_size` | TEXT | nullable | Porte estimado |
| `complexity` | TEXT | nullable | Complexidade operacional |
| `likely_pains` | TEXT | nullable | Dores (JSON array como string) |
| `opportunities` | TEXT | nullable | Oportunidades (JSON array como string) |
| `created_at` | DATETIME | server_default=now() | — |

---

### scores

| Coluna | Tipo | Constraints | Descrição |
|--------|------|-------------|-----------|
| `id` | INTEGER | PK | — |
| `company_id` | INTEGER | FK → companies.id, UNIQUE, NOT NULL | Empresa (1:1) |
| `complexity_score` | FLOAT | default=0 | Complexidade Operacional |
| `pain_score` | FLOAT | default=0 | Dor Operacional |
| `digital_score` | FLOAT | default=0 | Maturidade Digital |
| `financial_score` | FLOAT | default=0 | Potencial Financeiro |
| `urgency_score` | FLOAT | default=0 | Urgência |
| `fit_score` | FLOAT | default=0 | Fit Score (composto) |
| `icp_score` | FLOAT | default=0 | ICP Score |
| `ranking_score` | FLOAT | default=0 | Ranking Final |
| `why_now_score` | FLOAT | default=0 | Why Now Score |
| `classification` | TEXT | nullable | A+, A, B, C, D |
| `created_at` | DATETIME | server_default=now() | — |

---

### contacts

| Coluna | Tipo | Constraints | Descrição |
|--------|------|-------------|-----------|
| `id` | INTEGER | PK | — |
| `company_id` | INTEGER | FK → companies.id, NOT NULL | Empresa |
| `name` | TEXT | nullable | Nome do contato |
| `role` | TEXT | nullable | Cargo |
| `email` | TEXT | nullable | E-mail |
| `phone` | TEXT | nullable | Telefone |
| `linkedin` | TEXT | nullable | Perfil LinkedIn |
| `decision_maker` | BOOLEAN | default=false | É tomador de decisão? |

---

### activities

| Coluna | Tipo | Constraints | Descrição |
|--------|------|-------------|-----------|
| `id` | INTEGER | PK | — |
| `company_id` | INTEGER | FK → companies.id, NOT NULL | Empresa |
| `type` | TEXT | nullable | Tipo de atividade |
| `status` | TEXT | nullable | Status |
| `notes` | TEXT | nullable | Observações |
| `created_at` | DATETIME | server_default=now() | — |

---

## Pipeline Statuses

```
DISCOVERED → ANALYZED → SCORED → QUALIFIED → READY_TO_CONTACT
→ CONTACTED → RESPONDED → MEETING → OPPORTUNITY → WON / LOST
```

---

## Observações

- `analysis.likely_pains` e `analysis.opportunities` são armazenados como JSON string (via `json.dumps()`)
- A rota `GET /api/companies/{id}` faz parse de volta para array no response
- SQLite com `check_same_thread=False` para compatibilidade com FastAPI
- `cascade="all, delete-orphan"` nas relações — deletar empresa remove todas as relações
