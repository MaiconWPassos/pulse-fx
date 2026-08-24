# Story 3.1: Modelagem PostgreSQL e Migrations Prisma

## Status: [x] Completed

## Description
Como arquiteto de banco de dados, quero definir o modelo de dados PostgreSQL via Prisma ORM com suporte a séries temporais, metadados dos indicadores, histórico de observações e indicadores favoritos.

## Acceptance Criteria
- [x] Schema Prisma declarando entidades `Indicator`, `Observation` e `FavoriteIndicator`.
- [x] Migrations SQL versionadas geradas e executáveis em PostgreSQL.
- [x] Inclusão de dados de seed com séries iniciais catalogadas.

## File List
- [x] `apps/api/prisma/schema.prisma`
- [x] `apps/api/prisma/migrations/`
- [x] `apps/api/prisma/seed.ts`
