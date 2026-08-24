# Story 5.2: Limpeza de Informações Técnicas de Stack na Interface

## Status: [ ] Ready for Dev

## Description
Como usuário do Pulse FX, quero uma interface limpa, profissional e focada estritamente no mercado financeiro, sem menções a tecnologias de backend/frontend (NestJS, Astro, React, Tailwind, PostgreSQL) ou rótulos de "MVP", garantindo uma experiência de produto final de alta qualidade.

## Contexto & Motivação
Atualmente, alguns componentes de apresentação exibem badges como "MVP Terminal" e no rodapé referências à stack técnica utilizada ("Desenvolvido com NestJS + Astro + React + Tailwind v4 + PostgreSQL"). Essas informações são de engenharia e devem ser removidas da camada de apresentação voltada ao usuário final, mantendo apenas identificadores de produto, nomes de séries e fontes oficiais (BCB e FRED).

## Acceptance Criteria
- [ ] Remover menções a frameworks e stacks técnicas no cabeçalho e rodapé.
- [ ] Atualizar badge do cabeçalho de `"MVP Terminal"` para `"Terminal Financeiro"` ou `"Mercado & Câmbio"`.
- [ ] Atualizar rodapé para exibir apenas `"Pulse FX — Terminal de Câmbio e Indicadores Macroeconômicos"` e a referência às fontes de dados oficiais (`Banco Central do Brasil & Federal Reserve`).
- [ ] Garantir que nenhum componente de card ou modal exiba termos internos de engenharia de software, mantendo apenas termos financeiros e de dados abertos.
- [ ] Manter 100% dos testes unitários do frontend passando.

## Tasks
1. [ ] Atualizar [Header.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/Header.tsx) substituindo `"MVP Terminal"` por `"Terminal Financeiro"`.
2. [ ] Atualizar [DashboardApp.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/DashboardApp.tsx) removendo a menção de stack do footer.
3. [ ] Revisar [IndicatorDetailModal.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/IndicatorDetailModal.tsx) e [IndicatorCard.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/IndicatorCard.tsx) para assegurar conformidade.
4. [ ] Rodar `npm run test --workspace=apps/web` e `npm run build --workspace=apps/web`.

## File List
- `apps/web/src/presentation/components/Header.tsx`
- `apps/web/src/presentation/components/DashboardApp.tsx`
- `docs/stories/story-5.2-clean-ui-labels.md`
