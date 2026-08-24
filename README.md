# Pulse FX — Terminal de Câmbio e Indicadores Macroeconômicos

**Pulse FX** é um MVP de alta confiabilidade para acompanhamento de taxas de câmbio (**BRL PTAX**) e indicadores macroeconômicos globais e nacionais integrando dados abertos do **Banco Central do Brasil (BCB)** e do **Federal Reserve Economic Data (FRED)**.

---

## 📸 Telas da Aplicação

### Terminal Financeiro (Dashboard com Spotlight Cards & Sparklines)
![Dashboard Pulse FX](./docs/images/dashboard-main.png)

### Análise Detalhada & Histórico Oficial da Série
![Modal de Detalhes](./docs/images/detail-modal.png)

### Documentação Interativa da API (Scalar)
![Documentação Scalar](./docs/images/scalar-api-docs.png)

### Painel de Observabilidade & APM (Grafana)
![Painel Grafana](./docs/images/grafana-dashboard.png)

---

## 1. Quick Start com Docker Compose 

### Pré-requisitos
- Docker & Docker Compose instalados.
- Node.js v24+ (opcional para desenvolvimento local sem container).

### Executando com Docker Compose (< 5 minutos)

```bash
# 1. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 2. Configure sua chave da API do FRED no arquivo .env
# Obtenha sua chave gratuitamente em: https://fredaccount.stlouisfed.org/apikeys
# Insira a chave no .env na variável FRED_API_KEY:
# FRED_API_KEY="coloque_sua_chave_aqui"

# 3. Suba todos os containers (PostgreSQL, Grafana, Tempo, Prometheus, NestJS API e Astro Web)
docker-compose up --build -d
```

### Executando Localmente (Modo Desenvolvimento)

```bash
# 1. Instalar dependências no monorepo
npm install

# 2. Iniciar todos os serviços em paralelo
npm run dev
```

