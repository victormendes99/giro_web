# Giro

Sistema de suporte para estoque de lojas — gerencie inventário e validades para reduzir produtos vencidos.

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS + shadcn/ui
- TanStack Query + TanStack Table
- next-themes (dark/light)
- next-intl (pt/en)

## Desenvolvimento

```bash
yarn install
yarn dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Estrutura

- `src/app` — rotas e layouts
- `src/features` — regras de negócio por domínio
- `src/components` — componentes genéricos / UI
- `src/lib` — utilitários e client HTTP
- `src/providers` — providers da aplicação
- `src/i18n` — traduções

Dados iniciais são mockados; a API FastAPI será integrada depois.

## Login mock

- Email: `admin@giro.app`
- Senha: `giro123`
