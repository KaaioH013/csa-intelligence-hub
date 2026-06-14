# CSA Intelligence Hub — Knowledge Index

> Ponto central de conhecimento. Consulte este arquivo primeiro em qualquer sessão.

---

## Comece Aqui

1. **[README.md](../README.md)** — visão geral, stack, início rápido
2. **[project-context.md](project-context.md)** — identidade, posicionamento, stack, marca
3. **[memory.md](memory.md)** — estado atual, decisões recentes, pendências
4. **[roadmap.md](roadmap.md)** — o que está pronto, planejado e fora do escopo

---

## Arquitetura

| Documento | Conteúdo |
|-----------|----------|
| [architecture.md](architecture.md) | Diagramas Mermaid, estrutura de diretórios, fluxos |
| [decisions.md](decisions.md) | Decisões técnicas e seus motivos |
| [agents.md](agents.md) | Documentação completa dos 7 agentes |

---

## Técnico

| Documento | Conteúdo |
|-----------|----------|
| [api.md](api.md) | Referência completa dos 9 endpoints REST |
| [database.md](database.md) | Schema SQLAlchemy, 6 tabelas, relacionamentos |
| [business-rules.md](business-rules.md) | Regras de negócio, scores, pipeline |
| [integrations.md](integrations.md) | Gemini, Google Maps, WhatsApp (planejado) |
| [deployment.md](deployment.md) | Como rodar local, build produção, CI/CD |
| [troubleshooting.md](troubleshooting.md) | Problemas comuns e soluções |

---

## Cursor AI

| Recurso | Caminho |
|---------|---------|
| Regras Backend | [.cursor/rules/backend.mdc](../.cursor/rules/backend.mdc) |
| Regras Frontend | [.cursor/rules/frontend.mdc](../.cursor/rules/frontend.mdc) |
| Regras Database | [.cursor/rules/database.mdc](../.cursor/rules/database.mdc) |
| Regras Documentação | [.cursor/rules/documentation.mdc](../.cursor/rules/documentation.mdc) |
| Regras Arquitetura | [.cursor/rules/architecture.mdc](../.cursor/rules/architecture.mdc) |
| Regras Memória | [.cursor/rules/project-memory.mdc](../.cursor/rules/project-memory.mdc) |

---

## Estrutura do Projeto

```
CSA Intelligence Hub/
├── backend/                    ← API FastAPI + agentes
│   ├── agents/                 ← 7 agentes IA
│   ├── routes/                 ← endpoints REST
│   ├── models.py               ← ORM (6 tabelas)
│   └── tests/                  ← unitários + integração
├── frontend/                   ← Next.js App Router
│   └── src/app/                ← 5 páginas + layout
├── docs/                       ← documentação ← VOCÊ ESTÁ AQUI
├── .cursor/rules/              ← regras Cursor AI
└── start.bat                   ← script de inicialização
```

---

## Links Rápidos

### Código
- [backend/main.py](../backend/main.py) — entrypoint FastAPI
- [backend/models.py](../backend/models.py) — ORM
- [backend/agents/](../backend/agents/) — agentes
- [backend/routes/](../backend/routes/) — API routes
- [frontend/src/app/layout.tsx](../frontend/src/app/layout.tsx) — layout principal
- [frontend/src/app/page.tsx](../frontend/src/app/page.tsx) — Dashboard
- [frontend/src/lib/api.ts](../frontend/src/lib/api.ts) — API client

### Specs
- [Design Spec](superpowers/specs/2026-06-14-csa-intelligence-hub-design.md)
- [Implementation Plan](superpowers/plans/2026-06-14-csa-intelligence-hub-plan.md)
- [PROJECT_MASTER.md](../PROJECT_MASTER.md)

---

## Status do Projeto

**MVP V1:** ✅ Completo e testado  
**MVP V2:** 🔜 Planejado  
**MVP V3:** 🔮 Visão futura

Ver [roadmap.md](roadmap.md) para detalhes.
