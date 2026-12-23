---
name: evtivity-getting-started
description: "Install and run EVtivity CSMS locally with Docker: one setup script stands up the stack, checks health and prints the URLs, ports and demo sign-in. Use to install, stand up, start, try or demo EVtivity on a laptop or one machine, or to learn the code layout. Not for production deploys (evtivity-deployment) or failures (evtivity-troubleshoot)."
license: MIT
compatibility: The setup script needs bash, git, curl, openssl and Docker Engine 26 or later (Docker Desktop 4.29 or later) with Docker Compose v2. A release without ./scripts/docker-seed.sh also needs Node.js 26 or later with npm (its database seed runs on the host). Linux, macOS, or WSL on Windows.
metadata:
  evtivity-version: "0.1.56"
  evtivity-release: "v0.1.56"
  evtivity-commit: "bc9e5310c4eb12cc5b2128bdbdd870575f4036d4"
  evtivity-docs-section: getting-started
---

# EVtivity getting started

Not for: production installs (use evtivity-deployment), a stack that fails or a station that cannot connect (use evtivity-troubleshoot), changing settings (use evtivity-configuration).

EVtivity CSMS manages EV charging stations over OCPP 1.6, 2.0.1 and 2.1. One Docker Compose file runs the whole stack: PostgreSQL, Redis, a migrate job, the REST API, the OCPP server, the worker, the operator dashboard (CSMS), the driver portal and a charging station simulator.

Which path to take:

- Try or demo EVtivity, or run it on one server: the Docker path below (`scripts/setup.sh`).
- Change EVtivity's code: `references/installation.md` (services on the host with hot reload, PostgreSQL and Redis in Docker).
- Production: the evtivity-deployment skill (Helm, AWS CDK, published images).

## Stand up a local stack

`scripts/setup.sh` in this skill's directory does the whole flow. It is safe to rerun.

1. Check the prerequisites and tell the user exactly what is missing:

   ```bash
   bash scripts/setup.sh --check
   ```

   It checks Docker (daemon running, Engine 26 or later, Compose v2), git, curl, openssl, and that ports 5433, 6379, 7100 to 7104 and 8443 are free. Node.js 26 or later with npm is checked after the checkout, only for a release without `./scripts/docker-seed.sh`.

2. Ask the user:
   - Where to put the CSMS checkout. Default: `evtivity-csms` next to the evtivity-skills clone, else `./evtivity-csms`.
   - Optional services: LAN access (`--lan`), dev tools with Mailpit (`--tools`), OCPI roaming (`--ocpi`), monitoring (`--monitoring`), demo data (`--demo`). Default: none.

3. Run it:

   ```bash
   bash scripts/setup.sh --dir /path/to/evtivity-csms [--tools] [--demo]
   ```

   Release: it installs exactly the CSMS release in `metadata.evtivity-release` above, and stops when that tag no longer points to `metadata.evtivity-commit`. When the tag does not exist, it installs the latest stable release. It never installs `main` or a prerelease (alpha or beta) unless the user passes `--tag <tag>`. `--print-release` shows the choice without installing.

   Then it copies `.env.example` to `.env` only when `.env` is missing, runs `npm ci` only for a release without `./scripts/docker-seed.sh` (newer releases seed inside Docker), runs the repository's `./scripts/docker-build.sh` with the prompts answered from the options, waits until every service is healthy (up to 600 seconds, `--timeout`), and prints the URLs and the sign-in.

4. Exit code 4 means a decision is needed. When an EVtivity database already exists on this machine, ask the user whether to keep it (`--keep-data`) or delete it and reseed (`--wipe`), then rerun with that flag. Never choose `--wipe` without the user's answer. When a stack of the same Compose project runs from another checkout, ask the user whether to stop it first or give this checkout its own `COMPOSE_PROJECT_NAME` and free host ports in its `.env` (`references/quick-start.md`).

5. Any other failure prints the last log lines. Switch to the evtivity-troubleshoot skill.

The first run builds every image from source and takes several minutes. The Compose project is `COMPOSE_PROJECT_NAME` from `.env`, default `evtivity` (`EVTIVITY_COMPOSE_PROJECT` overrides it for the scripts). Two checkouts with the same name share one stack, so `setup.sh` stops before it would replace another checkout's stack.

## Network exposure

The release's `docker-compose.yml` binds its ports in three groups (`references/quick-start.md`; the full list is on the Docker Compose page of the evtivity-deployment skill):

- `BIND_IP` binds the user-facing ports: dashboard, portal, API, OCPP (including 8443), OCPI and the MinIO S3 API 7114 of the tools profile. With no `BIND_IP` set, Compose publishes them on 127.0.0.1 only. `BIND_IP=0.0.0.0` in `.env` makes them reachable from other machines; change the default admin password first. `setup.sh` sets it to 127.0.0.1 unless you pass `--lan` or `.env` sets `BIND_IP`. Run by hand, `./scripts/docker-build.sh` asks once (default yes: `0.0.0.0`) and saves the answer as `BIND_IP` in `.env`.
- `INFRA_BIND_IP` (default 127.0.0.1) binds PostgreSQL 5433, pgAdmin, Mailpit, FTP, the MinIO console 7115, Prometheus, Grafana and Loki. These use default logins (PostgreSQL `evtivity` / `evtivity`). Set it in `.env` only on a trusted network, and change the PostgreSQL login first. Otherwise use an SSH tunnel.
- Redis 6379 and the OCPP Node inspector 9229 always bind to 127.0.0.1.

