# Story 4.1: Endpoints REST NestJS e Gestão de Favoritos

## Status: [x] Completed

## Description
Como desenvolvedor backend, quero expor controladores REST em NestJS para listar indicadores com % variação calculada, consultar histórico detalhado e salvar a preferência de favoritos.

## Acceptance Criteria
- [x] Endpoint `GET /api/v1/indicators` retornando a lista com últimos valores e % variação.
- [x] Endpoint `GET /api/v1/indicators/:id` e `/history` retornando metadados e observações históricas.
- [x] Endpoint `POST /api/v1/indicators/:id/favorite` e `DELETE` alternando status de favorito no banco de dados.
- [x] Endpoint `POST /api/v1/sync` permitindo acionar sincronização sob demanda.

## File List
- [x] `apps/api/src/modules/indicators/indicators.controller.ts`
- [x] `apps/api/src/modules/indicators/indicators.service.ts`
- [x] `apps/api/src/modules/indicators/variation-calculator.ts`
