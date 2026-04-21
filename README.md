# Sample Task Manager API

NestJS + Prisma API with:

- JWT auth
- users
- tasks
- PostgreSQL

## Prerequisites

- Node.js
- Yarn
- PostgreSQL

You can satisfy PostgreSQL in either of these ways:

1. Docker: use the included `compose.yaml`
2. Local Postgres service: point `DATABASE_URL` at your local role/database

## Setup

### Option A: Docker Postgres

```bash
cp .env.example .env
yarn db:up
npx prisma migrate dev --name init
yarn start:dev
```

The default `.env.example` is configured for the Docker database:

- host: `localhost`
- port: `5432`
- database: `task_manager`
- user: `postgres`
- password: `postgres`

### Option B: Local Postgres

If you already have PostgreSQL running locally, set `DATABASE_URL` to a valid local connection string, for example:

```env
DATABASE_URL="postgresql://YOUR_LOCAL_USER@localhost:5432/task_manager?schema=public"
```

Then create the database and start the app:

```bash
createdb task_manager
npx prisma migrate dev --name init
yarn start:dev
```

On macOS with Homebrew, if PostgreSQL is installed but not running:

```bash
brew services start postgresql@18
```

## Useful Commands

```bash
yarn db:up
yarn db:down
yarn db:logs
yarn db:migrate
yarn start:dev
```
# task-manager
