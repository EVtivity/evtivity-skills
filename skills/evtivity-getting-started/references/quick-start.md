Generated from https://www.evtivity.com/docs/getting-started/quick-start. Do not edit.

# Quick Start

Run the latest stable EVtivity CSMS release on one machine with Docker Compose.

This page starts the CSMS dashboard, the driver portal and the charging station simulator on your machine with Docker Compose.

## Before You Start

- [Docker Desktop](https://docs.docker.com/get-docker/) 4.29 or later, or Docker Engine 26 or later with Docker Compose
- Git and OpenSSL. macOS and most Linux distributions include both.
- At least 8 GB of memory and 20 GB of free disk space for Docker. In Docker Desktop, set both under **Settings > Resources**.

You need no Node.js on your machine.

## 1. Clone the Latest Stable Release

```bash
git clone https://github.com/EVtivity/evtivity-csms.git
cd evtivity-csms
```

The default branch `main` holds the newest stable release, the version these docs describe. Prereleases are on the `next` branch.

## 2. Build and Start the Stack

```bash
./scripts/docker-build.sh
```

The script is optional. A plain `docker compose up` needs no `.env` file: it generates the secrets on the first start and keeps them in a Docker volume (see [Secrets](https://www.evtivity.com/docs/deployment/docker-compose#secrets)). The script adds the setup questions below, a database reset with a seed, and the list of URLs.

The script creates `.env` from `.env.example` and writes random values for `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY` and the Redis passwords into it. It keeps values that are already set. It writes the random database password into `DATABASE_URL`. It also asks five questions. Press Enter to accept each default:

| Question | Default | What it does |
|---|---|---|
| Allow access from other devices on your network (your LAN IP)? | Yes | Yes binds the dashboard, portal, API, OCPP and OCPI ports to `0.0.0.0`, so they answer on `localhost` and on your LAN IP. No binds them to `127.0.0.1`. The script saves the answer as `BIND_IP` in `.env`. With yes, it also saves your LAN IP in `PORTAL_URL`. Update it there when the IP changes, or portal links and QR codes stop working. |
| Start dev tools? | No | pgAdmin, Mailpit, notify-sink, FTP, SFTP, file receiver and MinIO |
| Start OCPI roaming? | No | The OCPI server and its two simulators |
| Start monitoring? | No | Prometheus, Grafana, Loki and Alloy |
| Restart postgres and redis (wipes DB + Redis data, reseeds)? | No | Yes deletes all data, then seeds the database inside Docker with the settings of `packages/database/seed.config.json` when that file exists, one dev site and ten dev stations. |

The script skips the network question when `BIND_IP` is set in `.env`. When it finds no LAN IP, it binds to `127.0.0.1` without asking. A plain `docker compose up` with no `BIND_IP` set also binds to `127.0.0.1`.

The script stops and asks first when a stack with the same project name already runs from another folder, because the build would replace it. See [Run a second stack](#run-a-second-stack).

The first run downloads and builds every image. The script waits for the database migrations, starts the services and prints their URLs at the end. Check the containers with:

```bash
docker ps --format "table {{.Names}}\t{{.Status}}"
```

## 3. Open the Dashboard

Open [http://localhost:7100](http://localhost:7100), the CSMS URL the script prints. With the default answers, other devices on your network open `http://<your LAN IP>:7100`, for example `http://192.168.1.20:7100`.

> **Warning:**
>
> Change the default admin password before other devices can reach the stack. Anyone on your network can otherwise sign in with it.

Log in with the admin account:

- **Email**: `admin@evtivity.local`
- **Password**: `admin123`

![CSMS Dashboard with station counts, revenue and active AI insights](https://www.evtivity.com/screenshots/csms/dashboard.png)

With demo data, a fleet manager of the demo fleet Northwind Logistics signs in with `fleet@evtivity.local` and `fleet123`, and a Finance Manager signs in with `finance@evtivity.local` and `finance123`.

With the default answers, two simulated stations, `CS-0001` and `CS-0002`, wait for approval after the start. The Dashboard counts them once you click **Approve** on each station page. See [Stations](https://www.evtivity.com/docs/csms/stations).

## 4. Open the Driver Portal

Open [http://localhost:7101](http://localhost:7101), the Portal URL the script prints. Register a new driver account, or log in with the seeded driver:

- **Email**: `driver@evtivity.local`
- **Password**: `driver123`

A new account needs a confirmation email, and with the default answers no mail server runs. Use the seeded driver, or set up the test mail server first. See [Mail Server](https://www.evtivity.com/docs/deployment/docker-compose-mail).

## Services

From another device on your network, use your LAN IP in place of `localhost`.

| Service | URL | Runs |
|---|---|---|
| CSMS dashboard | [http://localhost:7100](http://localhost:7100) | Always |
| Driver portal | [http://localhost:7101](http://localhost:7101) | Always |
| REST API docs | http://localhost:7102/docs | Always |
| OCPP WebSocket | ws://localhost:7103 | Always |
| OCPP WebSocket TLS | wss://localhost:8443 | Always |
| OCPI | http://localhost:7104 | With the `ocpi` profile |

## Load Demo Data

The migrate container applies the database migrations and creates the roles, the default settings, and the admin and driver accounts. `scripts/docker-seed.sh` adds any missing roles and settings and, with `SEED_DEMO=true`, the demo data. It runs the seed in the migrate image, so it needs only Docker.

1. Set `SEED_DEMO=true` in `.env`.
2. Run the seed:

```bash
./scripts/docker-seed.sh
```

The script restarts a running simulator, so the simulator loads the seeded stations. With `SEED_DEMO=false` (the default) the seed adds only missing roles and settings. See [Demo Data](https://www.evtivity.com/docs/getting-started/demo-data) for what the demo creates.

> **Warning:**
>
> Re-running the seed adds only what is missing and keeps existing settings, the admin password, and roles. `./scripts/docker-seed.sh --apply-config` writes the values from `packages/database/seed.config.json` over existing settings, and dashboard changes to those settings are lost.

## Enable the Charging Station Simulator

The simulator connects virtual stations to the OCPP server. It starts in standby mode by default. To activate it:

```bash
CSS_MODE=chaos docker compose up -d
```

`.env` holds `CSS_MODE=standby`, so the next `docker compose up` returns the simulator to standby. To keep chaos mode, set `CSS_MODE=chaos` in `.env`.

> **Warning:**
>
> Chaos mode fills the database fast. Every OCPP message and every meter reading is stored, in `ocpp_message_logs` and `meter_values`. With about 2,000 simulated stations, the number the demo data (`SEED_DEMO=true`) creates, the database reached 90 GB. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) before you run chaos mode on a large network.

## Optional Services

Add profiles for additional services:

```bash
# Dev tools (pgAdmin, Mailpit, notify-sink, FTP, SFTP, file receiver, MinIO)
docker compose --profile tools up -d

# OCPI roaming (OCPI server + simulators)
docker compose --profile ocpi up -d

# Monitoring (Prometheus, Grafana, Loki, Alloy)
docker compose --profile monitoring up -d

# Everything
docker compose --profile tools --profile ocpi --profile monitoring up -d
```

Without `scripts/docker-build.sh`, `notify-sink` and the worker metrics in Grafana need extra settings in `.env`. See [Profiles](https://www.evtivity.com/docs/deployment/docker-compose-profiles#profiles).

| Service | URL | Profile |
|---|---|---|
| Grafana | http://localhost:7107 (admin/admin) | monitoring |
| Mailpit | http://localhost:7108 | tools |
| pgAdmin | http://localhost:7109 | tools |
| Prometheus | http://localhost:9090 | monitoring |

## Access from Other Devices

With the default answer, `scripts/docker-build.sh` binds the user-facing services (dashboard, portal, API, OCPP, OCPI) to `0.0.0.0`, all network interfaces. Other devices on your network then reach the dashboard at `http://<your LAN IP>:7100`. With no `BIND_IP` set, Docker Compose binds them to `127.0.0.1`, and only this machine reaches them. On macOS, `ipconfig getifaddr en0` prints your LAN IP. On Linux, use `hostname -I | awk '{print $1}'`.

The script saves the answer as `BIND_IP` in `.env`, so later `docker compose` commands, like the commands above, bind the same way. To change it, edit `BIND_IP` in `.env`: `0.0.0.0` allows access from other machines, `127.0.0.1` allows access from this machine only, and a LAN IP such as `192.168.1.20` binds to that address only. Then run `docker compose up -d` again. Change the default admin password before you allow access from other machines.

Infrastructure and tool ports (PostgreSQL, pgAdmin, Mailpit, FTP, Prometheus, Grafana, Loki) bind to `127.0.0.1` unless you set `INFRA_BIND_IP` in `.env`. Redis always binds to `127.0.0.1`. See [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose-ports#port-binding).

## Port Conflicts

The stack uses the host ports 7100 to 7104, 8443, 5433, 6379 and 9229. The optional profiles use more ports: see [Port Binding](https://www.evtivity.com/docs/deployment/docker-compose-ports#port-binding). If another program holds the OCPP TLS port, the script waits up to 30 seconds for it, then stops.

- To move the dashboard, portal, API, OCPP or OCPI port, set `CSMS_PORT`, `PORTAL_PORT`, `API_PORT`, `OCPP_PORT` or `OCPI_PORT` in `.env`. When you move the dashboard or portal port, also set `CSMS_URL` and `PORTAL_URL` to the new ports.
- To move PostgreSQL, Redis, OCPP TLS or the OCPP Node inspector, set `POSTGRES_PORT` (default 5433), `REDIS_PORT` (default 6379), `OCPP_TLS_PORT` (default 8443) or `OCPP_INSPECT_PORT` (default 9229) in `.env`. Programs on your machine then need the same port, for example in `DATABASE_URL` and `REDIS_URL`.
- Under Docker Compose, every port variable changes the host port only. The containers keep their ports.

## Run a Second Stack

Docker Compose names the stack after `COMPOSE_PROJECT_NAME`, default `evtivity`. The containers and volumes carry this name. To run a second stack on the same machine, for example from a second checkout, give it its own name and free host ports in its `.env`:

```bash
COMPOSE_PROJECT_NAME=evtivity-test
CSMS_PORT=7200
PORTAL_PORT=7201
API_PORT=7202
OCPP_PORT=7203
OCPI_PORT=7204
CSMS_URL=http://localhost:7200
PORTAL_URL=http://localhost:7201
POSTGRES_PORT=5533
REDIS_PORT=6479
OCPP_TLS_PORT=8543
OCPP_INSPECT_PORT=9329
```

Without its own name, `scripts/docker-build.sh` in the second checkout would replace the first stack, so it asks first.

Some tools and monitoring ports are fixed: Mailpit SMTP 1025, FTP 21, Prometheus 9090 and Loki 3100. Start the `tools` and `monitoring` profiles in one stack only.

## Stop

```bash
docker compose --profile tools --profile ocpi --profile monitoring down
```

A plain `docker compose down` leaves the services of the optional profiles running. Add `--volumes` to also delete the database data.

## Next Steps

- [Installation](https://www.evtivity.com/docs/getting-started/installation) for local development with hot reload
- [Project Structure](https://www.evtivity.com/docs/getting-started/project-structure) for codebase orientation
- [Dashboard](https://www.evtivity.com/docs/csms/dashboard) to explore the operator interface