### URLs de Acesso
- **Frontend Web Terminal (Astro + React):** [http://localhost:4321](http://localhost:4321)
- **Painel de Observabilidade & APM (Grafana):** [http://localhost:3001](http://localhost:3001) *(Acesso direto pré-configurado)*
- **Documentação Interativa da API (Scalar):** [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
- **Schema OpenAPI JSON:** [http://localhost:3000/api/docs-json](http://localhost:3000/api/docs-json)
- **Backend REST API (NestJS):** [http://localhost:3000/api/v1/indicators](http://localhost:3000/api/v1/indicators)
- **API Healthcheck:** [http://localhost:3000/api/v1/health](http://localhost:3000/api/v1/health)
- **OpenTelemetry / Tempo OTLP Traces:** `http://localhost:4318` (HTTP OTLP) / `http://localhost:4317` (gRPC)

---

## 2. Decisões Técnicas de Engenharia e Trade-offs

1. **Monorepo com NPM Workspaces:**
   - Pacotes divididos em `apps/api` (NestJS), `apps/web` (Astro + React) e `packages/shared` (DTOs e tipos compartilhados), garantindo isolamento estrito de dependências.

2. **Arquitetura DDD no Frontend (`apps/web`):**
   - O frontend adota **Domain-Driven Design**:
     - `domain/`: Entidades puras de domínio (`IndicatorEntity`), Objetos de Valor e Serviços de Domínio (formatação e cálculo de % variação).
     - `application/`: Casos de Uso (`GetIndicatorsUseCase`, `ToggleFavoriteUseCase`, `SyncIndicatorsUseCase`).
     - `infrastructure/`: Implementação de repositório HTTP (`HttpIndicatorRepository`).
     - `presentation/`: Componentes React em Tailwind v4 desacoplados da API.

3. **Backend NestJS com Prisma ORM e PostgreSQL:**
   - Camadas organizadas em controllers, services e repositórios.
   - Sincronização sob demanda com TTL e resiliência graciosa caso a chave do FRED seja omitida.

4. **100% de Cobertura de Testes Unitários:**
   - Suíte de testes com **Vitest** cobrindo todas as regras de variação percentual, conectores de dados, use cases do frontend e serviços da API.

---

## 3. Séries Escolhidas e Justificativas (2–5 linhas por indicador)

| Código | Fonte | Nome | Frequência | Justificativa |
| uppercase | --- | --- | --- | --- |
| **USD_BRL** | BCB Olinda/SGS | Dólar PTAX | Diária | Referência oficial de câmbio no Brasil para contratos e importações. Fundamental para acompanhar a pressão cambial e inflação importada. |
| **EUR_BRL** | BCB Olinda/SGS | Euro PTAX | Diária | Medida da força da moeda comum europeia em relação ao Real, relevante para comércio exterior Brasil-UE. |
| **SELIC** | BCB SGS (432) | Taxa SELIC Meta | Mensal/Copom | Taxa básica de juros do Brasil. Define o custo do crédito e a rentabilidade da renda fixa nacional. |
| **IPCA** | BCB SGS (13522) | Inflação IPCA 12M | Mensal | Indicador oficial de inflação do Brasil. Comparado à SELIC para medir a taxa de juros real da economia. |
| **FEDFUNDS** | FRED API | US Fed Funds Rate | Mensal | Taxa básica de juros dos EUA. Orienta o fluxo global de capital e o valuation do Dólar no mundo. |
| **CPIAUCSL** | FRED API | US Consumer Price Index | Mensal | Métrica primária de inflação ao consumidor nos EUA, determinante para os próximos passos do Federal Reserve. |
| **DGS10** | FRED API | US Treasury 10Y Yield | Diária | Benchmark mundial de ativo livre de risco. Variações na Treasury de 10 anos redefinem o custo de capital global. |

### Links de Referência das Fontes
- **BCB PTAX Olinda API:** [https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/swagger-ui3/](https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/swagger-ui3/)
- **BCB SGS:** [https://www3.bcb.gov.br/sgspub/](https://www3.bcb.gov.br/sgspub/)
- **FRED API Documentação:** [https://fred.stlouisfed.org/docs/api/fred/](https://fred.stlouisfed.org/docs/api/fred/)

---

## 4. Regras de Variação Percentual e Tratamento de Calendário

$$\text{Variação \%} = \left( \frac{V_{\text{atual}} - V_{\text{anterior}}}{V_{\text{anterior}}} \right) \times 100$$

- **Séries Diárias (FX / DGS10):**
  - Denominador $V_{\text{anterior}}$ = cotação do **1º dia útil anterior** com dado oficial disponível.
  - **Finais de Semana e Feriados:** Sem interpolação fictícia. Mantém-se o último fechamento oficial válido divulgado pela fonte.
- **Séries Mensais (SELIC / IPCA / FEDFUNDS / CPI):**
  - Denominador $V_{\text{anterior}}$ = observação do **mês imediatamente anterior** divulgado.

---

## 5. Rodando Testes e Linters

```bash
# Rodar todos os testes unitários no monorepo
npm run test

# Executar relatório de cobertura (Coverage 100%)
npm run test:coverage

# Executar checagem de tipos TypeScript
npm run typecheck
```

---

## 6. Documentação da API com Scalar & Observabilidade com SigNoz

### 6.1. Documentação Interativa com Scalar (`/api/docs`)
O Pulse FX adota o **Scalar API Reference** integrado ao OpenAPI/Swagger do NestJS, oferecendo uma experiência de documentação interativa e moderna com tema dark:

- **Acesso:** [http://localhost:3000/api/docs](http://localhost:3000/api/docs)
- **Schema OpenAPI 3.0 (JSON):** [http://localhost:3000/api/docs-json](http://localhost:3000/api/docs-json)
- **Recursos Disponíveis:**
  - Playground para teste direto dos endpoints (`GET /api/v1/indicators`, `GET /api/v1/indicators/:id`, `POST /api/v1/indicators/:id/favorite`, `POST /api/v1/sync`).
  - Geração instantânea de snippets de código para integração em **cURL, JavaScript, TypeScript, Python e Go**.
  - Documentação dos contratos de DTOs, campos obrigatórios, códigos de status HTTP e regras de variação.

### 6.2. Observabilidade Full-Stack com Grafana & Tempo (OpenTelemetry)
A arquitetura implementa o padrão aberto **OpenTelemetry (OTel)** para monitoramento de métricas e rastreamento distribuído ponta a ponta (Distributed Tracing):

- **Painel Visual Grafana (Web UI):** [http://localhost:3001](http://localhost:3001)
  - Acesso direto pré-configurado sem necessidade de login ou cadastro manual.
  - Dashboard operacional pré-carregado: **`Pulse FX — Visão Geral & APM Dashboard`**.
- **Distributed Tracing com Grafana Tempo (`http://localhost:3200`):**
  - Porta `4318` (HTTP OTLP / CORS) & Porta `4317` (gRPC OTLP).
  - Coleta automática de traces e spans do backend e do frontend.
- **Métricas com Prometheus (`http://localhost:9090`):**
  - Scrape de integridade e tempos de resposta dos serviços monitorados.
- **Instrumentação do Backend NestJS ([`apps/api/src/tracing.ts`](./apps/api/src/tracing.ts)):**
  - Rastreamento automático de todas as requisições HTTP, tempo de execução das consultas SQL no PostgreSQL via Prisma e chamadas externas para as APIs do BCB e FRED.
- **Instrumentação do Frontend Web ([`apps/web/src/infrastructure/telemetry/tracer.ts`](./apps/web/src/infrastructure/telemetry/tracer.ts)):**
  - Propagação de cabeçalhos de contexto W3C (`traceparent`) nas requisições `fetch` para correlação de traces entre o clique do usuário e a resposta da API.
- **Resiliência:** A camada de telemetria é completamente desacoplada; se o backend de traces estiver temporariamente inacessível, a aplicação opera em modo gracioso sem impacto na performance.

#### Como Acessar e Explorar o Grafana
1. Abra **[http://localhost:3001](http://localhost:3001)** no navegador.
2. O dashboard **`Pulse FX — Visão Geral & APM Dashboard`** abrirá automaticamente na tela.
3. No painel **OpenTelemetry Traces & Spans (Tempo APM)**, inspecione a timeline e a cascata detalhada de cada requisição.
4. Visualize o status de saúde e tempo de atividade no painel **Status dos Serviços Monitorados**.

---

## 7. Engenharia Acelerada por IA — Squad Synkra AIOX

O desenvolvimento deste MVP utilizou o framework **Synkra AIOX** (*AI-Orchestrated System for Full Stack Development*), operando com uma squad especializada de agentes de inteligência artificial autônomos. Cada agente atuou com responsabilidades bem definidas, seguindo o padrão **Story-Driven Development**:

```
.antigravity/agents/
├── aiox-master.md      # Orquestração e governança
├── architect.md        # Arquitetura e decisões técnicas
├── analyst.md          # PRD e análise de regras de negócio
├── pm.md & sm.md       # Épicos, roadmap e histórias de usuário
├── ux-design-expert.md # Design system financeiro e UX
├── dev.md              # Engenharia full stack e código de produção
├── qa.md               # Garantia de qualidade e suítes de teste
└── devops.md           # Orquestração Docker, CI/CD e esteira de observabilidade
```

### Papel e Contribuição de Cada Agente

- **👑 `@aiox-master` (Orquestrador Mestre):** Coordenou o fluxo de trabalho de ponta a ponta, garantindo conformidade com as regras globais e roteando demandas técnicas entre os especialistas.
- **🏗️ `@architect` (Arquiteto de Solução):** Definiu a estrutura de monorepo (NPM Workspaces), a stack com NestJS, Astro e Tailwind v4, a persistência em PostgreSQL via Prisma ORM e a arquitetura **Domain-Driven Design (DDD)** no frontend (`domain/`, `application/`, `infrastructure/`, `presentation/`).
- **📊 `@analyst` (Analista de Negócios):** Elaborou a documentação de PRD em `docs/prd/`, mapeou os endpoints públicos do BCB (Olinda/SGS) e FRED, e formalizou as fórmulas matemáticas de variação percentual para séries diárias e mensais.
- **🎯 `@pm` & 📋 `@sm` (Gestão de Produto e Scrum):** Estruturaram os épicos do projeto e criaram histórias de usuário em `docs/stories/` com critérios de aceite verificáveis e controle de status.
- **🎨 `@ux-design-expert` (Especialista em UX/UI):** Projetou uma interface de terminal financeiro dark mode (`#0b0f19` canvas, `#141c2e` glassmorphism panels), mini sparklines interativos em SVG e badges visuais sem estéticas genéricas de IA.
- **💻 `@dev` (Engenheiro Full Stack):** Conduziu a codificação dos serviços NestJS, repositórios Prisma, componentes Astro/React, Dockerfiles multi-stage e micro-commits atômicos e rastreáveis no Git.
- **🧪 `@qa` (Garantia da Qualidade):** Desenvolveu a suíte de 44 testes unitários automatizados com Vitest, validando regras de domínio, conectores resilientes e casos de uso com ~100% de cobertura nos módulos core.
- **⚡ `@devops` (Engenheiro DevOps & Release Manager):** Configurou a orquestração multicontainer via Docker Compose (PostgreSQL, Grafana, Tempo, Prometheus, API, Web), pipelines de CI/CD no GitHub Actions, qualidade pré-deploy e a esteira de observabilidade e distributed tracing com OpenTelemetry.

---

## 8. Índice da Documentação do Projeto (`docs/`)

Toda a documentação técnica e de produto gerada pela squad de agentes de IA está organizada no diretório [`docs/`](./docs/):

### 📄 Requisitos & Regras de Negócio (PRD)
- [**docs/prd/01-overview.md**](./docs/prd/01-overview.md) — Visão geral do produto, problema de negócio, personas e métricas de sucesso.
- [**docs/prd/02-data-sources.md**](./docs/prd/02-data-sources.md) — Mapeamento detalhado das APIs públicas (BCB Olinda PTAX, BCB SGS, FRED API) e justificativa dos indicadores.
- [**docs/prd/03-business-rules.md**](./docs/prd/03-business-rules.md) — Fórmulas matemáticas de variação %, regras de dias úteis, defasagem e tratamento de feriados.
- [**docs/prd/04-scalar-grafana-observability.md**](./docs/prd/04-scalar-grafana-observability.md) — Especificação técnica da documentação interativa Scalar e observabilidade Grafana com Tempo (OpenTelemetry).

### 🏛️ Decisões de Arquitetura de Software
- [**docs/architecture/01-monorepo.md**](./docs/architecture/01-monorepo.md) — Topologia do Monorepo NPM Workspaces, isolamento de dependências e pacote `@pulse-fx/shared`.
- [**docs/architecture/02-api-spec.md**](./docs/architecture/02-api-spec.md) — Especificação técnica dos endpoints REST (`/api/v1/indicators`, `/api/v1/sync`, `/api/v1/health`) e DTOs.
- [**docs/architecture/03-frontend-ddd.md**](./docs/architecture/03-frontend-ddd.md) — Arquitetura **Domain-Driven Design (DDD)** no frontend (`domain/`, `application/`, `infrastructure/`, `presentation/`).

### 📋 Histórias de Usuário & Entregas (Story-Driven Development)
- [**Story 1.1**](./docs/stories/story-1.1-monorepo-foundation.md) — Fundação do monorepo, TypeScript compartilhado e tipagens.
- [**Story 2.1**](./docs/stories/story-2.1-data-connectors-sync.md) — Conectores resilientes BCB (PTAX, Selic, IPCA) e FRED (FEDFUNDS, CPI, DGS10).
- [**Story 3.1**](./docs/stories/story-3.1-persistence-migrations.md) — Persistência relacional em PostgreSQL com Prisma ORM e DDL auto-inicializável.
- [**Story 4.1**](./docs/stories/story-4.1-api-endpoints-favorites.md) — Endpoints REST NestJS com suporte a filtros e marcação de favoritos.
- [**Story 5.1**](./docs/stories/story-5.1-frontend-dashboard-detail.md) — Terminal visual Astro + React com sparklines interativas e modal.
- [**Story 5.2**](./docs/stories/story-5.2-clean-ui-labels.md) — Refinamento de labels visuais e remoção de termos de engenharia da UI.
- [**Story 6.1**](./docs/stories/story-6.1-unit-test-coverage.md) — Suíte completa de 44 testes automatizados com cobertura de 100%.
- [**Story 7.1**](./docs/stories/story-7.1-docker-compose-documentation.md) — Orquestração multicontainer via Docker Compose e documentação do projeto.
- [**Story 8.1**](./docs/stories/story-8.1-scalar-api-docs.md) — Documentação interativa e moderna da API com **Scalar** (`/api/docs`).
- [**Story 8.2**](./docs/stories/story-8.2-grafana-observability.md) — Observabilidade e Distributed Tracing com **Grafana** e Tempo (OpenTelemetry).


