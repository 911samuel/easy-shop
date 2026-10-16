# Easy Shop — E-commerce on Clean Architecture

An e-commerce web app (product catalogue, search, cart, checkout, orders and a seller area) built with Next.js. The code follows **clean architecture**: business rules live in framework-independent domain and use-case layers.

**Live demo:** [easy-shop-livid.vercel.app](https://easy-shop-livid.vercel.app)

![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-pg-4169E1?logo=postgresql&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-tests-6E9F18?logo=vitest&logoColor=white)

## Features

- Product catalogue, product detail pages (`/product/[id]`) and search
- Cart and multi-step checkout with order confirmation
- Order history and a seller area for managing products
- Form validation with React Hook Form + Zod
- JWT-based authentication with bcrypt password hashing

## Architecture

```
app/              Next.js routes, server actions, API routes (presentation)
use-cases/        cart · order · product: application business rules
domain/           entities and repository interfaces (no framework code)
infrastructure/   repositories (PostgreSQL), authentication, event bus
components/ hooks/ contexts/ store/   UI and client state
__tests__/        Vitest tests for repositories and use cases
```

Dependencies point inward: `app → use-cases → domain ← infrastructure`. This makes the business logic easy to unit-test, and the database or auth provider can be swapped without touching use cases.

## Tech stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · Radix UI / shadcn · PostgreSQL (`pg`) · Redis (`ioredis`) · Zod · JWT · Vitest · Vercel

## Run locally

```bash
pnpm install
# create .env.local with your database, Redis and JWT settings
pnpm dev                     # http://localhost:3000
pnpm vitest                  # run tests
```

## Author

**Samuel Abayizera** · [GitHub](https://github.com/911samuel)
