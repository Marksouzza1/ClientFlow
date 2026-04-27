# SalesFlow CRM

Monorepo do SalesFlow CRM, preparado para separar frontend, backend e codigo compartilhado.

## Estrutura

```txt
salesflow-crm/
├── apps/
│   ├── web/      # Frontend Next.js
│   └── api/      # Backend futuro
├── packages/
│   └── shared/   # Tipos e utilitarios compartilhados futuros
├── package.json
└── README.md
```

## Status atual

- `apps/web`: frontend inicial em Next.js, React, TypeScript, TailwindCSS e base Shadcn/UI.
- `apps/api`: pasta reservada para a API futura. Backend ainda nao implementado.
- `packages/shared`: pacote reservado para tipos, schemas e utilitarios que poderao ser usados por frontend e backend.

## Comandos

Instalar dependencias:

```bash
npm install
```

Rodar o frontend:

```bash
npm run dev
```

Validar o frontend:

```bash
npm run lint
npm run build
```

## Observacoes

Neste momento nao ha banco, Prisma, autenticacao real ou API implementada. As telas usam dados mockados e estao prontas para integracao futura.
