Generated from https://www.evtivity.com/docs/deployment/docker-compose. Do not edit.

# Docker Compose

Run all EVtivity services locally with Docker Compose, including optional tools and monitoring.

## Core Services

The default `docker compose up` starts the core services needed to run EVtivity. It needs Docker Engine 26 or later (Docker Desktop 4.29 or later).

| Service   | Host Port | Container Port | Description                          |
|-----------|-----------|----------------|--------------------------------------|
| postgres  | 5433      | 5432           | PostgreSQL 17 database               |
| secrets-setup | -     | -              | Creates the secrets on the first start, then exits |
| redis     | 6379      | 6379           | Redis 8 cache and job queue          |
| migrate   | -         | -              | Runs Drizzle migrations, then exits  |
| api       | 7102      | 7102           | Fastify REST API                     |
| ocpp      | 7103      | 7103, 8443     | OCPP WebSocket server                |
| csms      | 7100      | 8080           | Management dashboard (nginx)         |
| portal    | 7101      | 8080           | Driver portal (nginx)                |
| worker    | -         | -              | BullMQ job processors: cron jobs, load management, guest session linking, reservation activation, OCTT runs |
| simulator | -         | -              | Charging station simulator           |

All services include health checks. The `migrate` service runs first, and dependent services wait for it to complete.

```bash
docker compose up
```

## Secrets

`docker compose up` needs no `.env` file. On the first start, the `secrets-setup` service stores the secrets in the `<project>_secrets` volume:

- `JWT_SECRET`
- `SETTINGS_ENCRYPTION_KEY`
- `REDIS_ADMIN_PASSWORD` and the passwords of the service Redis users (`REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD`, `REDIS_CSS_PASSWORD`)
- `MINIO_ROOT_PASSWORD`, the password of the MinIO root user `evtivity` (tools profile)

For each secret, it stores the value set in `.env` or the shell. Without one, it generates a random value. Later starts reuse the stored values, so deleting `.env` changes nothing.

- A value set later in `.env` or the shell that differs from the stored one replaces it. This applies to the JWT secret, the Redis passwords and the MinIO root password. To sign in to the MinIO console with a password you know, set `MINIO_ROOT_PASSWORD` in `.env`.
- `SETTINGS_ENCRYPTION_KEY` in `.env` must equal the stored key. Otherwise the services refuse to start, because the stored credentials were encrypted with the stored key.
- `docker compose down -v` deletes the secrets together with the database.

`scripts/docker-build.sh` and `npm run dev:infra` also create `.env` from `.env.example` when it is missing. They write random values for the secrets into it when a value is missing or a published example value. Values that are already set stay. When the stack's secrets volume exists, they leave the settings key out of `.env`. They keep `.env` readable by its owner only (mode 600), because it holds secrets.

Programs you start on the host (`npm run dev:*`) need the stored settings key and the Redis admin password. This script writes both into `.env`:

```bash
./scripts/compose-secrets-env.sh
```

## Redis Users

Each service signs in to Redis as its own user. The Redis `default` user is off, so nothing reaches Redis without a password. Host tools (`npm run dev:*`, `redis-cli`, the integration tests) sign in as the development-only `admin` user with `REDIS_ADMIN_PASSWORD`:

```bash
redis-cli --user admin --pass "$REDIS_ADMIN_PASSWORD" ping
```

## Port Binding

User-facing ports (csms, portal, api, ocpp including 8443, ocpi, and the MinIO S3 API 7114 of the tools profile) bind to `BIND_IP`. With no `BIND_IP` set, Docker Compose publishes them on `127.0.0.1` only, so only this machine reaches the stack. To reach it from other machines, set `BIND_IP=0.0.0.0` in `.env`. `scripts/docker-build.sh` asks once whether other devices on your network may connect and saves the answer as `BIND_IP` in `.env`: `0.0.0.0` for yes (the default), `127.0.0.1` for no. Infrastructure and tool ports (postgres 5433, pgadmin 7109, mailpit 7108 and SMTP 1025, ftp 21 and 30000-30009, the MinIO console 7115, prometheus 9090, grafana 7107, loki 3100) bind to `INFRA_BIND_IP` (default `127.0.0.1`), because these services use default logins. Redis (6379) and the OCPP server's Node inspector (9229) always bind to `127.0.0.1`. The inspector also listens on `127.0.0.1` inside the container; set `NODE_INSPECT=--inspect=0.0.0.0:9229` in `.env` to attach a debugger from the host.

