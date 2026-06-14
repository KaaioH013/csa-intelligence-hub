# CSA Intelligence Hub

## Visão Geral

CSA Intelligence Hub é uma plataforma de Inteligência Comercial desenvolvida pela CSA Inteligência Operacional.

Objetivo:

Encontrar empresas com alta probabilidade de contratar projetos da CSA, analisar sua operação, identificar oportunidades, priorizar contatos e auxiliar o processo comercial.

O sistema NÃO é um CRM tradicional.

CRM é consequência.

O objetivo principal é responder:

"Quais empresas devo abordar agora e por quê?"

---

# Posicionamento

A CSA não vende dashboards.

A CSA não vende automações.

A CSA não vende IA.

A CSA vende Clareza Operacional.

O CSA Intelligence Hub deve refletir exatamente essa filosofia.

O sistema deve gerar:

Dados → Evidências → Clareza → Decisão → Resultado

Nunca:

Dados → Spam

---

# Objetivos do MVP V1

* Encontrar empresas
* Analisar empresas
* Gerar evidências
* Calcular Score
* Calcular Why Now
* Priorizar oportunidades
* Gerar estratégia comercial
* Gerar mensagens SDR
* Integrar com automação WhatsApp
* Acompanhar pipeline comercial

Fora do escopo V1:

* Propostas automáticas
* Agente de fechamento
* Reuniões automáticas
* Integrações ERP
* SaaS multiempresa

---

# Stack Tecnológica

Backend:

* Python
* FastAPI

Banco:

* SQLite

Frontend:

* Next.js

IA:

* Gemini Flash
* Gemini Pro (apenas quando necessário)

Captura:

* Google Maps
* APIs futuras

Integração:

* WhatsApp (automação externa)

---

# Arquitetura de Agentes

## 1. Scout

Responsabilidade:

Encontrar empresas.

Entrada:

Cidade
Segmento

Saída:

Empresa
Telefone
Site
Cidade
Categoria

Nunca analisa.

Nunca pontua.

Nunca gera mensagens.

---

## 2. Investigator

Responsabilidade:

Entender a empresa.

Analisa:

* Site
* Sobre
* Serviços
* Produtos

Saída:

Descrição
Porte estimado
Mercado
Segmento
Complexidade estimada

Nunca gera score.

---

## 3. Evidence Engine

Responsabilidade:

Extrair evidências objetivas.

Exemplos:

* Produção própria
* Estoque
* Logística
* ERP
* CRM
* Representantes
* Exportação
* Filiais

Saída:

Lista estruturada de evidências.

---

## 4. Score Engine

Responsabilidade:

Calcular notas.

SEM IA.

100% determinístico.

Calcula:

* Complexidade Operacional
* Dor Operacional
* Maturidade Digital
* Potencial Financeiro
* Urgência

Resultado:

Fit Score

---

## 5. Why Now Engine

Responsabilidade:

Determinar momento de compra.

Analisa:

* Contratações
* Expansões
* Crescimento
* Novas unidades
* Mudança de sistemas

Resultado:

Why Now Score

---

## 6. Commercial Strategist

Responsabilidade:

Definir estratégia.

Responde:

* Vale abordar?
* Qual argumento usar?
* Qual dor explorar?
* Qual projeto sugerir?

Não gera mensagens.

---

## 7. SDR

Responsabilidade:

Gerar comunicação.

Saídas:

* WhatsApp
* LinkedIn
* E-mail

Nunca altera score.

Nunca altera estratégia.

---

# Regras de Arquitetura

Regra 1

Cada agente possui uma única responsabilidade.

Regra 2

Nenhum agente modifica dados produzidos por outro agente.

Regra 3

Todo agente consome JSON.

Todo agente retorna JSON.

Regra 4

Não utilizar texto livre para comunicação interna.

Regra 5

Toda decisão deve possuir evidência.

Regra 6

