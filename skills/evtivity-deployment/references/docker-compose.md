Generated from https://www.evtivity.com/docs/deployment/docker-compose. Do not edit.

# Docker Compose

Run all EVtivity services locally with Docker Compose, including optional tools and monitoring.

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

## Secrets

`docker compose up` needs no `.env` file. On the first start, the `secrets-setup` service stores the secrets in the `<project>_secrets` volume:

- `JWT_SECRET`
- `SETTINGS_ENCRYPTION_KEY`
- `REDIS_ADMIN_PASSWORD` and the passwords of the service Redis users (`REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD`, `REDIS_CSS_PASSWORD`)
- `MINIO_ROOT_PASSWORD`, the password of the MinIO root user `evtivity` (tools profile)

For each secret, it stores the value set in `.env` or the shell. Without one, it generates a random value. Later starts reuse the stored values, so deleting `.env` changes nothing.

- A value set later in `.env` or the shell that differs from the stored one replaces it. This applies to the JWT secret, the Redis passwords and the MinIO root password. To sign in to the MinIO console with a password you know, set `MINIO_ROOT_PASSWORD` in `.env`.
- `SETTINGS_ENCRYPTION_KEY` in `.env` must equal the stored key. Otherwise the services refuse to start, because the stored credentials were encrypted with the stored key.
- `docker compose down -v` deletes the secrets together with the database. The secrets stay while a service of a [profile](#profiles) still runs. To remove everything, name the profiles: `docker compose --profile tools --profile ocpi --profile monitoring down -v`.

`scripts/docker-build.sh` and `npm run dev:infra` also create `.env` from `.env.example` when it is missing. They write random values for the secrets into it when a value is missing or a published example value. Values that are already set stay. When the stack's secrets volume exists, they leave the settings key out of `.env`. They keep `.env` readable by its owner only (mode 600), because it holds secrets.

Programs you start on the host (`npm run dev:*`) need the stored settings key and the Redis admin password. They read their other settings from `.env` too, so create the file from `.env.example` when it is missing. The script then writes both values into it:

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

## Port Binding

User-facing ports (csms, portal, api, ocpp including 8443, ocpi, and the MinIO S3 API 7114 of the tools profile) bind to `BIND_IP`. With no `BIND_IP` set, Docker Compose publishes them on `127.0.0.1` only, so only this machine reaches the stack. To reach it from other machines, set `BIND_IP=0.0.0.0` in `.env`. `scripts/docker-build.sh` asks once whether other devices on your network may connect and saves the answer as `BIND_IP` in `.env`: `0.0.0.0` for yes (the default), `127.0.0.1` for no. Infrastructure and tool ports (postgres 5433, pgadmin 7109, mailpit 7108 and SMTP 1025, ftp 21 and 30000-30009, sftp 2222, notify-sink 7111, file-receiver 7112 and 7113, the MinIO console 7115, prometheus 9090, grafana 7107, loki 3100) bind to `INFRA_BIND_IP` (default `127.0.0.1`), because these services use default logins. Redis (6379) and the OCPP server's Node inspector (9229) always bind to `127.0.0.1`. The inspector also listens on `127.0.0.1` inside the container; set `NODE_INSPECT=--inspect=0.0.0.0:9229` in `.env` to attach a debugger from the host.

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
| `GRAFANA_PORT` | 7107 | grafana |
| `MAILPIT_PORT` | 7108 | mailpit |
| `PGADMIN_PORT` | 7109 | pgadmin |
| `NOTIFY_SINK_PORT` | 7111 | notify-sink |
| `FILE_RECEIVER_PORT` | 7112 | file-receiver |
| `FILE_RECEIVER_TLS_PORT` | 7113 | file-receiver (TLS) |
| `MINIO_PORT` | 7114 | minio |
| `MINIO_CONSOLE_PORT` | 7115 | minio (console) |
| `SFTP_PORT` | 2222 | sftp |

Programs on the host then need the same port, for example in `DATABASE_URL` and `REDIS_URL`. When you move `CSMS_PORT` or `PORTAL_PORT`, also set `CSMS_URL` and `PORTAL_URL` to the new ports, for example `CSMS_URL=http://localhost:7200`.

### Exposing Infrastructure Ports

To expose the infrastructure ports, set `INFRA_BIND_IP=0.0.0.0` (or a LAN IP) in `.env`. Do this only on a trusted network. PostgreSQL then accepts its fixed `evtivity` / `evtivity` login from your network. The safer way to reach these ports from another machine is an SSH tunnel, for example for Grafana:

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

`notify-sink` receives messages only while both of these variables are set in `.env`:

```bash
NOTIFICATIONS_ALLOW_TEST_SINK=true
NOTIFICATIONS_TEST_SINK_URL=http://notify-sink:8080
```

`scripts/docker-build.sh` sets them for its own run only, when you choose the dev tools. A later `docker compose up -d` without them sends SMS and push to Twilio and Expo again.

pgAdmin starts without a saved connection. Add a server with the host `postgres`, the port `5432`, and `evtivity` as the user, password and database.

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

To start only the infrastructure services (useful for local development where you run application services directly), run this command. It needs Node.js 26 or later on your machine:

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

Set variables in your shell or in a `.env` file before you run `docker compose up`. `.env.example` lists most of them. Variables without a value use the default in `docker-compose.yml`. Some values are fixed there, among them the PostgreSQL user, password and database name. `CORS_ORIGIN`, `LOG_LEVEL` and `OCPP_SERVER_URL` are fixed too.

```bash
# Example: move the dashboard to port 7200
CSMS_PORT=7200 CSMS_URL=http://localhost:7200 docker compose up
```

## Mail Server

The mail server is set on the settings page: **Settings > Notification > SMTP Email**. A new Docker Compose stack already has `mailpit` there, a test mail server that delivers nothing. It belongs to the [tools profile](#tools) and shows every message at `http://localhost:7108`.

To read the emails in Mailpit:

1. Start the tools profile with `docker compose --profile tools up -d`.
2. In the dashboard, open **Settings > Notification > SMTP Email**. Enter an email address, such as `me@example.com`, in the field beside **Send Test** and click **Send Test**.
3. Open `http://localhost:7108`.

To send real email:

1. In the dashboard, open **Settings > Notification > SMTP Email**.
2. Enter the **Host**, **Port**, **Username**, **Password** and **From Address** of your mail server, then save. A blank port means 587.
3. Enter your email address in the field beside **Send Test** and click **Send Test**.

To go back to Mailpit, set **Host** to `mailpit` and **Port** to `1025`, and leave the username and password empty.

> **Warning:**
>
> Do not enter `localhost` as the host. Inside a container, `localhost` is the container itself, so every email fails. Use a host name or address the containers can reach.

## OCPP TLS Certificate

A station or a Local Controller that connects over TLS checks the certificate of the OCPP server. The stack starts with a test certificate that is made when the `ocpp` image is built. It names only `localhost`, `ocpp` and `127.0.0.1`, and a new build can replace it. A Local Controller or a station on another machine therefore refuses it.

Give the OCPP server a certificate with the name of your CSMS. `docker-compose.yml` sets `OCPP_TLS_CERT`, `OCPP_TLS_KEY` and `OCPP_TLS_CA` to the test files, so values in `.env` have no effect. A `docker-compose.override.yml` file replaces them.

1. Create a folder next to the `evtivity-csms` folder, not inside it. Docker copies files inside it into the images. Run this in the `evtivity-csms` folder:

```bash
mkdir -p ../csms-tls/server
chmod 700 ../csms-tls ../csms-tls/server
cd ../csms-tls
```

2. Create a certificate authority (CA). OpenSSL asks you to choose a passphrase for its key:

```bash
openssl req -x509 -newkey ec -pkeyopt ec_paramgen_curve:P-256 \
  -keyout csms-ca.key -out csms-ca.crt -days 3650 \
  -subj "/O=Example CPO/CN=Example CSMS CA" \
  -addext "basicConstraints=critical,CA:TRUE" -addext "keyUsage=critical,keyCertSign,cRLSign"
```

3. Create the server key and its certificate. Replace `csms.example.com` with the name that stations and controllers use. To connect by IP address, add the address to the first line, for example `,IP:192.168.1.20`. Keep `DNS:ocpp`, the name of the OCPP server inside the stack:

```bash
printf 'subjectAltName=DNS:csms.example.com,DNS:ocpp,DNS:localhost\nbasicConstraints=critical,CA:FALSE\nkeyUsage=critical,digitalSignature\nextendedKeyUsage=serverAuth\n' > server.ext

openssl genpkey -algorithm EC -pkeyopt ec_paramgen_curve:P-256 -out server/ocpp-server.key

openssl req -new -key server/ocpp-server.key -subj "/CN=csms.example.com" -out ocpp-server.csr

openssl x509 -req -in ocpp-server.csr -CA csms-ca.crt -CAkey csms-ca.key \
  -CAcreateserial -days 365 -sha256 -extfile server.ext -out server/ocpp-server.crt
```

4. Go back to the `evtivity-csms` folder with `cd ../evtivity-csms`. Create the file `docker-compose.override.yml` there:

```yaml
services:
  ocpp:
    volumes:
      - ../csms-tls/server:/csms-tls:ro
    environment:
      OCPP_TLS_CERT: /csms-tls/ocpp-server.crt
      OCPP_TLS_KEY: /csms-tls/ocpp-server.key
```

5. Start the stack again. Docker Compose reads the new file by itself:

```bash
docker compose up -d
```

6. Check the certificate. The output must contain `SSL certificate verify ok.` or, with a newer curl, `SSL certificate verified`. Any other result names the problem. The command ends after 5 seconds:

```bash
curl -sv -m 5 --cacert ../csms-tls/csms-ca.crt \
  --resolve csms.example.com:8443:127.0.0.1 https://csms.example.com:8443/ 2>&1 | grep SSL
```

What to do with the files:

- **`csms-ca.crt`** is the CA certificate for a Local Controller (its `csms-root-ca.crt`) and for stations that connect over TLS. You may give it to anyone.
- **`csms-ca.key`** signs new certificates. Keep it in a safe place off this machine.
- **`server/ocpp-server.key`** is not encrypted, because the OCPP server reads it at the start. Only you can open its folder.

Other machines also need the name `csms.example.com` in their DNS and access to port 8443. See [Port Binding](#port-binding).

The simulated stations keep working, because they reach the OCPP server by the name `ocpp`. The certificate is valid for 365 days. To renew it, repeat step 3 with the same CA and run `docker compose restart ocpp`.

When you already have a certificate from another CA, copy its certificate chain and its key to the `server` folder instead of steps 2 and 3. It must also name `ocpp` when simulated stations check certificates. By default, they do not.

`OCPP_TLS_CA` still names the test CA. It checks the client certificates of stations with [Mutual TLS](https://www.evtivity.com/docs/csms/security-profile-change#for-mutual-tls). To accept your own, copy the CA that signs them to the `server` folder and set `OCPP_TLS_CA` in the same file.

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
