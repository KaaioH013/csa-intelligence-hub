# Business Rules

Regras de negócio que governam o CSA Intelligence Hub.

---

## Regras de Arquitetura de Agentes

1. **Responsabilidade única:** Cada agente possui uma única responsabilidade
2. **Imutabilidade:** Nenhum agente modifica dados produzidos por outro agente
3. **JSON puro:** Todo agente consome JSON e retorna JSON
4. **Sem texto livre:** Não utilizar texto livre para comunicação interna entre agentes
5. **Evidência obrigatória:** Toda decisão deve possuir evidência
6. **IA não pontua:** IA nunca calcula score — apenas explica
7. **Auditabilidade:** Todo score precisa de justificativa rastreável

---

## Score Engine

### ICP Score por Segmento

| Segmento | ICP Score |
|----------|-----------|
| Indústria | 100 |
| Distribuidor | 95 |
| Transportadora | 85 |
| Atacadista | 80 |
| Tecnologia B2B | 75 |
| Serviços B2B | 60 |
| Comércio | 40 |
| MEI | 10 |
| Outros | 30 |

### Fórmulas

```
FIT_SCORE = (Complexidade × 0.30) + (Dor × 0.35) + (Digital × 0.10) + (Financeiro × 0.15) + (Urgência × 0.10)
RANKING_FINAL = (FIT_SCORE × 0.70) + (ICP_SCORE × 0.30)
```

### Classificações

| Range | Classe |
|-------|--------|
| 90–100 | A+ |
| 75–89 | A |
| 60–74 | B |
| 40–59 | C |
| 0–39 | D |

---

## Pipeline Comercial

### Transições de Status

```
DISCOVERED → ANALYZED → SCORED → QUALIFIED → READY_TO_CONTACT
→ CONTACTED → RESPONDED → MEETING → OPPORTUNITY → WON / LOST
```

### Regras de Transição

- **DISCOVERED:** Empresa recém-descoberta pelo Scout
- **ANALYZED:** Após execução do pipeline de análise
- **SCORED:** Scores calculados, classificação atribuída
- **QUALIFIED:** Empresa atende critérios mínimos (classificação A+, A ou B)
- **READY_TO_CONTACT:** Pronta para abordagem comercial
- **CONTACTED:** Primeiro contato realizado
- **RESPONDED:** Prospect respondeu
- **MEETING:** Reunião agendada/realizada
- **OPPORTUNITY:** Oportunidade qualificada em negociação
- **WON:** Fechamento positivo
- **LOST:** Oportunidade perdida

---

## Follow-up

- Empresas sem atividade de contato há **7+ dias** aparecem na lista de follow-up
- Empresas com **14+ dias** sem contato são sinalizadas com alerta vermelho
- Ações são ordenadas por dias sem contato (decrescente)

---

## Regras de Marca

### Comunicação
- Liderar com **clareza operacional**, não com tecnologia
- Vocabulário preferido: clareza, controle, previsibilidade, operação, indicador, decisão, eficiência
- Vocabulário secundário (não liderar): dashboard, automação, IA, agente, API, stack

### Visual (Brand Book V3)
- Tipografia: **Plus Jakarta Sans** (títulos) + **Inter** (corpo)
- Cores: apenas a paleta oficial
- Fundo: `#F5F0E8` · Títulos: `#1D2A24` · CTA: `#C9784E`
- Tom: controle, método, estrutura — sem caos visual

---

## Regras de API

- Todas as respostas são JSON
- CORS configurado para `localhost:3000` e `localhost:3001`
- Erros retornam HTTP status apropriado com mensagem em `detail`
- `POST /api/companies/{id}/analyze` processa todos os agentes em sequência

---

## Regras de Banco

- `cascade="all, delete-orphan"` — deletar empresa remove evidências, scores, contatos, atividades
- `company_id` é UNIQUE em `analysis` e `scores` (relação 1:1)
- `status` default é `"DISCOVERED"`
- Campos JSON (`likely_pains`, `opportunities`) armazenados como string
