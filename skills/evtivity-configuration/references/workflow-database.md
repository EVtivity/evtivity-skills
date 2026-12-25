# Database, migrations and seed

Part of the evtivity-configuration skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/database-setup.md`.

1. Use PostgreSQL 17. Set `DATABASE_URL` (`postgres://evtivity:<password>@localhost:5433/evtivity`). Docker Compose generates the password on the first start: `./scripts/compose-secrets-env.sh --database-url` writes the URL into `.env` for programs on the host. An older stack keeps the password `evtivity` until you run `--new-database-password`. Compose publishes Postgres on host port 5433 on 127.0.0.1; `INFRA_BIND_IP` exposes it (see the evtivity-getting-started skill, "Network exposure").
2. Apply migrations with `npm run db:migrate`. In Compose the `migrate` service runs them before the other services start. Helm and CDK run them in a job.
3. Seed with `npm run db:seed`. `SEED_DEMO=true` adds demo sites, stations, sessions and drivers. Re-running adds only what is missing and keeps existing values. `npm run db:seed -- --apply-config` writes `seed.config.json` over existing settings: confirm with the user before running it on a database with real data.
4. Confirm: `psql "$DATABASE_URL" -c 'select 1'` and the API health check.

Connection pools: `DB_POOL_MAX` is per process. Keep the sum across all processes and replicas below Postgres `max_connections`.

Redis carries pub/sub, BullMQ job queues and caches. Each service connects as its own ACL user (`api`, `ocpp`, `ocpi`, `worker`, `css`) through its own `REDIS_URL`. On a shared host, set `REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD` and `REDIS_CSS_PASSWORD` (URL-safe characters). For `rediss://` with a private CA, set `REDIS_TLS_CA_PEM` or `REDIS_TLS_CA_FILE`.
