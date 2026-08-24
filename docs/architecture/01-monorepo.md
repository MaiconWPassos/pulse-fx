# Arquitetura 01 - Estrutura do Monorepo e Tecnologias

## 1. Stack Tecnológica
- **Backend:** NestJS, Node.js v24+, TypeScript, Prisma ORM, Vitest, PostgreSQL.
- **Frontend:** Astro v5, React 19, Tailwind CSS v4, Lucide React, Vitest + React Testing Library.
- **Infraestrutura:** Docker, Docker Compose, PostgreSQL 16 Alpine.

---

## 2. Estrutura do Monorepo (NPM Workspaces)
```
pulse-fx/
├── apps/
│   ├── api/                    # Servidor NestJS
│   │   ├── prisma/             # Schema e migrations PostgreSQL
│   │   ├── src/                # Controllers, Services, Gateways, DTOs
│   │   └── test/               # Suíte de testes unitários Vitest
│   └── web/                    # Aplicação Web Astro + React + Tailwind v4
│       ├── src/                # Componentes React, Páginas Astro, Layouts
│       └── test/               # Testes de componentes React e hooks
├── packages/
│   └── shared/                 # DTOs, Enums e Tipos compartilhados
├── docker-compose.yml          # Orquestração de containers
├── package.json                # Scripts raiz e workspaces
└── README.md                   # Instruções completas do repositório
```
