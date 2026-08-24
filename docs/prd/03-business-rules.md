# PRD 03 - Regras de Negócio e Cálculo de Variação Percentual

## 1. Regra de Cálculo da Variação Percentual (% Change)

A variação percentual é padronizada no Dashboard e na Tela de Detalhes segundo as diretrizes abaixo:

$$\text{Variação \%} = \left( \frac{V_{\text{atual}} - V_{\text{anterior}}}{V_{\text{anterior}}} \right) \times 100$$

Onde:
- $V_{\text{atual}}$: Último valor válido e persistido para a série na data de referência oficial mais recente.
- $V_{\text{anterior}}$: Valor válido da observação $N$ períodos anteriores com dado disponível.

---

## 2. Parâmetros de Comparação por Tipo de Série

### 2.1 Séries Diárias (Câmbio PTAX USD/EUR, Treasury DGS10)
- **Denominador ($N$ períodos):** Comparar com a cotação do **dia útil anterior** ($N=1$ dia útil disponível).
- **Finais de Semana e Feriados:** Não há interpolação artificial de preços. O sistema utiliza a última observação oficial publicada pela fonte (ex.: dado de sexta-feira permanece como $V_{\text{atual}}$ durante o final de semana).

### 2.2 Séries Mensais (Fed Funds, CPI EUA, IPCA BR)
- **Denominador ($N$ períodos):** Comparar o mês mais recente divulgado com o **mês imediatamente anterior** ($N=1$ mês divulgado) e exibir também a variação acumulada de 12 meses ($N=12$ meses) na tela de detalhe.

---

## 3. Gestão de Favoritos
- Todo usuário possui uma lista persistida de `favorite_indicators` salva na tabela de banco de dados.
- O clique no ícone de estrela no frontend envia uma requisição `POST /api/v1/indicators/:id/favorite` (ou `DELETE`), persistindo a preferência imediatamente.
