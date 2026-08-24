# Arquitetura 03 - Frontend com Domain-Driven Design (DDD)

## 1. Visão Geral
A aplicação frontend em `apps/web` (Astro + React + Tailwind v4) adota os princípios do **Domain-Driven Design (DDD)** para desacoplar a lógica de domínio financeira, regras de apresentação e chamadas de infraestrutura HTTP.

---

## 2. Camadas do Frontend DDD

```
apps/web/src/
├── domain/                      # Camada de Domínio (Pure TypeScript - Sem dependência de UI)
│   ├── entities/                # Entidades do Domínio
│   │   ├── Indicator.ts
│   │   ├── Observation.ts
│   │   └── Variation.ts
│   ├── value-objects/           # Objetos de Valor
│   │   ├── IndicatorId.ts
│   │   └── PercentageChange.ts
│   ├── services/                # Serviços de Domínio
│   │   └── VariationDomainService.ts
│   └── repositories/            # Interfaces de Repositório (Contratos)
│       └── IIndicatorRepository.ts
│
├── application/                 # Camada de Aplicação (Casos de Uso)
│   ├── use-cases/
│   │   ├── GetIndicatorsUseCase.ts
│   │   ├── GetIndicatorDetailUseCase.ts
│   │   ├── ToggleFavoriteUseCase.ts
│   │   └── SyncIndicatorsUseCase.ts
│   └── dto/
│       └── IndicatorViewModel.ts
│
├── infrastructure/              # Camada de Infraestrutura (Adapters & APIs)
│   ├── repositories/
│   │   └── HttpIndicatorRepository.ts
│   ├── mappers/
│   │   └── IndicatorMapper.ts
│   └── api/
│       └── ApiClient.ts
│
└── presentation/                # Camada de Apresentação (Astro & React)
    ├── components/              # Componentes React (KPI Cards, Charts, Filters)
    ├── hooks/                   # React Custom Hooks integrando os Use Cases
    └── pages/                   # Astro Pages & Layouts
```

---

## 3. Benefícios
- **Independência de Framework:** A lógica de cálculo de variação % e validações de data residem 100% no Domínio puro.
- **Testabilidade Superior:** Testes unitários para Entidades, Use Cases e Repositórios com Mocks atingem facilmente 100% de cobertura.
- **Manutenibilidade:** Mudanças na API REST requerem apenas ajustes no `HttpIndicatorRepository` e `IndicatorMapper`, sem afetar os componentes React nem as regras de negócio.
