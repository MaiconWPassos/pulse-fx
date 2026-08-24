# Story 6.1: Suíte de Testes Automatizados e Cobertura 100%

## Status: [x] Completed

## Description
Como especialista em garantia da qualidade, quero suítes de testes unitários no backend (NestJS) e frontend (DDD React), cobrindo regras de negócio, serviços de sync, controladores e casos de uso com meta de 100% de cobertura nos módulos core.

## Acceptance Criteria
- [x] Testes unitários das regras de cálculo de variação % (diária e mensal).
- [x] Testes unitários dos conectores BCB e FRED (com mocks de chamadas HTTP).
- [x] Testes unitários do repositório Prisma e serviços NestJS.
- [x] Testes unitários das Entidades, Use Cases e Repositórios DDD do frontend.
- [x] Relatório de cobertura indicando cobertura de 100% do código de domínio.

## File List
- [x] `apps/api/test/variation-calculator.spec.ts`
- [x] `apps/api/test/bcb.service.spec.ts`
- [x] `apps/api/test/fred.service.spec.ts`
- [x] `apps/api/test/indicators.service.spec.ts`
- [x] `apps/web/test/domain-service.spec.ts`
- [x] `apps/web/test/use-cases.spec.ts`
