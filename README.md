# CSA Intelligence Hub

> **Clareza para decisões melhores.**

Plataforma de Inteligência Comercial desenvolvida pela CSA Inteligência Operacional.

---

## Objetivo

Encontrar empresas com alta probabilidade de contratar projetos da CSA, analisar sua operação, identificar oportunidades, priorizar contatos e auxiliar o processo comercial.

**Pergunta central:** *"Quais empresas devo abordar agora e por quê?"*

---

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Backend | Python 3.11+ · FastAPI · SQLAlchemy · SQLite |
| Frontend | Next.js 16 · TypeScript · TailwindCSS · shadcn/ui |
| IA | Gemini 2.5 Flash · Gemini Pro (fallback) |
| Captura | Google Maps Places API |
| Integração | WhatsApp (automação externa) |

---

## Estrutura

```
CSA Intelligence Hub/
├── backend/              ← API FastAPI + 7 agentes IA
│   ├── agents/           ← Scout, Investigator, Evidence, Score, WhyNow, Strategy, SDR
│   ├── routes/           ← companies, pipeline, agents
│   ├── models.py         ← SQLAlchemy ORM (6 tabelas)
│   ├── database.py       ← SQLite engine
│   └── tests/            ← unitários + integração
├── frontend/             ← Next.js App Router
│   └── src/app/          ← Dashboard, Leads, Pipeline, Follow-up, Empresa
├── docs/                 ← Documentação e specs
├── .cursor/rules/        ← Regras Cursor AI
└── start.bat             ← Script de inicialização
```

---

## Início Rápido

```bash
# Terminal 1 — Backend (porta 8000)
cd backend && uv run uvicorn main:app --port 8000

# Terminal 2 — Frontend (porta 3000)
cd frontend && npm run dev
```

Ou clique duas vezes em **`start.bat`** na raiz do projeto.

Abrir: **http://localhost:3000**

---

## Workflow Cursor AI

Ao iniciar uma sessão de desenvolvimento assistido pelo Cursor:

1. Ler **[docs/index.md](docs/index.md)** — ponto central de conhecimento
2. Ler **[docs/project-context.md](docs/project-context.md)** — visão geral do projeto
3. Ler **[docs/memory.md](docs/memory.md)** — estado atual e decisões recentes
4. Ler **[docs/roadmap.md](docs/roadmap.md)** — planejamento e pendências
5. Ler **[docs/architecture.md](docs/architecture.md)** — arquitetura do sistema

**Antes de qualquer implementação:**
- Validar alinhamento arquitetural com `docs/architecture.md`
- Verificar decisões registradas em `docs/decisions.md`
- Consultar roadmap em `docs/roadmap.md`

**Após alterações importantes:**
- Atualizar `docs/memory.md`
- Atualizar `docs/roadmap.md` (se afetar cronograma)
- Atualizar `docs/architecture.md` (se afetar estrutura)
- Atualizar `docs/decisions.md` (se for decisão arquitetural)

---

## Documentação

| Documento | Conteúdo |
|-----------|----------|
| [docs/index.md](docs/index.md) | Índice central de conhecimento |
| [docs/project-context.md](docs/project-context.md) | Visão geral e contexto |
| [docs/memory.md](docs/memory.md) | Estado atual e memória persistente |
| [docs/roadmap.md](docs/roadmap.md) | Roadmap e pendências |
| [docs/architecture.md](docs/architecture.md) | Arquitetura com diagramas |
| [docs/decisions.md](docs/decisions.md) | Decisões técnicas registradas |
| [docs/agents.md](docs/agents.md) | Documentação dos 7 agentes |
| [docs/api.md](docs/api.md) | Referência completa da API |
| [docs/database.md](docs/database.md) | Schema e relacionamentos |
| [docs/business-rules.md](docs/business-rules.md) | Regras de negócio |
| [docs/integrations.md](docs/integrations.md) | Integrações externas |
| [docs/deployment.md](docs/deployment.md) | Guia de deploy |
| [docs/troubleshooting.md](docs/troubleshooting.md) | Problemas comuns e soluções |

---

*CSA Inteligência Operacional · MVP V1 · Junho 2026*
