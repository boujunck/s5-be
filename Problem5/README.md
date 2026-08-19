# Problem6 — Task CRUD API

Express + TypeScript CRUD API for a `Task` resource, backed by SQLite via Drizzle ORM.

## Stack

- Express 5 (TypeScript)
- SQLite (file-based) via Drizzle ORM + `better-sqlite3`
- Zod for request validation
- Vitest + Supertest for smoke tests

## Architecture

Layered: `routes` → `controllers` → `services` (business logic) → `repository` (interface + Drizzle implementation) → `db` (schema/client). The service depends on the `TaskRepository` interface, not on Drizzle directly, so the storage layer can be swapped without touching business logic.

```
src/
  db/            drizzle schema, client, migration runner
  validation/    zod schemas
  repositories/  TaskRepository interface + Drizzle implementation
  services/      TaskService (use-cases, throws NotFoundError)
  controllers/   request/response handling
  routes/        express routers
  middleware/    validate(), centralized error handler, 404
  errors/        AppError, NotFoundError
  app.ts         express app factory (used by tests)
  index.ts       entrypoint, starts the HTTP listener
```

## Setup

```bash
npm install
cp .env.example .env      # PORT and DATABASE_URL, defaults are fine
npm run db:generate       # generate SQL migration from the schema (already committed under drizzle/)
npm run db:migrate        # apply migrations, creates ./data/app.db
```

## Run

```bash
npm run dev      # ts-node, for development
# or
npm run build && npm start   # compiled JS
```

Server listens on `http://localhost:3000` (or `PORT` from `.env`).

## Test

```bash
npm test
```

Runs a Vitest + Supertest smoke suite against an isolated in-memory SQLite database (migrated fresh per run), exercising all 5 endpoints plus validation and 404 handling.

## API

Base path: `/api/tasks`

| Method | Path         | Description                          |
|--------|--------------|---------------------------------------|
| POST   | `/`          | Create a task                        |
| GET    | `/`          | List tasks, with filters             |
| GET    | `/:id`       | Get a task by id                     |
| PATCH  | `/:id`       | Partially update a task              |
| DELETE | `/:id`       | Delete a task                        |

### Task shape

```jsonc
{
  "id": 1,
  "title": "Write README",
  "description": null,
  "status": "pending",       // "pending" | "in_progress" | "completed"
  "priority": "high",        // "low" | "medium" | "high" | null
  "dueDate": null,           // "YYYY-MM-DD" | null
  "createdAt": "2026-08-18T13:31:52.000Z",
  "updatedAt": "2026-08-18T13:31:52.000Z"
}
```

`POST` body requires `title`; `description`, `status`, `priority`, `dueDate` are optional. `PATCH` body accepts any subset of those fields (at least one required).

### List filters (`GET /api/tasks`)

Query params, all optional:

- `status` — exact match (`pending` / `in_progress` / `completed`)
- `priority` — exact match (`low` / `medium` / `high`)
- `q` — substring search on `title`
- `limit` — default `20`, max `100`
- `offset` — default `0`

Response:

```jsonc
{ "data": [ /* Task[] */ ], "total": 42, "limit": 20, "offset": 0 }
```

### Errors

```jsonc
// 400 — validation
{ "error": "ValidationError", "details": [{ "path": "title", "message": "title is required" }] }

// 404 — missing resource
{ "error": "NotFoundError", "message": "Task 999 not found" }
```

## Example requests

```bash
curl -X POST localhost:3000/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write README","priority":"high"}'

curl "localhost:3000/api/tasks?status=pending&limit=10"

curl localhost:3000/api/tasks/1

curl -X PATCH localhost:3000/api/tasks/1 \
  -H 'Content-Type: application/json' \
  -d '{"status":"completed"}'

curl -X DELETE localhost:3000/api/tasks/1
```
