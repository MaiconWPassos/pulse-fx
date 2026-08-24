# Story 8.1: Documentação Interativa da API com Scalar

## Status: [x] Completed

## Description
Como desenvolvedor consumidor ou avaliador da API Pulse FX, quero uma documentação interativa, moderna e estilizada com **Scalar** (`/api/docs`), permitindo explorar contratos OpenAPI, esquemas de DTOs e testar requisições em tempo real.

## Acceptance Criteria
- [x] Instalar `@nestjs/swagger` e `@scalar/nestjs-api-reference` em `apps/api`.
- [x] Configurar DocumentBuilder OpenAPI no `main.ts` com informações de versão, descrição, tags e servidores.
- [x] Decorar controllers e DTOs com `@ApiTags`, `@ApiOperation`, `@ApiResponse`, `@ApiQuery`, `@ApiParam`.
- [x] Expor a interface interativa do Scalar em `/api/docs` e `/api/docs-json` com tema dark `purple`.
- [x] Garantir 100% de aprovação na suíte de testes unitários.

## File List
- `apps/api/src/main.ts`
- `apps/api/src/modules/indicators/indicators.controller.ts`
- `apps/api/src/modules/sync/sync.controller.ts`
- `docs/stories/story-8.1-scalar-api-docs.md`
