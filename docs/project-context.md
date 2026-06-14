# Project Context

## Identidade

| Campo | Definição |
|-------|-----------|
| **Nome** | CSA Intelligence Hub |
| **Organização** | CSA Inteligência Operacional |
| **Categoria** | Inteligência Comercial |
| **Slogan** | Clareza para decisões melhores. |
| **Propósito** | Ajudar empresas a enxergarem com clareza o que acontece na operação para decidir melhor, mais rápido e com mais lucro. |

## Posicionamento

A CSA **não vende** dashboards, automações ou IA.  
**A CSA vende clareza operacional.**

Tecnologias são meios. O fim é: controle, previsibilidade e decisão baseada em fato.

## Objetivo do Produto

Encontrar empresas com alta probabilidade de contratar projetos da CSA, analisar sua operação, identificar oportunidades, priorizar contatos e auxiliar o processo comercial.

O sistema NÃO é um CRM tradicional. CRM é consequência.

**Pergunta central:** *"Quais empresas devo abordar agora e por quê?"*

## Fluxo de Valor

```
Dados → Evidências → Clareza → Decisão → Resultado
```

Nunca: `Dados → Spam`

## Stack Tecnológica

| Camada | Tecnologia | Versão |
|--------|-----------|--------|
| Backend | Python + FastAPI | 3.11+ · 0.137 |
| ORM | SQLAlchemy | 2.0.50 |
| Banco | SQLite | — |
| Frontend | Next.js (App Router) | 16.2.9 |
| Linguagem | TypeScript | 5.x |
| Estilo | TailwindCSS | 4.x |
| Componentes | shadcn/ui | latest |
| IA Principal | Gemini 2.5 Flash | REST API |
| IA Fallback | Determinístico (sem IA) | — |
| Captura | Google Maps Places API | — |
| Gerenciador Python | uv | latest |

## Marca

### Paleta
| Cor | HEX | Uso |
|-----|-----|-----|
| Fundo | `#F5F0E8` | Background principal |
| Verde | `#1D2A24` | Títulos, sidebar, autoridade |
| Terracota | `#C9784E` | CTAs, destaques, ações |
| Sálvia | `#A7B0A5` | Apoio, ícones secundários |
| Cinza | `#2F3632` | Corpo de texto |

### Tipografia
| Uso | Fonte | Pesos |
|-----|-------|-------|
| Títulos/Display | Plus Jakarta Sans | 600–700 |
| Corpo/UI | Inter | 400–500 |

### Tom de Voz
- Claro · Estratégico · Confiável · Moderno · Governante
- Vocabulário preferido: clareza, controle, previsibilidade, operação, indicador, decisão, eficiência

## Método CSA

1. Diagnosticar
2. Conectar
3. Automatizar
4. Inteligentizar
5. Decidir

## MVP V1 — Funcionalidades

- [x] Scout — descobrir empresas
- [x] Investigator — analisar empresas
- [x] Evidence Engine — extrair evidências
- [x] Score Engine — calcular Fit/ICP/Ranking (determinístico)
- [x] Why Now Engine — momento de compra
- [x] Commercial Strategist — estratégia de abordagem
- [x] SDR — gerar mensagens (WhatsApp, LinkedIn, Email)
- [x] Dashboard — visão geral
- [x] Leads — tabela com filtros
- [x] Empresa — detalhe completo
- [x] Pipeline — kanban comercial
- [x] Follow-up — ações pendentes
- [x] Integração Gemini 2.5 Flash
- [x] Integração Google Maps

## Fora do Escopo V1

- Propostas automáticas
- Agente de fechamento
- Reuniões automáticas
- Integrações ERP
- SaaS multiempresa
- Drag-and-drop no Kanban
- Gráficos avançados

## Links

- [Brand Book V3](C:\Users\Hrsca\Downloads\# CSA Analytics — Brand Book V3.txt)
- [Design Spec](docs/superpowers/specs/2026-06-14-csa-intelligence-hub-design.md)
- [Implementation Plan](docs/superpowers/plans/2026-06-14-csa-intelligence-hub-plan.md)
