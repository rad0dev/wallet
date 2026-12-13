# wallet

Wallet is an application for managing personal savings. It helps with tracking profit from many kinds of investments and organizing them in one place.

## Stack

| Part      | Technologies                                                                                          |
| --------- | ----------------------------------------------------------------------------------------------------- |
| Frontend  | TypeScript, React 19, Vite 8, TanStack Router, TanStack Form, zod 4, axios, Tailwind CSS 4, shadcn/ui |
| Backend   | TypeScript, Node.js, Express 5, Prisma 7, PostgreSQL 18, zod 4, decimal.js, date-fns                  |
| Contracts | zod                                                                                                   |

## Running locally

Requirements: Node.js and Docker.

Install dependencies in the root folder:

```bash
npm install
```

Create the backend environment file, start PostgreSQL, apply the migrations and generate the Prisma client:

```bash
cd backend
cp .env.example .env
docker compose up -d
npx prisma migrate deploy
npx prisma generate
cd ..
```

Create the frontend environment file:

```bash
cd frontend
cp .env.example .env
cd ..
```

Start the backend and the frontend in two terminals:

```bash
npm run dev -w backend
npm run dev -w frontend
```

## Status

Work in progress. Currently supports term deposits, savings accounts and Polish government bonds.