## Check health

```bash
bash scripts/check-stack.sh --dir /path/to/evtivity-csms
```

It prints each container's state and each endpoint's status and changes nothing. Exit codes: 0 healthy, 1 a container failed or stopped, 2 bad arguments, 3 still starting. Healthy means `migrate` exited with code 0 and every other service runs, healthy where it has a health check (the worker and the simulator have none). Manual checks: `docker compose ps -a`, `curl -s http://localhost:7102/v1/health`, `curl -s http://localhost:7102/v1/version`.

Default URLs (`references/quick-start.md`): dashboard http://localhost:7100, portal http://localhost:7101, API http://localhost:7102 with Swagger UI at `/docs`, OCPP `ws://localhost:7103/<stationId>` and `wss://localhost:8443/<stationId>`, Mailpit http://localhost:7108 with `--tools`.

## First sign-in

- Dashboard: `admin@evtivity.local` / `admin123`, or `INITIAL_ADMIN_EMAIL` and `INITIAL_ADMIN_PASSWORD` from `.env`.
- Driver portal: `driver@evtivity.local` / `driver123`, or the `INITIAL_DRIVER_*` values, or register a new driver.

The `migrate` container creates both accounts on the first start. Change these passwords before others can reach the host. The secrets (`JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `REDIS_*_PASSWORD`) are random per stack: set in `.env`, or generated into the stack's secrets volume. Every variable: the evtivity-configuration skill.

## Next steps

- Demo data: set `SEED_DEMO=true` in `.env` and run `./scripts/docker-seed.sh` in the checkout (a release without it: `npm run db:seed`), or pass `--demo` on a fresh install.
- Simulated stations that charge: `CSS_MODE=chaos docker compose up -d` in the checkout (evtivity-simulator). `.env` holds `CSS_MODE=standby`, so the next `docker compose up` returns to standby; set `CSS_MODE=chaos` in `.env` to keep it.
- Connect a real station: evtivity-guides. Operate the dashboard: evtivity-csms. Payments: evtivity-integrations. Script it: evtivity-api. OCPP tests: evtivity-conformance.

## Manual Docker path (without setup.sh)

```bash
git clone --branch <release tag> https://github.com/EVtivity/evtivity-csms.git && cd evtivity-csms
docker compose up -d
```

`docker compose up` needs no `.env`. On the first start the `secrets-setup` service stores `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, the Redis passwords and `MINIO_ROOT_PASSWORD` (MinIO root user `evtivity`) in the `<project>_secrets` volume (a value from `.env` or the shell, else random). Later starts reuse them. A later `.env` value that differs replaces the stored JWT secret, Redis password or MinIO password, and a `SETTINGS_ENCRYPTION_KEY` in `.env` must equal the stored key or the services refuse to start. `docker compose down -v` deletes the secrets with the database. Services started on the host (`npm run dev:*`) need `./scripts/compose-secrets-env.sh`, which writes the stored settings key and Redis admin password into `.env`. Details: the Docker Compose page of evtivity-deployment, "Secrets". A release without the `secrets-setup` service needs `bash ./scripts/ensure-env.sh` first (or `cp .env.example .env` and both values set by hand with `openssl rand -hex 32`).

`./scripts/docker-build.sh` is the guided build. It creates `.env` with random secrets when missing and keeps it readable by its owner only (mode 600). Answering yes to monitoring also writes `WORKER_METRICS_PORT=9092`, so Prometheus scrapes the worker queue depth. It asks: allow access from other devices on the network (skipped when `BIND_IP` is set, the answer is saved as `BIND_IP`), dev tools, OCPI, monitoring, and whether to restart postgres and redis (wipes all data and reseeds inside Docker). A release without `./scripts/docker-seed.sh` needs `.env` and `npm ci` first and seeds on the host.

## Stop and reset

```bash
docker compose --profile tools --profile ocpi --profile monitoring down            # stop, keep data
docker compose --profile tools --profile ocpi --profile monitoring down --volumes  # stop and DELETE all data
```

Confirm with the user before `--volumes`.

## References

Generated from the website docs. Never edit them. The first line of each file is the live page URL: link it when you answer.

- `references/introduction.md`: what EVtivity is, features, architecture, tech stack, license.
- `references/quick-start.md`: Docker-only start, demo accounts, service URLs, profiles, demo data, simulator, LAN access.
- `references/demo-data.md`: what the optional demo data set creates, how to turn it on, how a rerun treats it.
- `references/agent-skills.md`: installing these skills in a coding agent.
- `references/installation.md`: native development with hot reload, `npm run dev:*`, dev tools, database commands.
- `references/project-structure.md`: packages, ports, what the worker does, key directories.
