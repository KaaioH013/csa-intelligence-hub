# API Reference

**Base URL:** `http://localhost:8000`

---

## Companies

### GET /api/companies
Lista empresas com filtros opcionais.

**Query params:**
| Param | Tipo | Descrição |
|-------|------|-----------|
| `status` | string | Filtrar por status do pipeline |
| `segment` | string | Filtrar por segmento |
| `city` | string | Busca parcial por cidade |
| `classification` | string | Filtrar por classificação (A+, A, B, C, D) |

**Response:** `Company[]`
```json
[{
  "id": 1,
  "name": "Indústria ABC Ltda",
  "city": "São Paulo",
  "segment": "Indústria",
  "status": "SCORED",
  "fit_score": 77.2,
  "classification": "A"
}]
```

---

### GET /api/companies/{id}
Detalhe completo da empresa com relações.

**Response:** `CompanyDetail`
```json
{
  "id": 1,
  "name": "...",
  "analysis": { "summary": "...", "likely_pains": [...], "opportunities": [...] },
  "evidences": [{ "evidence_type": "production", "confidence": 0.95 }],
  "scores": { "fit_score": 77.2, "icp_score": 100, "ranking_score": 84.0, "classification": "A" },
  "contacts": [{ "name": "...", "role": "...", "decision_maker": true }],
  "activities": [{ "type": "analysis", "notes": "..." }]
}
```

---

### POST /api/companies/{id}/analyze
Executa pipeline completo de análise: Investigator → Evidence → Score → Why Now → Strategy.

**Response:** `{status, analysis, evidences, scores, why_now, strategy}`

---

### POST /api/companies/{id}/messages
Gera mensagens SDR (WhatsApp, LinkedIn, Email).

**Response:**
```json
{
  "whatsapp": "Olá! Sou da CSA...",
  "linkedin": "Olá, vi seu perfil...",
  "email": "Assunto: Eficiência Operacional\n\n..."
}
```

---

### PATCH /api/companies/{id}/status
Avança status no pipeline.

**Body:** `{"status": "QUALIFIED"}`

**Status válidos:** `DISCOVERED`, `ANALYZED`, `SCORED`, `QUALIFIED`, `READY_TO_CONTACT`, `CONTACTED`, `RESPONDED`, `MEETING`, `OPPORTUNITY`, `WON`, `LOST`

---

## Pipeline

### GET /api/dashboard
Métricas agregadas para o Dashboard.

**Response:**
```json
{
  "total_companies": 5,
  "qualified": 2,
  "ready_to_contact": 1,
  "in_negotiation": 0,
  "top_opportunities": [{ "id": 1, "name": "...", "ranking_score": 84.0, "classification": "A" }],
  "pending_actions": { "count_no_followup": 1, "meetings_this_week": 0 }
}
```

---

### GET /api/pipeline
Visão Kanban — empresas agrupadas por status.

**Response:**
```json
{
  "columns": {
    "DISCOVERED": [{ "id": 1, "name": "...", "city": "...", "classification": null }],
    "ANALYZED": [...],
    ...
  }
}
```

---

### GET /api/follow-up
Empresas com follow-up pendente (sem contato há 7+ dias).

**Response:**
```json
[{
  "company_id": 1,
  "company_name": "Empresa X",
  "reason": "Sem follow-up há 12 dias",
  "days_since_contact": 12,
  "status": "CONTACTED"
}]
```

---

## Agents

### POST /api/scout
Dispara o agente Scout para descobrir empresas.

**Body:** `{"city": "Campinas", "segment": "Indústria"}`

**Response:**
```json
{
  "status": "completed",
  "companies_found": 10,
  "message": "10 novas empresas descobertas em Campinas (Indústria)"
}
```

---

## Health

### GET /api/health
Health check do servidor.

**Response:** `{"status": "ok", "version": "0.1.0"}`
