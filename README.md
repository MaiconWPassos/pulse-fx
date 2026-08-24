# Pulse FX — Terminal de Câmbio e Indicadores Macroeconômicos

**Pulse FX** é um MVP de alta confiabilidade para acompanhamento de taxas de câmbio (**BRL PTAX**) e indicadores macroeconômicos globais e nacionais integrando dados abertos do **Banco Central do Brasil (BCB)** e do **Federal Reserve Economic Data (FRED)**.

---

## 1. Quick Start com Docker Compose 

### Pré-requisitos
- Docker & Docker Compose instalados.
- Node.js v24+ (opcional para desenvolvimento local sem container).

### Executando com Docker Compose (< 5 minutos)

```bash
# 1. Copie o arquivo de variáveis de ambiente
cp .env.example .env

# 2. (Opcional) Configure sua chave da API do FRED no arquivo .env
# Registre-se gratuitamente em: https://fredaccount.stlouisfed.org/apikeys
# NOTA: Caso não informe a chave, o Pulse FX utilizará dados históricos locais resilientes sem interromper a execução.
FRED_API_KEY="sua_chave_aqui"

# 3. Suba todos os containers (PostgreSQL, NestJS API e Astro Web)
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
- **Backend REST API (NestJS):** [http://localhost:3000/api/v1/indicators](http://localhost:3000/api/v1/indicators)
- **API Healthcheck:** [http://localhost:3000/api/v1/health](http://localhost:3000/api/v1/health)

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