> **Warning:**
>
> Change the default admin password (`admin@evtivity.local` / `admin123`) before you set `BIND_IP=0.0.0.0`. Anyone on your network can otherwise sign in to the dashboard.

### Host Ports

These variables in `.env` move a host port. Under Docker Compose, every port variable moves only the host port. The containers always listen on the same ports: api 7102, ocpp 7103 and 8443, ocpi 7104, csms and portal 8080.

| Variable | Default | Service |
|---|---|---|
| `CSMS_PORT` | 7100 | csms |
| `PORTAL_PORT` | 7101 | portal |
| `API_PORT` | 7102 | api |
| `OCPP_PORT` | 7103 | ocpp |
| `OCPI_PORT` | 7104 | ocpi |
| `POSTGRES_PORT` | 5433 | postgres |
| `REDIS_PORT` | 6379 | redis |
| `OCPP_TLS_PORT` | 8443 | ocpp TLS listener |
| `OCPP_INSPECT_PORT` | 9229 | ocpp Node inspector |

Programs on the host then need the same port, for example in `DATABASE_URL` and `REDIS_URL`. When you move `CSMS_PORT` or `PORTAL_PORT`, also set `CSMS_URL` and `PORTAL_URL` to the new ports, for example `CSMS_URL=http://localhost:7200`.

### Exposing Infrastructure Ports

To expose the infrastructure ports, set `INFRA_BIND_IP=0.0.0.0` (or a LAN IP) in `.env`. Do this only on a trusted network. Before you expose PostgreSQL, change its default `evtivity` / `evtivity` login. Otherwise reach them from another machine through an SSH tunnel, for example for Grafana:

```bash
ssh -N -L 7107:localhost:7107 user@your-host
```

## Project Name

Docker Compose names the stack, its containers and its volumes after `COMPOSE_PROJECT_NAME`, default `evtivity`. Set it in `.env` or the shell. The volumes are then `<project>_pgdata`, `<project>_redisdata` and so on.

