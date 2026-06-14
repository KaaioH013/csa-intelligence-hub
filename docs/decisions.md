# Decisions

Registro de decisões técnicas do projeto. Consultar antes de propor mudanças arquiteturais.

---

## 2026-06-14 — Gemini via REST API (não SDK)

**Decisão:** Usar chamadas HTTP diretas para Gemini com header `X-goog-api-key` em vez do SDK `google-genai`.

**Motivo:** A chave API fornecida (`AQ.Ab8R...`) é um token OAuth que o SDK Python não suporta. A REST API funciona corretamente.

**Impacto:** `BaseAgent.call_gemini()` usa `httpx.post()` em vez de `client.models.generate_content()`.

---

## 2026-06-14 — Modelo gemini-2.5-flash

**Decisão:** Usar `gemini-2.5-flash` como modelo padrão.

**Motivo:** `gemini-2.0-flash` foi descontinuado pelo Google (retorna 404). `gemini-2.5-flash` é o substituto mais rápido e econômico.

---

## 2026-06-14 — Tema claro com paleta CSA

**Decisão:** Abandonar tema dark genérico e adotar tema claro com identidade CSA (Brand Book V3).

**Motivo:** O Brand Book define fundo `#F5F0E8` e paleta clara. Tema dark não comunica a marca CSA — que é sobre clareza, não sobre tecnologia escura.

**Impacto:** Todos os componentes refeitos com `bg-white`, `bg-[#F5F0E8]`, tipografia Plus Jakarta Sans + Inter.

---

## 2026-06-14 — Monorepo `/backend` + `/frontend`

**Decisão:** Estrutura de monorepo simples com duas pastas na raiz.

**Motivo:** Projeto single-developer. Separar em múltiplos repositórios adiciona complexidade desnecessária. Facilita CI/CD simples.

---

## 2026-06-14 — SQLite (não PostgreSQL)

**Decisão:** Usar SQLite como banco de dados principal.

**Motivo:** MVP single-user, zero configuração, sem dependência de serviço externo. Migração para PostgreSQL é trivial via SQLAlchemy se necessário no futuro.

**Risco:** Concorrência limitada. Adequado para MVP mas precisará ser revisto para SaaS multi-tenant.

---

## 2026-06-14 — Processamento síncrono de agentes

**Decisão:** Pipeline de agentes executado de forma síncrona na requisição HTTP.

**Motivo:** Simplicidade para MVP. Sem necessidade de fila (Redis/RabbitMQ) ou background workers.

**Risco:** Timeout em requisições muito longas (Gemini pode demorar). Mitigação: Gemini Flash é rápido (~1-3s por chamada). Para MVP V2 considerar Celery ou background tasks.

---

## 2026-06-14 — Score Engine 100% determinístico

**Decisão:** Score Engine não usa IA — é pura matemática com regras definidas.

**Motivo:** Regra de arquitetura #6 do PROJECT_MASTER.md: "IA nunca calcula score. IA apenas explica." Garante auditabilidade e reprodutibilidade.

---

## 2026-06-14 — Fallback determinístico em todos os agentes

**Decisão:** Todo agente com IA tem um método `_fallback()` que retorna resultados baseados em regras.

**Motivo:** Sistema deve funcionar offline, sem API keys, para desenvolvimento e testes. Também serve como fallback se a API Gemini falhar.

---

## 2026-06-14 — CORS hardcoded para dev

**Decisão:** Origins CORS são `localhost:3000` e `localhost:3001` fixos no código.

**Motivo:** O `FRONTEND_URL` do `.env` não estava sendo usado pelo middleware. Hardcode é mais confiável para desenvolvimento local.

**Risco:** Precisa ser atualizado para produção. Ideal: usar variável de ambiente com fallback.

---

## Template para novas decisões

```markdown
## YYYY-MM-DD — Título da decisão

**Decisão:** O que foi decidido.

**Alternativas consideradas:** Opções avaliadas e rejeitadas.

**Motivo:** Por que esta opção foi escolhida.

**Impacto:** O que muda no código/arquitetura.

**Risco:** Pontos de atenção para o futuro.
```
