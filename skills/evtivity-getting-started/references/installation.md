Generated from https://www.evtivity.com/docs/getting-started/installation. Do not edit.

# Installation

Set up EVtivity CSMS for local development with hot reload.

This guide sets up native development with hot reload. Services run directly on your machine with live code reloading. PostgreSQL, Redis and the dev tools run in Docker.

For a quick Docker-only setup, see [Quick Start](https://www.evtivity.com/docs/getting-started/quick-start).

## Before You Start

- Node.js 26 or later. The repository's `.nvmrc` names version 26 for nvm. On a minimal Linux system, Node.js 26 can also need the package `libatomic1`.
- Docker Desktop 4.29 or later, or Docker Engine 26 or later (for PostgreSQL, Redis and the dev tools)
- Git and OpenSSL. macOS and most Linux distributions include both.

## 1. Clone and Install

```bash
git clone https://github.com/EVtivity/evtivity-csms.git
cd evtivity-csms
npm install
```

The default branch `main` holds the newest stable release, the version these docs describe. Prereleases are on the `next` branch. `npm install` also builds every package once. npm 11 can print a notice that some packages have install scripts not covered by `allowScripts`. The install still completes, and you need to do nothing.

## 2. Start Infrastructure

1. Start PostgreSQL, Redis and the dev tools:

   ```bash
   npm run dev:infra
   ```

2. Wait until the migrate container has finished before you start the services. This command shows `Exited (0)` when it is done:

   ```bash
   docker compose ps -a migrate
   ```

`dev:infra` first prepares `.env`, the file the local dev scripts and Docker Compose read:

- It creates `.env` from `.env.example` when `.env` does not exist.
- It writes random values for `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `REDIS_ADMIN_PASSWORD` and the service Redis passwords when they are empty or a published example value. Each value is 64 hexadecimal characters.
- When `REDIS_URL` is the default, it points it at the Redis `admin` user with that password, so `npm run dev:*` can sign in to Redis.
- It keeps every value that is already set. When the database volume already exists, it keeps the settings key the stored credentials were encrypted with, because a new key cannot read them.
- After the start, it writes `DATABASE_URL` with the password of the database into `.env`. See [Database Password](https://www.evtivity.com/docs/configuration/database-setup#database-password).
- When the stack's secrets volume exists, it leaves the settings key out of `.env`. Run `./scripts/compose-secrets-env.sh` to copy the stored settings key and Redis admin password into `.env` for the services you start on your machine.

All other defaults in `.env.example` work as they are.

It then starts PostgreSQL, Redis, the migrate container, Mailpit, Prometheus, Grafana, Loki and Alloy. The first run builds the migrate image. The migrate container applies the database migrations and creates the admin and driver accounts. Migrations are idempotent and never wipe data.

## 3. Seed the Database

```bash
npm run db:seed
```

`db:seed` adds any missing roles and settings. It reads `SEED_DEMO` from your `.env` file. Set `SEED_DEMO=false` (default) for a clean install. Set `SEED_DEMO=true` to also load demo stations, sessions, drivers, and payments. See [Demo Data](https://www.evtivity.com/docs/getting-started/demo-data).

With `SEED_DEMO=true`, the seed prints a notice that it skips the security profile 3 certificates, because `packages/css/test-certs/` exists only inside the Docker images. This is expected.

> **Warning:**
>
> Re-running `db:seed` adds only missing settings, roles, and users. It keeps existing settings, the admin password, and role permissions. Stations, sessions, and drivers are not deleted. `npm run db:seed -- --apply-config` writes the values from `packages/database/seed.config.json` over existing settings, and dashboard changes to those settings are lost.

## 4. Start Services

Open a separate terminal for each service you need:

```bash
npm run dev:api          # REST API with hot reload
npm run dev:ocpp         # OCPP WebSocket server with hot reload
npm run dev:worker       # Background job processor (required, see below)
npm run dev:csms         # Operator dashboard (Vite dev server)
npm run dev:portal       # Driver portal (Vite dev server)
```

`dev:worker` is **required** alongside `dev:api`. It owns this work:

- Guest charging session linking and payment finalization.
- Scheduled cron jobs: payment reconciliation, dashboard snapshots, stale-session cleanup, guest-session expiry and tariff boundary checks.
- Site-level load management.
- Activation of reservations with a future date.
- Reports, AI jobs and OCTT conformance test runs.

The API runs in multiple replicas in production, so this work is centralized in the worker for idempotency. Without `dev:worker`, guest charging hangs in "Starting Charger…" forever and several other features silently misbehave. See [Project Structure](https://www.evtivity.com/docs/getting-started/project-structure) for the full breakdown.

Additional services are optional:

```bash
npm run dev:css          # Charging station simulator
npm run dev:ocpi         # OCPI roaming server
```

The native simulator starts in standby mode (`CSS_MODE` in `.env`). It starts only stations whose target is its OCPP server, `ws://localhost:7103` (`OCPP_SERVER_URL` in `.env`). The seed points simulated stations at `ws://ocpp:7103`, the Docker Compose host name, so the native simulator refuses them and logs that the target is not the OCPP server. To run demo stations natively, set `SEED_CSS_TARGET_URL=ws://localhost:7103` in `.env` before you load the demo data. For the default stations `CS-0001` and `CS-0002`, use the Docker stack from [Quick Start](https://www.evtivity.com/docs/getting-started/quick-start).

## 5. Open in Browser

| Service | URL | Credentials |
|---|---|---|
| CSMS dashboard | http://localhost:7100 | admin@evtivity.local / admin123 |
| Driver portal | http://localhost:7101 | driver@evtivity.local / driver123, or register a new account |
| API docs | http://localhost:7102/docs | - |

Auto-login is off by default. To skip the login page, uncomment `VITE_CSMS_AUTO_LOGIN` and `VITE_PORTAL_AUTO_LOGIN` in `.env`, then restart `dev:csms` and `dev:portal`.

## All Services

| Command | Service | Port |
|---|---|---|
| `npm run dev:infra` | PostgreSQL, Redis, migrations, dev tools, monitoring | 5433, 6379 |
| `npm run dev:api` | REST API | 7102 |
| `npm run dev:ocpp` | OCPP WebSocket server | 7103 |
| `npm run dev:worker` | Background job processor (required for guest charging) | - |
| `npm run dev:csms` | Operator dashboard (Vite) | 7100 |
| `npm run dev:portal` | Driver portal (Vite) | 7101 |
| `npm run dev:css` | Charging station simulator | - |
| `npm run dev:ocpi` | OCPI roaming server | 7104 |

## Dev Tools

Started automatically by `npm run dev:infra`:

| Tool | URL | Credentials |
|---|---|---|
| Grafana | http://localhost:7107 | admin / admin |
| Mailpit | http://localhost:7108 | - |
| Prometheus | http://localhost:9090 | - |

`dev:infra` also starts Loki and Alloy, which collect the container logs for Grafana. They and Prometheus reach only containers. Grafana therefore shows no metrics and no logs of the services you start on your machine.

## Database Commands

```bash
npm run db:migrate       # Apply pending migrations
npm run db:seed          # Add missing seed data (keeps existing settings, respects SEED_DEMO env var)
```

Both commands read `DATABASE_URL` from `.env`. A `DATABASE_URL` set in your shell wins over the one in `.env`, so check that it names the database you mean.

## Code Quality

```bash
npm run typecheck        # TypeScript type checking
npm run lint             # ESLint
npm test                 # Unit tests (Vitest)
```

## Environment Variables

The `.env` file (created by `npm run dev:infra` in step 2) provides default values for every environment variable used by the local dev scripts. Edit it to override database URLs, ports, secrets, or feature toggles. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables) for the full reference.

The Vite dev servers read `CSMS_PORT`, `PORTAL_PORT` and `API_PORT` from your shell, not from `.env`. When you change these ports, export them in the terminal before `npm run dev:csms` or `npm run dev:portal`. When port 7100 or 7101 is taken, Vite moves to the next free port and still forwards API calls to port 7102.

To move PostgreSQL or Redis on the host, set `POSTGRES_PORT` (default 5433) or `REDIS_PORT` (default 6379) in `.env`. Then use the same port in `REDIS_URL`, which the dev services read. `npm run dev:infra` writes the port into `DATABASE_URL`.

## Stopping

Stop infrastructure, including Mailpit, Prometheus, Grafana, Loki and Alloy:

```bash
npm run dev:infra:down
```

The data stays in the Docker volumes.

Stop individual services with Ctrl+C in each terminal.

## Next Steps

- [Project Structure](https://www.evtivity.com/docs/getting-started/project-structure) for codebase orientation
- [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables) for configuration options
- [Database Setup](https://www.evtivity.com/docs/configuration/database-setup) for advanced database configuration
