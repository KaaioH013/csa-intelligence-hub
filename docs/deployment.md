# Deployment

## Desenvolvimento Local

### Pré-requisitos
- Python 3.11+
- Node.js 18+
- uv (gerenciador de pacotes Python)
- Git

### Backend

```bash
cd backend
uv sync                    # instalar dependências
uv run uvicorn main:app --port 8000 --host 127.0.0.1
```

### Frontend

```bash
cd frontend
npm install                # instalar dependências
npm run dev                # dev server em :3000
```

### Script Rápido

```bash
# Windows — clique duplo em:
start.bat
```

---

## Build de Produção

### Frontend

```bash
cd frontend
npm run build              # compila para .next/
npm start                  # servidor produção em :3000
```

### Backend

```bash
cd backend
uv run uvicorn main:app --host 0.0.0.0 --port 8000
```

Para produção, usar um ASGI server como Gunicorn + Uvicorn workers.

---

## Variáveis de Ambiente (Produção)

```env
GEMINI_API_KEY=...
GOOGLE_MAPS_API_KEY=...
DATABASE_URL=sqlite:///./csa_hub.db
FRONTEND_URL=https://seudominio.com
```

No frontend:
```env
NEXT_PUBLIC_API_URL=https://api.seudominio.com
```

---

## Possíveis Plataformas de Deploy

### Frontend (Next.js)
- **Vercel** — deploy nativo, zero-config
- **Netlify** — com plugin Next.js
- **Docker** — container com `next start`

### Backend (FastAPI)
- **Fly.io** — suporte nativo Python
- **Railway** — suporte Python + SQLite
- **Render** — web service Python
- **VPS** — qualquer servidor com Python 3.11+

### Banco de Dados
- SQLite é adequado para single-instance
- Para produção multi-usuário: migrar para PostgreSQL (SQLAlchemy facilita a migração)

---

## CI/CD Sugerido

```yaml
# .github/workflows/ci.yml (exemplo)
name: CI
on: [push, pull_request]
jobs:
  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with: { python-version: "3.11" }
      - run: pip install uv && cd backend && uv sync
      - run: cd backend && uv run pytest

  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: "20" }
      - run: cd frontend && npm ci && npm run build
```

---

## Observações

- `.env` e `backend/.env` estão no `.gitignore` — nunca comitar chaves API
- `.env.example` contém template sem valores reais
- `csa_hub.db` está no `.gitignore`
- `.superpowers/` está no `.gitignore` (arquivos de brainstorming)
