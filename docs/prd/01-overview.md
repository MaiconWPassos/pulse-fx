# PRD 01 - Visão Geral e Escopo: Pulse FX

## 1. Visão Geral do Produto
O **Pulse FX** é um MVP de alta precisão engenheirada para acompanhamento de taxas de câmbio (**BRL PTAX**) e indicadores macroeconômicos globais e nacionais a partir de fontes de dados abertos (**Banco Central do Brasil - BCB** e **Federal Reserve Economic Data - FRED**).

O produto fornece uma experiência centralizada para análise rápida de indicadores financeiros, exibindo últimos valores conhecidos, datas de referência oficiais, variação percentual calculada rigorosamente por regras de mercado e a capacidade de favoritar séries do interesse do usuário.

---

## 2. Objetivos Principais
- **Acurácia e Confiabilidade:** Garantir que os dados exibidos respeitem as datas de referência oficiais de cada órgão emissor (BCB e FRED).
- **Eficiência de Sincronização:** Implementar política de cache/TTL para impedir requisições desnecessárias às APIs externas.
- **Transparência Educacional:** Exibir disclaimer claro de que as informações são meramente educacionais e não constituem conselho ou recomendação de investimento.
- **Qualidade de Engenharia:** Código modular em monorepo, cobertura de testes unitários de 100%, suporte a Docker Compose e migrations PostgreSQL versionadas.

---

## 3. Escopo Funcional (MVP)
1. **Dashboard Financeiro:**
   - KPI Cards com nome da série, fonte, último valor, data de referência e badge de variação percentual com indicador visual (positivo/negativo/neutro).
   - Filtros por categoria (Câmbio, Macro Brasil, Macro EUA, Favoritos).
2. **Visão Detalhada da Série:**
   - Histórico em tabela/gráfico interativo com seleção de janela temporal (1M, 6M, 1Y, ALL).
   - Card informativo sobre limitações e metodologia da fonte de dados.
3. **Gestão de Favoritos ("Meus Indicadores"):**
   - Marcar e desmarcar séries favoritas com persistência real em PostgreSQL via API REST.
4. **Mecanismo de Sync & Cache:**
   - Atualização sob demanda com TTL (Time-To-Live) inteligente por tipo de série (diária vs mensal).
5. **Disclaimer Obrigatório:**
   - Alerta permanente no cabeçalho/rodape da aplicação.
