# Análise Técnica & PRD: Documentação Interativa com Scalar & Observabilidade com Grafana

## 1. Visão Geral & Objetivos
Este documento formaliza a arquitetura e especificações para:
1. **Documentação Interativa de API com Scalar (`/api/docs`):** Interface moderna, rápida e esteticamente refinada baseada na especificação OpenAPI 3.0.
2. **Observabilidade Full-Stack com Grafana, Tempo & Prometheus:** Monitoramento de traces distribuídos via OpenTelemetry (OTel), métricas de performance e dashboards pré-provisionados.

---

## 2. Documentação da API com Scalar

### Motivação & Vantagens do Scalar
- **Visual Moderno e Tematizável:** Interface moderna com tema Dark integrado.
- **Cliente de Testes Integrado:** Permite testar endpoints REST (`GET /api/v1/indicators`, `POST /api/v1/sync`, `POST /api/v1/indicators/:id/favorite`) com gerador de snippets em cURL, JavaScript, Python, etc.
- **OpenAPI 3.0 & NestJS:** Integração nativa com `@nestjs/swagger` e `@scalar/nestjs-api-reference`.

### Especificação de Roteamento
- **Endpoint da Documentação:** `http://localhost:3000/api/docs`
- **Schema OpenAPI em JSON:** `http://localhost:3000/api/docs-json`

---

## 3. Observabilidade Full-Stack com Grafana & Tempo

### Arquitetura de Observabilidade
O Pulse FX adota o padrão de ouro da indústria:
- **Grafana (`http://localhost:3001`):** Painel unificado com acesso anônimo pré-configurado e dashboard pré-carregado (`pulse-fx-overview`).
- **Grafana Tempo (`http://localhost:3200`):** Backend de **Distributed Tracing** de altíssima performance recebendo traces OpenTelemetry OTLP nas portas `4317` (gRPC) e `4318` (HTTP).
- **Prometheus (`http://localhost:9090`):** Coleta de métricas e status de saúde dos serviços.

```
┌────────────────────────────────┐
│   Frontend Web (Astro/React)   │
│   OTel Web Fetch Tracer        │
└───────────────┬────────────────┘
                │ HTTP OTLP Traces (4318)
                ▼
┌────────────────────────────────┐       ┌────────────────────────────────┐
│      Backend API (NestJS)      │──────▶│      Grafana Tempo (4318)      │
│      OTel Node SDK + Prisma    │       └───────────────┬────────────────┘
└───────────────┬────────────────┘                       │
                │ SQL Queries                            ▼
                ▼                                ┌───────────────┐
┌────────────────────────────────┐               │    Grafana    │
│      PostgreSQL Database       │               │ Dashboard:3001│
└────────────────────────────────┘               └───────────────┘
```

---

## 4. Como Acessar o Grafana
1. Abra **[http://localhost:3001](http://localhost:3001)** no navegador.
2. O dashboard **`Pulse FX — Visão Geral & APM Dashboard`** já abre carregado imediatamente com:
   - **OpenTelemetry Traces & Spans (Tempo APM)**: Pesquisa e visualização em cascata de requisições.
   - **Status dos Serviços Monitorados**: Indicador em tempo real do estado dos containers.
   - **Uptime & Métricas Operacionais**.
