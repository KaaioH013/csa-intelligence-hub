# Integrations

## Gemini 2.5 Flash

**Propósito:** IA para análise de empresas, geração de evidências, estratégia comercial e mensagens SDR.

**Endpoint:** `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`

**Autenticação:** Header `X-goog-api-key` com chave do ambiente `GEMINI_API_KEY`

**Configuração:**
```env
GEMINI_API_KEY=AQ.Ab8R...
```

**Uso no código:**
- `BaseAgent.call_gemini(prompt)` → faz POST com JSON
- Config: `responseMimeType: "application/json"` para forçar saída JSON
- Timeout: 30 segundos
- Fallback: método `_fallback()` em cada agente se API falhar

**Modelos:**
- `gemini-2.5-flash` (padrão, rápido e econômico)
- `gemini-2.5-pro` pode ser usado via parâmetro `model=` se necessário

**Agentes que usam Gemini:**
- Investigator
- Evidence Engine
- Why Now Engine
- Commercial Strategist
- SDR

**Agentes que NÃO usam Gemini:**
- Score Engine (100% determinístico)
- Scout (usa Google Maps)

---

## Google Maps Places API

**Propósito:** Descobrir empresas por cidade e segmento.

**Endpoint:** `https://maps.googleapis.com/maps/api/place/textsearch/json`

**Autenticação:** Query param `key` com `GOOGLE_MAPS_API_KEY`

**Configuração:**
```env
GOOGLE_MAPS_API_KEY=AIzaSyCu...
```

**Uso no código:**
- `Scout._search_google_maps(city, segment, api_key)`
- Limite: 10 resultados por busca
- Idioma: `pt-BR`
- Timeout: 10 segundos

**Ativada para:** Places API (não requer outras APIs do Maps)

---

## WhatsApp (Automação Externa)

**Status:** Integração futura (MVP V2)

O sistema gera mensagens de WhatsApp via SDR Agent. O envio propriamente dito será feito por automação externa (não implementado no MVP V1).

---

## Variáveis de Ambiente

```env
# backend/.env
GEMINI_API_KEY=...           # Chave Gemini (formato AQ.Ab8...)
GOOGLE_MAPS_API_KEY=...      # Chave Google Maps (formato AIza...)
DATABASE_URL=sqlite:///./csa_hub.db
FRONTEND_URL=http://localhost:3000
```

```env
# frontend/.env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```

---

## Sem Integração Atual

- ERP (SAP, TOTVS, etc.)
- CRMs externos
- Serviços de e-mail (SMTP)
- Automação de WhatsApp (via API externa)
- OAuth / autenticação de usuários
