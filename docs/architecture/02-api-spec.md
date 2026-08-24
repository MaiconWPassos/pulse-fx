# Arquitetura 02 - Especificação das APIs REST (NestJS)

## Endpoints REST (`/api/v1`)

### 1. Healthcheck
- `GET /api/v1/health`
  - **Retorno:** `{ status: "ok", timestamp: string, database: "connected" }`

### 2. Indicadores Financeiros
- `GET /api/v1/indicators`
  - **Query Params:** `category` (optional: `fx`, `macro-br`, `macro-us`), `favoritesOnly` (optional boolean).
  - **Retorno:** Lista de DTOs com `id`, `code`, `name`, `source`, `category`, `latestValue`, `referenceDate`, `changePercent`, `isFavorite`.

- `GET /api/v1/indicators/:id`
  - **Retorno:** Detalhes completos do indicador incluindo limitações da fonte, metadados e observações históricas recentes.

- `GET /api/v1/indicators/:id/history`
  - **Query Params:** `timeframe` (`1M`, `6M`, `1Y`, `ALL`).
  - **Retorno:** `{ indicatorId: string, timeframe: string, observations: [{ date: string, value: number }] }`

- `POST /api/v1/indicators/:id/favorite`
  - **Retorno:** Status de favorito atualizado `{ indicatorId: string, isFavorite: boolean }`

- `POST /api/v1/sync`
  - **Descrição:** Endpoint para forçar sincronização sob demanda das fontes externas.
  - **Retorno:** `{ synced: boolean, count: number, timestamp: string }`
