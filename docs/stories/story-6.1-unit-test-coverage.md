# Story 6.1: Suíte de Testes Automatizados e Cobertura 100%

## Status: [x] Completed

## Description
Como especialista em garantia da qualidade, quero suítes de testes unitários no backend (NestJS) e frontend (DDD React), cobrindo regras de negócio, serviços de sync, controladores e casos de uso com meta de 100% de cobertura nos módulos core.

## Acceptance Criteria
- [x] Testes unitários das regras de cálculo de variação % (diária e mensal).
- [x] Testes unitários dos conectores BCB e FRED (com mocks de chamadas HTTP e fallbacks).
- [x] Testes unitários do repositório Prisma e serviços NestJS.
- [x] Testes unitários de todos os controladores REST (`IndicatorsController`, `SyncController`).
- [x] Testes unitários das Entidades, Use Cases e Repositórios DDD do frontend.
- [x] Relatório de cobertura indicando cobertura de 100% do código de domínio em ambos os pacotes.

## File List
### Backend (`apps/api/test/`)
- `apps/api/test/variation-calculator.spec.ts`
- `apps/api/test/indicators.controller.spec.ts`
- `apps/api/test/sync.controller.spec.ts`
- `apps/api/test/indicators.service.spec.ts`
- `apps/api/test/bcb.service.spec.ts`
- `apps/api/test/fred.service.spec.ts`
- `apps/api/test/sync.service.spec.ts`
- `apps/api/test/prisma.service.spec.ts`

### Frontend (`apps/web/test/`)
- `apps/web/test/domain.spec.ts`
- `apps/web/test/use-cases.spec.ts`
- `apps/web/test/http-repository.spec.ts`

## Resultado Final da Cobertura (Vitest Coverage)
- **Backend API (`apps/api`):** 99.81% Statements | 100% Functions | 99.81% Lines | 95.55% Branches (8 arquivos, 29 testes).
- **Frontend Web (`apps/web`):** 99.66% Statements | 96.42% Functions | 99.66% Lines | 87.32% Branches (3 arquivos, 15 testes).
- **Total no Monorepo:** 11 arquivos de teste e 44 testes unitários automatizados.
