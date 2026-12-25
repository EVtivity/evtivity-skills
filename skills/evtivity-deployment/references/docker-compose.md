Generated from https://www.evtivity.com/docs/deployment/docker-compose. Do not edit.

# Docker Compose

Run all EVtivity services on one machine with Docker Compose, and find its secrets, volumes and settings.

## Core Services

The default `docker compose up` starts the core services needed to run EVtivity. It needs Docker Engine 26 or later (Docker Desktop 4.29 or later).

| Service   | Host Port | Container Port | Description                          |
|-----------|-----------|----------------|--------------------------------------|
| postgres  | 5433      | 5432           | PostgreSQL 17 database               |
| redis     | 6379      | 6379           | Redis 8 cache and job queue          |
| api       | 7102      | 7102           | Fastify REST API                     |
| ocpp      | 7103, 8443| 7103, 8443     | OCPP WebSocket server                |
| csms      | 7100      | 8080           | Management dashboard (nginx)         |
| portal    | 7101      | 8080           | Driver portal (nginx)                |
| worker    | -         | -              | BullMQ job processors: cron jobs, load management, guest session linking, reservation activation, OCTT runs |
| simulator | -         | -              | Charging station simulator           |
| secrets-setup | -     | -              | Creates the secrets on the first start, then exits |
| migrate   | -         | -              | Runs Drizzle migrations, then exits  |

The databases, the API, the OCPP server, the dashboard and the portal have health checks. The `migrate` service runs first, and dependent services wait for it to complete.

```bash
docker compose up
```

## In This Section

- [Docker Compose Ports](https://www.evtivity.com/docs/deployment/docker-compose-ports): Who can reach the ports of the stack, how to move them, and how to run a second stack.
- [Docker Compose Profiles](https://www.evtivity.com/docs/deployment/docker-compose-profiles): The optional services for tools, monitoring and OCPI, and how to start only the infrastructure.
- [Set Up the Mail Server](https://www.evtivity.com/docs/deployment/docker-compose-mail): Read the emails of a Docker Compose stack in Mailpit, or send real email through your mail server.
- [Create an OCPP TLS Certificate](https://www.evtivity.com/docs/deployment/ocpp-tls-certificate): Give the OCPP server of a Docker Compose stack a certificate with the name of your CSMS.

## Secrets

`docker compose up` needs no `.env` file. On the first start, the `secrets-setup` service stores the secrets in the `<project>_secrets` volume:

- `JWT_SECRET`
- `SETTINGS_ENCRYPTION_KEY`
- `REDIS_ADMIN_PASSWORD` and the passwords of the service Redis users (`REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD`, `REDIS_CSS_PASSWORD`)
- `MINIO_ROOT_PASSWORD`, the password of the MinIO root user `evtivity` (tools profile)
- `POSTGRES_PASSWORD`, the password of the database user `evtivity`

For each secret, it stores the value set in `.env` or the shell. Without one, it generates a random value. Later starts reuse the stored values, so deleting `.env` changes nothing.

- A value set later in `.env` or the shell that differs from the stored one replaces it. This applies to the JWT secret, the Redis passwords and the MinIO root password. To sign in to the MinIO console with a password you know, set `MINIO_ROOT_PASSWORD` in `.env`.
- `POSTGRES_PASSWORD` counts only until the database exists. Change the password of an existing database with `./scripts/compose-secrets-env.sh --new-database-password`. See [Database Password](https://www.evtivity.com/docs/configuration/database-setup#database-password).
- `SETTINGS_ENCRYPTION_KEY` in `.env` must equal the stored key. Otherwise the services refuse to start, because the stored credentials were encrypted with the stored key.
- `docker compose down -v` deletes the secrets together with the database. The secrets stay while a service of a [profile](https://www.evtivity.com/docs/deployment/docker-compose-profiles#profiles) still runs. To remove everything, name the profiles: `docker compose --profile tools --profile ocpi --profile monitoring down -v`.

`scripts/docker-build.sh` and `npm run dev:infra` also create `.env` from `.env.example` when it is missing. They write random values for the secrets into it when a value is missing or a published example value. Values that are already set stay. When the stack's secrets volume exists, they leave the settings key out of `.env`. They keep `.env` readable by its owner only (mode 600), because it holds secrets.

Programs you start on the host (`npm run dev:*`) need the stored settings key, the Redis admin password and the database password. They read their other settings from `.env` too, so create the file from `.env.example` when it is missing. The script then writes the values into it:

```bash
[ -f .env ] || cp .env.example .env
./scripts/compose-secrets-env.sh
```

## Redis Users

Each service signs in to Redis as its own user. The Redis `default` user is off, so nothing reaches Redis without a password. Host tools (`npm run dev:*`, `redis-cli`, the integration tests) sign in as the development-only `admin` user with `REDIS_ADMIN_PASSWORD`. `.env` holds this password after you run `scripts/docker-build.sh`, `npm run dev:infra` or `scripts/compose-secrets-env.sh`. Load it into your shell first:

```bash
set -a; . ./.env; set +a
redis-cli --user admin --pass "$REDIS_ADMIN_PASSWORD" ping
```

## Volumes

Persistent data is stored in named Docker volumes. Each name starts with the project name, for example `evtivity_pgdata`:

- `pgdata` - PostgreSQL data. It grows with the number of connected stations, most of all in `ocpp_message_logs` and `meter_values`. Chaos mode with many simulated stations can fill tens of gigabytes. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention).
- `redisdata` - Redis data
- `secrets` - The JWT secret, the settings key, the Redis passwords, the database password and the MinIO root password (see [Secrets](#secrets))
- `database-secret` - A copy of the database password that PostgreSQL reads
- `ftpdata` - FTP server files
- `pgadmindata` - pgAdmin configuration
- `prometheusdata` - Prometheus metrics
- `grafanadata` - Grafana dashboards and config
- `lokidata` - Loki log data
- `miniodata` - MinIO objects

## Environment Variables

Set variables in your shell or in a `.env` file before you run `docker compose up`. `.env.example` lists most of them. Variables without a value use the default in `docker-compose.yml`. Some values are fixed there, among them the PostgreSQL user and database name. `CORS_ORIGIN`, `LOG_LEVEL` and `OCPP_SERVER_URL` are fixed too.

```bash
# Example: move the dashboard to port 7200
CSMS_PORT=7200 CSMS_URL=http://localhost:7200 docker compose up
```

## Storage Image Origins

The CSMS and portal containers allow images from Amazon S3 (`https://*.amazonaws.com`). With an S3-compatible storage provider (MinIO or Wasabi) or Cloudflare R2, set `STORAGE_IMG_SRC` in `.env` to the origins stored images load from. Docker Compose passes it to the `csms` and `portal` services. At startup, each container adds the origins to the `img-src` of its Content Security Policy.

- Space-separated origins, each `scheme://host[:port]`, with an optional `*.` wildcard, for example `https://s3.example.com http://minio.local:9000`.
- Any other value, such as a path, a quote, or a semicolon, stops the container.
- With path-style requests off, images load from `<bucket>.<endpoint host>`, so list that origin.
- Empty by default. Amazon S3 needs nothing here.

```bash
STORAGE_IMG_SRC=https://s3.example.com
```

See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

## Next Steps

- [Set Up the Mail Server](https://www.evtivity.com/docs/deployment/docker-compose-mail) to read the emails of the stack or send real email
- [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables) for every variable and its default
- [Helm Chart](https://www.evtivity.com/docs/deployment/helm-chart) to run EVtivity on Kubernetes
