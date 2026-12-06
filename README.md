# Strus

API behavior monitoring for catching schema drift, response shifts, and telemetry changes.

- `apps/web`: the dashboard and landing page at [strus.io](https://strus.io). Next.js, tRPC, Drizzle, WorkOS.
- `apps/ingest`: the telemetry ingest service at `ingest.strus.io`. Elixir, Bandit, Postgres `COPY`. Runs on Fly.io from `fly.toml`.
- `packages/*`: shared workspace packages: database schema, detection, email templates, env validation and UI.

## Commands

```sh
bun install
bun run lint
bun run typecheck
bun run doctor
bun run build
```

Copy `apps/web/.env.example` to `apps/web/.env` before running `bun run dev` or `bun run db:push`.

## Ingest service

```sh
cd apps/ingest
mix deps.get
mix test
```

It needs `DATABASE_URL` and `HMAC_SECRET`, the secret the dashboard signs API keys with. Apply `apps/ingest/migration.sql` after `bun run db:push`. Deploy with `fly deploy` from the repo root.
