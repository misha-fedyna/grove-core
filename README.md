# grove-core

Backend API for Grove, a personal financial planning app.

Stack: NestJS 11, Prisma 7, PostgreSQL (Supabase), Swagger.

## Setup

```bash
yarn install
cp .env.example .env
yarn prisma:generate
yarn start:dev
```

Swagger UI: http://localhost:4000/api, OpenAPI JSON: http://localhost:4000/api-json

`DATABASE_URL` is the Supabase pooled connection (runtime), `DIRECT_URL` is the direct connection (Prisma migrations).
