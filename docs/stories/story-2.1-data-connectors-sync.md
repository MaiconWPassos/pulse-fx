# Story 2.1: Conectores BCB e FRED com Motor de Sincronização

## Status: [x] Completed

## Description
Como desenvolvedor backend, quero implementar conectores com resiliência para as APIs públicas do BCB (PTAX e SGS) e FRED (St. Louis Fed) com mecanismo de cache/TTL para persistir observações macroeconômicas de forma eficiente.

## Acceptance Criteria
- [x] Conector BCB Olinda PTAX baixando cotações de Dólar e Euro.
- [x] Conector BCB SGS obtendo taxas Selic e IPCA.
- [x] Conector FRED obtendo juros americanos (FEDFUNDS), CPI e Treasury 10Y (DGS10) com fallback gracioso se a chave for omitida.
- [x] Motor de sync controlando intervalo mínimo (TTL) entre consultas externas.

## File List
- [x] `apps/api/src/modules/sync/bcb.service.ts`
- [x] `apps/api/src/modules/sync/fred.service.ts`
- [x] `apps/api/src/modules/sync/sync.service.ts`
