# Docker Compose on a server

Part of the evtivity-deployment skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/docker-compose.md`.

1. `docker compose up -d` starts the core services: postgres (5433), secrets-setup, redis (127.0.0.1:6379), migrate, api (7102), ocpp (7103 and 8443), csms (7100), portal (7101), worker and simulator. It needs Docker Engine 26 or later (Docker Desktop 4.29 or later) and no `.env`: secrets-setup generates the secrets into the `<project>_secrets` volume on the first start ("Secrets" on the page).
2. Profiles (`references/docker-compose-profiles.md`): `--profile tools` (pgadmin, mailpit, notify-sink, ftp, sftp, file-receiver, minio), `--profile monitoring` (prometheus, grafana, loki, alloy), `--profile ocpi` (ocpi, ocpi-simulator, ocpi-cpo-sim). Prometheus scrapes two targets: `evtivity-api` (`api:9091`, HTTP, OCPP, business and database-based worker job and cron metrics) and `evtivity-worker` (`worker:9092`, queue depth per worker queue). The worker endpoint listens only while `WORKER_METRICS_PORT` is set (`docker-build.sh` writes 9092 when monitoring starts; Helm sets it only with `monitoring.enabled`, CDK only with observability). Queue depth shows in Grafana only, not on the CSMS Dashboard.
3. Ports (`references/docker-compose-ports.md`): set `BIND_IP` for the user-facing ports: unset, they listen on 127.0.0.1 only; `BIND_IP=0.0.0.0` opens them to other machines, after you change the default admin password. Every `*_PORT` variable moves only the host port. PostgreSQL 5433 and the other infrastructure ports stay on 127.0.0.1 unless `INFRA_BIND_IP` is set; change the default PostgreSQL login `evtivity` / `evtivity` before you set it (evtivity-getting-started, "Network exposure").
4. Email: `references/docker-compose-mail.md`. A server certificate for TLS stations: `references/ocpp-tls-certificate.md`.
5. Confirm: `docker compose ps` shows the services healthy and `migrate` exited 0. `curl -s http://localhost:7102/v1/health` answers.

Data lives in named volumes. `docker compose down --volumes` deletes all of them, including the database and the secrets volume. Ask the user first.
