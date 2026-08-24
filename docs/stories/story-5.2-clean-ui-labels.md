# Story 5.2: Limpeza de Informações Técnicas de Stack na Interface

## Status: [x] Completed

## Description
Como usuário do Pulse FX, quero uma interface limpa, profissional e focada estritamente no mercado financeiro, sem menções a tecnologias de backend/frontend (NestJS, Astro, React, Tailwind, PostgreSQL) ou rótulos de "MVP", garantindo uma experiência de produto final de alta qualidade.

## Contexto & Motivação
Atualmente, alguns componentes de apresentação exibem badges como "MVP Terminal" e no rodapé referências à stack técnica utilizada ("Desenvolvido com NestJS + Astro + React + Tailwind v4 + PostgreSQL"). Essas informações são de engenharia e devem ser removidas da camada de apresentação voltada ao usuário final, mantendo apenas identificadores de produto, nomes de séries e fontes oficiais (BCB e FRED).

## Acceptance Criteria
- [x] Remover menções a frameworks e stacks técnicas no cabeçalho e rodapé.
- [x] Atualizar badge do cabeçalho de `"MVP Terminal"` para `"Terminal Financeiro"`.
- [x] Atualizar rodapé para exibir apenas `"Pulse FX — Plataforma de Inteligência e Acompanhamento de Câmbio Oficial e Macroeconomia"` e a referência às fontes oficiais.
- [x] Garantir que nenhum componente de card ou modal exiba termos internos de engenharia de software, mantendo apenas termos financeiros e de dados abertos.
- [x] Manter 100% dos testes unitários do frontend passando.

## Tasks
1. [x] Atualizar [Header.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/Header.tsx) substituindo `"MVP Terminal"` por `"Terminal Financeiro"`.
2. [x] Atualizar [DashboardApp.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/DashboardApp.tsx) removendo a menção de stack do footer.
3. [x] Revisar [IndicatorDetailModal.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/IndicatorDetailModal.tsx) e [IndicatorCard.tsx](file:///d:/PROJETOS/Desafio/pulse-fx/apps/web/src/presentation/components/IndicatorCard.tsx) para assegurar conformidade.
4. [x] Rodar `npm run test` e `npm run build` no monorepo.

## File List
- `apps/web/src/presentation/components/Header.tsx`
- `apps/web/src/presentation/components/DashboardApp.tsx`
- `apps/web/src/pages/index.astro`
- `docs/stories/story-5.2-clean-ui-labels.md`
