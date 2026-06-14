# Agents

## Visão Geral

O CSA Intelligence Hub utiliza 7 agentes especializados. Cada um tem uma única responsabilidade, consome JSON e retorna JSON, e nunca modifica dados produzidos por outro agente.

## Arquitetura de Agentes

### BaseAgent (`backend/agents/base.py`)

Classe base para todos os agentes. Responsável por:
- Gerenciar a chave API Gemini (`GEMINI_API_KEY`)
- Fazer chamadas HTTP para `gemini-2.5-flash` via REST
- Prover fallback determinístico quando a API não está disponível

```python
class BaseAgent:
    api_key: str          # do ambiente
    has_ai: bool          # True se api_key existe
    call_gemini(prompt)   # chama Gemini REST API
    run(data: dict)       # implementado por subclasses
```

---

## 1. Scout

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/scout.py` |
| **Responsabilidade** | Encontrar empresas |
| **Usa IA?** | Não (usa Google Maps API) |
| **Entrada** | `{city, segment}` |
| **Saída** | `{companies: [{name, address, place_id, ...}]}` |
| **Fallback** | Retorna 2 empresas fictícias de exemplo |

### Fluxo
1. Se `GOOGLE_MAPS_API_KEY` existe → chama Places API text search
2. Se não → retorna fallback determinístico
3. Nunca analisa, nunca pontua, nunca gera mensagens

---

## 2. Investigator

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/investigator.py` |
| **Responsabilidade** | Entender a empresa |
| **Usa IA?** | Gemini 2.5 Flash (com fallback) |
| **Entrada** | `{name, website, segment}` |
| **Saída** | `{summary, estimated_size, complexity, likely_pains, opportunities}` |
| **Fallback** | Mapeia segmento → tamanho/complexidade padrão |

### Fluxo
1. Se tem API key + website → chama Gemini para analisar a empresa
2. Se não → usa tabela de mapeamento segmento → porte/complexidade

---

## 3. Evidence Engine

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/evidence_engine.py` |
| **Responsabilidade** | Extrair evidências objetivas |
| **Usa IA?** | Gemini 2.5 Flash (com fallback) |
| **Entrada** | `{name, website, segment, analysis_summary}` |
| **Saída** | `{evidences: [{evidence_type, source, confidence}]}` |
| **Fallback** | Retorna evidências padrão por segmento |

### Tipos de evidência
`production`, `stock`, `logistics`, `commercial`, `branches`, `export`, `representatives`, `erp`, `crm`, `website`

---

## 4. Score Engine (Determinístico)

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/score_engine.py` |
| **Responsabilidade** | Calcular scores |
| **Usa IA?** | NÃO — 100% determinístico |
| **Entrada** | `{segment, evidences, analysis}` |
| **Saída** | 5 dimensões + Fit + ICP + Ranking + Classificação |

### Dimensões
| Dimensão | Peso | Base de cálculo |
|----------|------|----------------|
| Complexidade Operacional | 30% | Evidências (production, stock, logistics...) × pesos |
| Dor Operacional | 35% | Número de pains + presença de stock/logistics |
| Maturidade Digital | 10% | Presença de digital evidences |
| Potencial Financeiro | 15% | Tamanho estimado da empresa |
| Urgência | 10% | Oportunidades + complexidade |

### Fórmulas
```
FIT_SCORE = C×0.30 + P×0.35 + D×0.10 + F×0.15 + U×0.10
RANKING = FIT×0.7 + ICP×0.3
CLASS = 90+→A+, 75+→A, 60+→B, 40+→C, <40→D
```

---

## 5. Why Now Engine

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/why_now_engine.py` |
| **Responsabilidade** | Determinar momento de compra |
| **Usa IA?** | Gemini 2.5 Flash (com fallback) |
| **Entrada** | `{name, analysis_summary, complexity, opportunities}` |
| **Saída** | `{why_now_score, signals, recommendation}` |
| **Fallback** | Score baseado em complexidade + número de oportunidades |

### Recomendações
- 70+: "Abordar imediatamente"
- 50+: "Abordar em breve"
- 30+: "Monitorar"
- <30: "Não prioritário"

---

## 6. Commercial Strategist

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/commercial_strategist.py` |
| **Responsabilidade** | Definir estratégia de abordagem |
| **Usa IA?** | Gemini 2.5 Flash (com fallback) |
| **Entrada** | `{name, segment, classification, pains, opportunities}` |
| **Saída** | `{should_approach, main_argument, pain_to_explore, project_suggestion, expected_roi}` |
| **Fallback** | Aborda se classificação A+, A ou B |

---

## 7. SDR

| Campo | Valor |
|-------|-------|
| **Arquivo** | `backend/agents/sdr.py` |
| **Responsabilidade** | Gerar mensagens de comunicação |
| **Usa IA?** | Gemini 2.5 Flash (com fallback) |
| **Entrada** | `{name, segment, main_argument, pain_to_explore, contact_name, contact_role}` |
| **Saída** | `{whatsapp, linkedin, email}` |
| **Fallback** | Template com nome da empresa e segmento |

### Canais
- **WhatsApp:** Mensagem casual, 2-3 frases, profissional mas calorosa
- **LinkedIn:** Nota de conexão, 1-2 frases
- **E-mail:** Formal, assunto + corpo, 3-4 frases

### Tratamento especial
O Gemini às vezes retorna `email` como `{subject, body}`. O agente normaliza para string antes de retornar.

---

## Regras de Agentes (do PROJECT_MASTER.md)

1. Cada agente possui uma única responsabilidade
2. Nenhum agente modifica dados produzidos por outro agente
3. Todo agente consome JSON e retorna JSON
4. Não utilizar texto livre para comunicação interna
5. Toda decisão deve possuir evidência
6. IA nunca calcula score — IA apenas explica
7. O sistema deve ser auditável — todo score precisa de justificativa
