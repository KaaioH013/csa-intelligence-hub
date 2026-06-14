# Troubleshooting

## Frontend não carrega / Erro "Failed to fetch"

**Causa:** Backend não está rodando ou CORS bloqueando.

**Solução:**
1. Verificar se o backend está rodando:
```bash
curl http://localhost:8000/api/health
```
2. Se não responder, iniciar o backend:
```bash
cd backend && uv run uvicorn main:app --port 8000
```
3. Verificar CORS em `backend/main.py` — deve incluir `localhost:3000`

---

## Erro "Another next dev server is already running"

**Causa:** Um processo Next.js anterior ainda está na porta 3000.

**Solução:**
```bash
taskkill /F /IM node.exe
```
Depois reiniciar `npm run dev`.

---

## Erro "Port 8000 already in use"

**Causa:** Outro processo usando a porta 8000.

**Solução:**
```bash
netstat -ano | findstr :8000
taskkill /PID <PID> /F
```

---

## Gemini retorna 404

**Causa:** Modelo `gemini-2.0-flash` foi descontinuado.

**Solução:** O código já usa `gemini-2.5-flash`. Se ainda falhar, verificar em `backend/agents/base.py` a linha `model: str = "gemini-2.5-flash"`.

---

## Gemini retorna 403

**Causa:** Chave API inválida ou sem permissão.

**Solução:** Verificar `GEMINI_API_KEY` no `backend/.env`. A chave deve estar no formato correto e a API Gemini deve estar ativa no Google Cloud Console.

---

## SDR Email aparece como erro "[object Object]"

**Causa:** Gemini retornou `email` como `{subject, body}` em vez de string.

**Solução:** Já corrigido. O `SDRAgent.run()` normaliza objeto → string. O frontend também tem fallback seguro.

---

## Mensagens SDR em português ruim

**Causa:** Gemini gerando texto em inglês ou tradução automática ruim.

**Solução:** O prompt do SDR Agent já instrui "em português" e "Brazilian Portuguese". Se ainda falhar, verificar o prompt em `backend/agents/sdr.py`.

---

## Banco de dados vazio / sem empresas

**Solução:** Rodar o seed:
```bash
cd backend && uv run python seed.py
```

---

## Erro ao analisar empresa (timeout)

**Causa:** Gemini demorando para responder.

**Solução:**
- Timeout atual é 30s no `httpx.post(timeout=30)` em `base.py`
- Aumentar se necessário
- Verificar conectividade com `https://generativelanguage.googleapis.com`

---

## Frontend não conecta ao backend

**Verificar:**
1. `frontend/.env.local` tem `NEXT_PUBLIC_API_URL=http://localhost:8000`
2. Backend está rodando em `127.0.0.1:8000`
3. CORS inclui a origem do frontend (ver `backend/main.py`)

---

## Tipografia não carrega (fontes padrão)

**Causa:** Google Fonts não carregaram.

**Solução:**
1. Verificar conexão com internet (fontes são carregadas de `fonts.googleapis.com`)
2. Verificar `globals.css` — deve ter `@import url(...)` com Plus Jakarta Sans + Inter
3. Fallback: `ui-sans-serif, system-ui` garantem renderização mesmo offline

---

## Para problemas não listados

Consultar:
- `docs/architecture.md` — visão geral do sistema
- `docs/decisions.md` — decisões que impactam o código
- Log do servidor: terminal onde `uvicorn` está rodando
- Log do frontend: terminal onde `next dev` está rodando
