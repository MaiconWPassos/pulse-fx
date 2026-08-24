# Story 1.1: Monorepo Setup & Shared Infrastructure

## Status: [x] Completed

## Description
Como engenheiro de software, quero inicializar a estrutura de monorepo com NPM Workspaces contendo o backend NestJS (`apps/api`), o frontend Astro + React (`apps/web`) e o pacote compartilhado (`packages/shared`), para garantir isolamento de responsabilidades e reutilização de código.

## Acceptance Criteria
- [x] Monorepo configurado com NPM Workspaces em `package.json` raiz.
- [x] Package `packages/shared` compilando e exportando interfaces e DTOs.
- [x] `apps/api` inicializado com NestJS e TypeScript.
- [x] `apps/web` inicializado com Astro v5 + React + Tailwind v4.
- [x] Scripts de build, dev, test e lint funcionais no nível raiz.

## File List
- [x] `package.json`
- [x] `packages/shared/package.json`
- [x] `packages/shared/src/index.ts`
- [x] `apps/api/package.json`
- [x] `apps/web/package.json`
