# Story 8.2: Observabilidade Full-Stack com Grafana e Tempo (OpenTelemetry)

## Status: [x] Completed

## Description
Como engenheiro de operações e desenvolvedor, quero que o frontend e a API exportem traces via OpenTelemetry para o **Grafana Tempo**, com painéis pré-provisionados no **Grafana** (`http://localhost:3001`), permitindo diagnosticar latência, requisições externas ao BCB/FRED e queries no PostgreSQL.

## Acceptance Criteria
- [x] Configurar Grafana, Tempo e Prometheus no `docker-compose.yml`.
- [x] Provisionar automaticamente datasources do Tempo e Prometheus.
- [x] Provisionar dashboard pré-configurado do Pulse FX em `grafana/dashboards/pulse-fx-overview.json`.
- [x] Integrar traces do backend NestJS e frontend Astro/React via OTLP na porta `4318`.
- [x] Habilitar acesso imediato sem necessidade de cadastro ou telas de signup.
- [x] Validar 100% de testes unitários.

## File List
- `docker-compose.yml`
- `grafana/tempo-config.yaml`
- `grafana/prometheus.yml`
- `grafana/provisioning/datasources/datasources.yaml`
- `grafana/provisioning/dashboards/dashboards.yaml`
- `grafana/dashboards/pulse-fx-overview.json`
- `docs/stories/story-8.2-grafana-observability.md`
