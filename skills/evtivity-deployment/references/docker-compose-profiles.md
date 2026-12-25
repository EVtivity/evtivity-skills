Generated from https://www.evtivity.com/docs/deployment/docker-compose-profiles. Do not edit.

# Docker Compose Profiles

The optional services for tools, monitoring and OCPI, and how to start only the infrastructure.

This page lists the services each Docker Compose profile adds to the core services.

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

pgAdmin starts without a saved connection. Add a server with the host `postgres`, the port `5432`, and `evtivity` as the user and database. `./scripts/compose-secrets-env.sh --show-database-password` prints the password.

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

It first creates `.env` and its secrets when they are missing (see [Secrets](https://www.evtivity.com/docs/deployment/docker-compose#secrets)), then starts postgres, redis, migrate, mailpit, prometheus, grafana, loki, and alloy. Stop them with:

```bash
npm run dev:infra:down
```
