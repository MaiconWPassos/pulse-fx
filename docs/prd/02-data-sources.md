# PRD 02 - Fontes de Dados e Política de Sincronização

## 1. Fontes de Dados Integradas

### 1.1 Banco Central do Brasil (BCB)
- **API Olinda (PTAX):** Taxas de Câmbio oficiais PTAX (USD/BRL e EUR/BRL).
  - *Endpoint:* `https://olinda.bcb.gov.br/olinda/servico/PTAX/versao/v1/odata/...`
  - *Frequência:* Diária (dias úteis bancários no Brasil).
  - *Justificativa (2-5 linhas):* O câmbio PTAX do BCB é a referência oficial para contratos e contabilidade no Brasil. Acompanhar a cotação oficial do Dólar e do Euro em relação ao Real permite entender a pressão cambial sobre custos de importação e inflação nacional.
- **SGS (Sistema Gerenciador de Séries Temporais):** taxa SELIC Meta (Código 432) e Inflação IPCA acumulada 12m (Código 13522).
  - *Endpoint:* `https://api.bcb.gov.br/dados/serie/bcdata.sgs.{codigo}/dados...`
  - *Frequência:* Diária / Mensal.
  - *Justificativa (2-5 linhas):* A taxa SELIC é a taxa básica de juros da economia brasileira, influenciando renda fixa e crédito. O IPCA mede a inflação oficial do país. Monitorar a dupla SELIC/IPCA é essencial para avaliar o juro real do Brasil.

### 1.2 Federal Reserve Economic Data (FRED)
- **FEDFUNDS (Effective Federal Funds Rate):** Taxa de juros básica dos EUA.
  - *Endpoint:* `https://api.stlouisfed.org/fred/series/observations?series_id=FEDFUNDS...`
  - *Frequência:* Mensal.
  - *Justificativa (2-5 linhas):* A taxa de juros do Federal Reserve determina o custo global do dólar. Elevações nos juros americanos atraem capital para os EUA, impactando diretamente emergentes e elevando a pressão sobre o Dólar/BRL.
- **CPIAUCSL (Consumer Price Index for All Urban Consumers):** Inflação nos EUA.
  - *Endpoint:* `https://api.stlouisfed.org/fred/series/observations?series_id=CPIAUCSL...`
  - *Frequência:* Mensal.
  - *Justificativa (2-5 linhas):* O CPI americano mensura a variação de preços ao consumidor nos EUA, sendo a métrica primária acompanhada pelo Fed para decisões de política monetária global.
- **DGS10 (10-Year Treasury Constant Maturity Rate):** Rendimento das T-Notes de 10 anos.
  - *Endpoint:* `https://api.stlouisfed.org/fred/series/observations?series_id=DGS10...`
  - *Frequência:* Diária.
  - *Justificativa (2-5 linhas):* A Treasury de 10 anos é o benchmark global de ativo livre de risco. Flutuações na Treasury de 10 anos redefinem o valuation de ações e moedas globalmente.

---

## 2. Política de Sincronização e Cache
Para evitar requisições redundantes ou exceder cotas das APIs públicas:
- **Séries Diárias (FX e DGS10):** TTL de cache de 1 hora no backend. O job de sync executa no máximo 1x a cada 60 minutos ou via acionamento manual.
- **Séries Mensais (Selic/IPCA/CPI/FedFunds):** TTL de cache de 6 horas no backend.
- **Resiliência:** Se a API externa falhar ou não houver `FRED_API_KEY`, o conector utiliza um provedor de contingência resiliente com dados históricos locais sem interromper o serviço.