To run a second stack on the same machine, give it its own `COMPOSE_PROJECT_NAME` and free host ports (see [Host Ports](#host-ports)). Also set `CSMS_URL` and `PORTAL_URL` to its dashboard and portal ports. `scripts/docker-build.sh` asks before it replaces a stack with the same project name that runs from another folder.

## Profiles

Optional services are grouped into profiles. Add the `--profile` flag to include them.

### Tools

```bash
docker compose --profile tools up
```

| Service  | Host Port | Description                    |
|----------|-----------|--------------------------------|
| pgadmin  | 7109      | PostgreSQL admin UI            |
| mailpit  | 7108, 1025 | Local email testing (SMTP)     |
| notify-sink | 7111   | Receives driver SMS and push notifications in place of Twilio and Expo |
| ftp      | 21, 30000-30009 | FTP server for firmware files  |
| sftp     | 2222      | SFTP server for station log uploads and firmware downloads |
| file-receiver | 7112, 7113 | HTTP and HTTPS server for station log uploads and firmware downloads |
| minio    | 7114, 7115 | S3-compatible object storage and its console |

### Monitoring

```bash
docker compose --profile monitoring up
```

| Service    | Host Port | Description                       |
|------------|-----------|-----------------------------------|
| prometheus | 9090      | Metrics collection                |
| grafana    | 7107      | Dashboards and alerting           |
| loki       | 3100      | Log aggregation                   |
| alloy      | -         | Grafana Alloy log/metric shipper  |

Prometheus collects metrics from two targets, and Grafana shows them:

| Job | Endpoint | Metrics |
|---|---|---|
| `evtivity-api` | `api:9091/metrics` (`METRICS_PORT`) | HTTP, OCPP health and business metrics, and the worker metrics the API reads from the database: jobs started and failed in the last hour, job duration, unfinished jobs, and failed and overdue cron jobs |
| `evtivity-worker` | `worker:9092/metrics` (`WORKER_METRICS_PORT`) | The worker's own endpoint: the jobs in each worker queue by state (waiting, delayed, active and failed) |

The worker endpoint listens only while `WORKER_METRICS_PORT` is set. `scripts/docker-build.sh` writes `WORKER_METRICS_PORT=9092` into `.env` when you start the monitoring profile. Without `scripts/docker-build.sh`, set it in `.env` yourself. Docker Compose publishes no host port for it: only Prometheus on the Docker network reaches it. The queue depth shows in Grafana only, not on the CSMS Dashboard.

The Grafana **System Metrics** dashboard shows the worker in its **Worker Jobs and Crons** row. These alert rules watch the worker:

| Alert | Fires when |
|---|---|
| **Worker Jobs Unfinished** | A job started 30 to 90 minutes ago never finished, for 15 minutes |
| **Cron Job Overdue** | A cron job started no run within 10 minutes of a due time in the last 70 minutes, for 10 minutes |
| **Worker Queue Backlog** | The largest queue holds more than 200 waiting jobs for 15 minutes |

### OCPI

```bash
docker compose --profile ocpi up
```

| Service      | Host Port | Description                   |
|--------------|-----------|-------------------------------|
| ocpi         | 7104      | OCPI roaming server           |
| ocpi-simulator | -         | OCPI eMSP simulator           |
| ocpi-cpo-sim | -         | OCPI CPO simulator            |

## Development Infrastructure Only

To start only the infrastructure services (useful for local development where you run application services directly):

```bash
npm run dev:infra
```

It first creates `.env` and its secrets when they are missing (see [Secrets](#secrets)), then starts postgres, redis, migrate, mailpit, prometheus, grafana, loki, and alloy. Stop them with:

```bash
npm run dev:infra:down
```

## Volumes

Persistent data is stored in named Docker volumes. Each name starts with the project name, for example `evtivity_pgdata`:

- `pgdata` - PostgreSQL data. It grows with the number of connected stations, most of all in `ocpp_message_logs` and `meter_values`. Chaos mode with many simulated stations can fill tens of gigabytes. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention).
- `redisdata` - Redis data
- `secrets` - The JWT secret, the settings key, the Redis passwords and the MinIO root password (see [Secrets](#secrets))
- `ftpdata` - FTP server files
- `pgadmindata` - pgAdmin configuration
- `prometheusdata` - Prometheus metrics
- `grafanadata` - Grafana dashboards and config
- `lokidata` - Loki log data
- `miniodata` - MinIO objects

## Environment Variables

All environment variables have shell defaults defined in `docker-compose.yml`. Override them by setting values in your shell or a `.env` file before running `docker compose up`.

```bash
# Example: override the database password
DATABASE_URL=postgres://user:pass@localhost:5433/evtivity docker compose up
```

## Mail Server

The `api`, `ocpp` and `worker` containers send email to the mail server named by `SMTP_HOST`. Without a value, they use `mailpit`, a test mail server that delivers nothing. It belongs to the [tools profile](#tools), takes mail on port 1025 and shows every message at `http://localhost:7108`.

To send real email:

1. Set the host name of your mail server in `.env`:

   ```bash
   SMTP_HOST=smtp.example.com
   ```

2. Run `docker compose up -d` again. Docker Compose recreates the three containers with the new value.
3. In the dashboard, open **Settings > Notification > SMTP Email** and enter the **Port**, **Username**, **Password** and **From Address**. These always come from the dashboard.
4. Click **Send Test**.

In Docker Compose, the **Host** on that card has no effect, because `SMTP_HOST` replaces it.

> **Warning:**
>
> Do not set `SMTP_HOST=localhost`. Inside a container, `localhost` is the container itself, so every email fails. Use a host name or address the containers can reach.

## Storage Image Origins

The CSMS and portal containers allow images from Amazon S3 (`https://*.amazonaws.com`). With an S3-compatible storage provider (MinIO or Wasabi), set `STORAGE_IMG_SRC` in `.env` to the origins stored images load from. Docker Compose passes it to the `csms` and `portal` services. At startup, each container adds the origins to the `img-src` of its Content Security Policy.

- Space-separated origins, each `scheme://host[:port]`, with an optional `*.` wildcard, for example `https://s3.example.com http://minio.local:9000`.
- Any other value, such as a path, a quote, or a semicolon, stops the container.
- With path-style requests off, images load from `<bucket>.<endpoint host>`, so list that origin.
- Empty by default. Amazon S3 needs nothing here.

```bash
STORAGE_IMG_SRC=https://s3.example.com
```

See [Storage](https://www.evtivity.com/docs/csms/settings#storage).
