# Memory

> **Última atualização:** 2026-06-14
> **Versão:** MVP V1 — Completo e testado

---

## Estado Atual

**MVP V1 completo.** Todas as 7 agentes implementados, 9 endpoints REST, 5 telas frontend, identidade visual CSA aplicada (Brand Book V3), integração Gemini 2.5 Flash e Google Maps funcionando.

### Git

```
8f0ec31 feat: final — implementation plan + startup script (.bat)
30f3ab1 fix: SDR email — normalize Gemini object response, safe render in frontend
d6fce93 feat: CSA brand identity — Plus Jakarta Sans + Inter, Brand Book V3 palette
3c98d15 fix: CORS — allow localhost:3000 and 3001 for dev
7db8c13 fix: update Gemini to 2.5 Flash + REST API, Google Maps live integration
cb5ac96 feat: integration tests — all 10 endpoints verified end-to-end
3be02e4 feat: Phase 3 — API routes (9 endpoints) + 5 frontend pages
a28a8d5 feat: Phase 2 — database models, 7 agents, Score Engine with tests, seed data
cc1b5db feat: Phase 1 — project scaffolding completed
6f1de3c Initial commit: project specification and design doc
```

### O que funciona

- **Backend:** FastAPI rodando em `:8000`, 9 endpoints, SQLite com 6 tabelas
- **Agentes:** 7 agentes com fallback determinístico quando sem chave API
- **Gemini 2.5 Flash:** Integração via REST com header `X-goog-api-key`
- **Google Maps:** Places API text search
- **Frontend:** Next.js 16 em `:3000`, 5 páginas, identidade CSA
- **Testes:** Score Engine (3 unitários) + integração (10 end-to-end)
- **Seed:** 5 empresas de exemplo

### Chaves API configuradas

- `GEMINI_API_KEY` — `AQ.Ab8R...` — funcionando via REST API
- `GOOGLE_MAPS_API_KEY` — `AIzaSyCu...` — Places API ativa

### Conhecido / Pendente

- [ ] Drag-and-drop no Pipeline Kanban (MVP V2)
- [ ] Gráficos no Dashboard (MVP V2)
- [ ] Exportação de relatórios
- [ ] Closer Assistant (MVP V2)
- [ ] Multi-tenant SaaS (MVP V3)

---

## Decisões Recentes

| Data | Decisão | Motivo |
|------|---------|--------|
| 2026-06-14 | Gemini via REST (não SDK) | Chave `AQ.Ab8...` é OAuth, SDK não suporta |
| 2026-06-14 | Modelo `gemini-2.5-flash` | `gemini-2.0-flash` descontinuado |
| 2026-06-14 | Tema claro CSA (não dark) | Brand Book V3 define cream `#F5F0E8` |
| 2026-06-14 | Plus Jakarta Sans + Inter | Brand Book V3 tipografia |
| 2026-06-14 | Monorepo `/backend` + `/frontend` | Simplicidade, deploy independente |
| 2026-06-14 | SQLite (não Postgres) | Zero-config para MVP |

---

## Próximos Passos (MVP V2)

1. Closer Assistant — preparação de reunião, análise de objeções
2. Drag-and-drop no Kanban
3. Gráficos no Dashboard
4. Web scraping para Scout (fallback quando Maps não disponível)

---

## Como Rodar

```bash
# Backend
cd backend && uv run uvicorn main:app --port 8000

# Frontend
cd frontend && npm run dev

# Ou use start.bat na raiz
```