IA nunca calcula score.

IA apenas explica.

Regra 7

O sistema deve ser auditável.

Todo score precisa possuir justificativa.

---

# Score Engine

## Complexidade Operacional

Peso: 30%

Avalia:

* Produção
* Estoque
* Logística
* Comercial
* Filiais
* Exportação
* Representantes

Nota:

0-100

---

## Dor Operacional

Peso: 35%

Avalia:

* Crescimento
* Vagas relacionadas a processos
* Sistemas dispersos
* Complexidade operacional

Nota:

0-100

---

## Maturidade Digital

Peso: 10%

Avalia:

* Site
* LinkedIn
* Domínio
* Presença digital

Nota:

0-100

---

## Potencial Financeiro

Peso: 15%

Avalia:

* Porte
* Funcionários
* Mercado

Nota:

0-100

---

## Urgência

Peso: 10%

Avalia:

* Expansão
* Contratações
* Crescimento
* Mudanças recentes

Nota:

0-100

---

## Fórmula

FIT_SCORE =

(Complexidade × 0.30)

*

(Dor × 0.35)

*

(Maturidade × 0.10)

*

(Potencial × 0.15)

*

(Urgência × 0.10)

---

# ICP Score

Objetivo:

Medir aderência ao perfil ideal da CSA.

Tabela inicial:

Indústria = 100

Distribuidor = 95

Transportadora = 85

Atacadista = 80

Tecnologia B2B = 75

Serviços B2B = 60

Comércio = 40

MEI = 10

---

# Ranking Final

RANKING_FINAL =

(FIT_SCORE × 0.7)

*

(ICP_SCORE × 0.3)

---

# Classificações

90-100 = A+

75-89 = A

60-74 = B

40-59 = C

0-39 = D

---

# Banco de Dados

## companies

Empresa principal.

Campos:

id

name

phone

website

city

state

segment

status

created_at

updated_at

---

## evidences

Evidências encontradas.

Campos:

id

company_id

evidence_type

source

confidence

created_at

---

## analysis

Resultado do Investigator.

Campos:

id

company_id

summary

estimated_size

complexity

likely_pains

opportunities

created_at

---

## scores

Notas calculadas.

Campos:

id

company_id

complexity_score

pain_score

digital_score

financial_score

urgency_score

fit_score

icp_score

ranking_score

classification

created_at

---

## contacts

Contatos encontrados.

Campos:

id

company_id

name

role

email

phone

linkedin

decision_maker

---

## activities

Histórico.

Campos:

id

company_id

type

status

notes

created_at

---

# Pipeline

DISCOVERED

ANALYZED

SCORED

QUALIFIED

READY_TO_CONTACT

CONTACTED

RESPONDED

MEETING

OPPORTUNITY

WON

LOST

---

# Telas MVP

## Dashboard

* Empresas capturadas
* Qualificadas
* Prontas para contato
* Contatadas
* Reuniões
* Clientes

---

## Leads

Tabela principal.

Empresa

Cidade

Segmento

Fit

Why Now

Status

---

## Empresa

Resumo

Evidências

Dores

Oportunidades

Mensagens

Histórico

---

## Pipeline

Kanban comercial.

---

## Follow-up

Ações pendentes.

---

# Roadmap

## MVP V1

Scout

Investigator

Evidence Engine

Score Engine

Why Now Engine

Commercial Strategist

SDR

Pipeline

WhatsApp

---

## MVP V2

Closer Assistant

Preparação de reunião

Análise de objeções

Sugestão de próximos passos

---

## MVP V3

Propostas automáticas

Análise de ROI

Multiempresa

SaaS

---

# Filosofia do Produto

Não entregar listas.

Entregar oportunidades.

Não entregar contatos.

Entregar clareza.

Não entregar spam.

Entregar inteligência comercial.

Pergunta central do sistema:

"Qual empresa merece minha atenção hoje e por quê?"
