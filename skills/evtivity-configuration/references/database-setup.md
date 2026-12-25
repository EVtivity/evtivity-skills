Generated from https://www.evtivity.com/docs/configuration/database-setup. Do not edit.

# Database Setup

PostgreSQL, Redis, Drizzle ORM configuration, and migration workflow.

This page lists the database and Redis connections, the schema conventions and the migration commands.

## PostgreSQL

EVtivity requires PostgreSQL 17.

### Default Connection

```bash
postgres://evtivity:<password>@localhost:5433/evtivity
```

Set via the `DATABASE_URL` environment variable. Programs you start on your machine read it from `.env`. The Docker Compose services do not use the value in `.env`: they build their own from the stored database password.

### Using Docker

The included `docker-compose.yml` runs PostgreSQL on port 5433 (external) mapped to 5432 (internal):

```bash
docker compose up postgres
```

Compose publishes port 5433 on `127.0.0.1` only. The user and the database are both named `evtivity`. Set `INFRA_BIND_IP` in `.env` to expose the port only on a trusted network, or use an SSH tunnel. See [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose-ports#port-binding).

### Database Password

Docker Compose generates a random database password on the first start and keeps it in the secrets volume of the stack. To choose the password yourself, set `POSTGRES_PASSWORD` in `.env` before the first start. It cannot hold spaces or line breaks. On an existing database `POSTGRES_PASSWORD` changes nothing.

An installation whose database was created with the fixed password `evtivity` keeps it, and the services log a warning at each start. Change it with the script below.

Run the script from the repository root:

| Command | What it does |
|---|---|
| `./scripts/compose-secrets-env.sh --show-database-password` | Prints the password, for psql, pgAdmin and other tools. Changes nothing. |
| `./scripts/compose-secrets-env.sh --new-database-password` | Gives the database a new random password |
| `./scripts/compose-secrets-env.sh --own-database-password` | Gives the database a password you type |
| `./scripts/compose-secrets-env.sh --database-url` | Writes `DATABASE_URL` with the password into `.env` |
| `./scripts/compose-secrets-env.sh` | Writes `DATABASE_URL`, the settings key and the Redis admin password into `.env` |

A password change keeps all data and restarts the services that use the database. When it is interrupted, run it again. The script also updates `DATABASE_URL` in `.env`.

Example: to open the database with psql, print the password and enter it at the prompt.

```bash
./scripts/compose-secrets-env.sh --show-database-password
psql -h localhost -p 5433 -U evtivity evtivity
```

Helm and AWS installations have their own database passwords. This section does not apply to them.

pgAdmin is available on port 7109 when you start with the tools profile:

```bash
docker compose --profile tools up
```

## Drizzle ORM

EVtivity uses Drizzle ORM for schema definition, migrations, and queries.

### Schema Organization

Schema files live in `packages/database/src/schema/` in files organized by domain (stations, sessions, drivers, billing, notifications, etc.).

### Key Conventions

- **Primary keys**: Nanoid text PKs for user-facing entities with domain prefixes (`sta_`, `ses_`, `drv_`). Serial integers for internal tables.
- **Timestamps**: All timestamp columns use `timestamp with time zone`.
- **Money**: Amounts are stored in cents as integers. Tariff prices are decimal numbers.
- **Energy**: Energy values are stored in watt-hours (Wh) as decimal numbers.

### Migration Commands

Run these from the repository root:

| Command | Description |
|---|---|
| `npm run check:migrations` | Check the migrations journal: every SQL file has an entry, indexes are sequential, and timestamps increase |
| `npm run db:migrate` | Apply pending migrations to the database of `DATABASE_URL` in `.env` |
| `npm run db:seed` | Seed the database with initial data. Re-running adds only missing settings, roles, and users and keeps existing values, including the admin password. `npm run db:seed -- --apply-config` writes the values from `packages/database/seed.config.json` over existing settings. |

Write each migration by hand. A schema change in `packages/database/src/schema/` needs a migration in the same change: the next numbered, idempotent SQL file in `packages/database/src/migrations/` (guarded statements such as `CREATE TABLE IF NOT EXISTS` and `ADD COLUMN IF NOT EXISTS`) and its entry in `packages/database/src/migrations/meta/_journal.json`. Do not use `npm run db:generate`: the Drizzle snapshot baseline is frozen, so it cannot diff the schema correctly. Run `npm run check:migrations`, then `npm run db:migrate`.

At each new minor version, the migrations of older minor versions are combined into one baseline, so a new install runs fewer files. Existing installs keep their database as it is. See [Upgrading to a New Minor Version](https://www.evtivity.com/docs/deployment/docker) for the upgrade path.

### Rules

- Never create new `postgres()` connections. Use the shared database client from `@evtivity/database`.
- Never import from another package's schema files directly. Use the re-exports from the database package.

## Redis

Redis is required for three purposes:

1. **Pub/sub**: Inter-service communication between API and OCPP servers, and server-sent events (SSE) to frontends.
2. **Job queues**: BullMQ handles background jobs (notifications, billing, certificate management).
3. **Caching**: Session data, rate limiting, and connection registry.

Default connection of programs on your machine with Docker Compose:

```bash
redis://admin:<REDIS_ADMIN_PASSWORD>@localhost:6379
```

Set via the `REDIS_URL` environment variable.

Each service connects as its own Redis ACL user (`api`, `ocpp`, `ocpi`, `worker`, `css`) with only the keys, pub/sub channels, and commands it needs. Docker Compose creates the users from `docker/redis/acl-rules.conf` and gives each service its own `REDIS_URL`. The Redis `default` user is off. Programs on the host sign in as the development-only `admin` user with `REDIS_ADMIN_PASSWORD`, and Compose publishes port 6379 on `127.0.0.1` only. Docker Compose generates every password on the first start. See [Secrets](https://www.evtivity.com/docs/deployment/docker-compose#secrets).
