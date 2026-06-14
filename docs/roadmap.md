# Roadmap

---

## ✅ MVP V1 — Completo

**Status:** Entregue

| Funcionalidade | Status |
|---------------|--------|
| Scout — descobrir empresas via Google Maps | ✅ Integrado |
| Investigator — analisar site e operação | ✅ Gemini 2.5 Flash + fallback |
| Evidence Engine — extrair evidências objetivas | ✅ Gemini + fallback |
| Score Engine — Fit/ICP/Ranking (determinístico) | ✅ 5 dimensões, sem IA |
| Why Now Engine — momento de compra | ✅ Gemini + fallback |
| Commercial Strategist — estratégia de abordagem | ✅ Gemini + fallback |
| SDR — mensagens WhatsApp/LinkedIn/Email | ✅ Gemini + fallback |
| Dashboard — visão geral com métricas | ✅ |
| Leads — tabela com filtros e busca | ✅ |
| Empresa — detalhe completo com scores/evidências/mensagens | ✅ |
| Pipeline — kanban comercial (11 colunas) | ✅ |
| Follow-up — ações pendentes | ✅ |
| Integração Gemini 2.5 Flash | ✅ REST API |
| Integração Google Maps | ✅ Places API |
| UI/UX com identidade CSA | ✅ Brand Book V3 |
| Testes unitários + integração | ✅ |

---

## 🔜 MVP V2 — Planejado

**Prioridade:** Média | **Estimativa:** TBD

| Funcionalidade | Descrição |
|---------------|-----------|
| Closer Assistant | Preparação de reunião, análise de objeções, sugestão de próximos passos |
| Drag-and-drop Kanban | Arrastar cards entre colunas no Pipeline |
| Gráficos no Dashboard | Visualização de distribuição por segmento, evolução temporal |
| Web scraping fallback | Scout buscar empresas mesmo sem Google Maps API |
| Mensagens personalizadas | Editar mensagens SDR antes de enviar |
| Export CSV/PDF | Exportar leads e relatórios |

---

## 🔮 MVP V3 — Visão

| Funcionalidade | Descrição |
|---------------|-----------|
| Propostas automáticas | Geração de propostas comerciais baseadas no diagnóstico |
| Análise de ROI | Cálculo de retorno sobre investimento dos projetos sugeridos |
| Multiempresa | Suporte a múltiplos tenants |
| SaaS | Modelo de assinatura, white-label |

---

## Fora do Escopo (por enquanto)

- Integrações ERP (SAP, TOTVS, etc.)
- Agente de fechamento autônomo
- Reuniões automáticas (agendamento + vídeo)
- App mobile nativo

---

## Como contribuir com o roadmap

- Verificar `docs/decisions.md` antes de propor mudanças arquiteturais
- Atualizar `docs/memory.md` ao concluir itens
- Commitar com prefixo `feat:` (funcionalidade) ou `fix:` (correção)
