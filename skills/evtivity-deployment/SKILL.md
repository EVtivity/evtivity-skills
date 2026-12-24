---
name: evtivity-deployment
description: "Deploy and upgrade EVtivity in production: Docker images and tags, Compose on a server, the Helm chart on Kubernetes, minikube, AWS CDK on ECS Fargate, upgrades, rollbacks and a production checklist. Use to deploy on Kubernetes or AWS, pick image tags, upgrade or roll back. Not for a first local trial (evtivity-getting-started)."
license: MIT
compatibility: Docker Compose targets need Docker with Compose v2. Kubernetes targets need kubectl, Helm 3, Kubernetes 1.27+ and a Gateway API implementation (Istio or Envoy Gateway), plus minikube and optionally istioctl for local clusters. AWS needs Node.js with npm, the AWS CLI and the AWS CDK, run against your own account.
metadata:
  evtivity-version: "0.1.56"
  evtivity-release: "v0.1.56"
  evtivity-commit: "bc9e5310c4eb12cc5b2128bdbdd870575f4036d4"
  evtivity-docs-section: deployment
---

# EVtivity deployment

Not for: a first local trial on one machine (use evtivity-getting-started), individual environment variables (use evtivity-configuration), failed pods or containers (use evtivity-troubleshoot).

This skill picks a deployment target and walks through install, upgrade and production hardening. The website docs are the source of truth: read the reference for each target, then follow the workflow here. `references/helm-values.md` and `references/aws-config.md` are long: grep them for the value or step you need.

Repositories: CSMS https://github.com/EVtivity/evtivity-csms, Helm chart https://github.com/EVtivity/evtivity-csms-helm, AWS CDK app https://github.com/EVtivity/evtivity-csms-cdk.

## Step 1: choose a target

| Situation | Target | Reference |
| --- | --- | --- |
| Try EVtivity or develop on one machine | Docker Compose (evtivity-getting-started for the local setup) | `references/docker-compose.md`, `references/docker-compose-ports.md`, `references/docker-compose-profiles.md` |
| Build or run single images, size containers | Docker images | `references/docker.md` |
| Production on any Kubernetes cluster | Helm chart | `references/helm-chart.md`, `references/helm-values.md`, `references/helm-secrets.md`, `references/helm-networking.md`, `references/helm-operations.md`, `references/helm-upgrade.md` |
| Test the chart or gateway routing locally | minikube with the Helm chart | `references/minikube.md` |
| Production on AWS without managing Kubernetes | AWS CDK (ECS Fargate) | `references/aws.md`, `references/aws-deploy.md`, `references/aws-config.md` |

The Compose file builds every service from source with development Dockerfiles. Helm and CDK run the published release images.

## Images and tags (`references/docker.md`)

- Images for `linux/amd64` and `linux/arm64` under `ghcr.io/evtivity/evtivity-csms/<service>`: `api`, `ocpp`, `ocpi`, `csms`, `portal`, `worker`, `css`, `migrate`, `ocpi-simulator`.
- Every release has an exact, immutable tag without a `v` prefix: release `v0.1.38` publishes `0.1.38`. Stable releases also move `0.1`, `0`, `latest` and `stable`. Prereleases (`-alpha.N`, `-beta.N`) move only their channel alias (`alpha` or `beta`). The `nightly` tag no longer moves since v0.1.40: pin a version or use `stable`, `beta` or `alpha`.
- Pin an exact stable tag in production. Aliases change only when a deployment pulls again.
- Build from the repo root so the context includes shared packages: `docker build -f packages/api/Dockerfile -t <your-registry>/api .`
- CSMS and portal images read the API URL at runtime: set `RUNTIME_API_URL` on the container. Their nginx listens on port 8080.

## Workflow: Docker Compose on a server (`references/docker-compose.md`)

1. `docker compose up -d` starts the core services: postgres (5433), secrets-setup, redis (127.0.0.1:6379), migrate, api (7102), ocpp (7103 and 8443), csms (7100), portal (7101), worker and simulator. It needs Docker Engine 26 or later (Docker Desktop 4.29 or later) and no `.env`: secrets-setup generates the secrets into the `<project>_secrets` volume on the first start ("Secrets" on the page).
2. Profiles (`references/docker-compose-profiles.md`): `--profile tools` (pgadmin, mailpit, notify-sink, ftp, sftp, file-receiver, minio), `--profile monitoring` (prometheus, grafana, loki, alloy), `--profile ocpi` (ocpi, ocpi-simulator, ocpi-cpo-sim). Prometheus scrapes two targets: `evtivity-api` (`api:9091`, HTTP, OCPP, business and database-based worker job and cron metrics) and `evtivity-worker` (`worker:9092`, queue depth per worker queue). The worker endpoint listens only while `WORKER_METRICS_PORT` is set (`docker-build.sh` writes 9092 when monitoring starts; Helm sets it only with `monitoring.enabled`, CDK only with observability). Queue depth shows in Grafana only, not on the CSMS Dashboard.
3. Ports (`references/docker-compose-ports.md`): set `BIND_IP` for the user-facing ports: unset, they listen on 127.0.0.1 only; `BIND_IP=0.0.0.0` opens them to other machines, after you change the default admin password. Every `*_PORT` variable moves only the host port. PostgreSQL 5433 and the other infrastructure ports stay on 127.0.0.1 unless `INFRA_BIND_IP` is set; change the default PostgreSQL login `evtivity` / `evtivity` before you set it (evtivity-getting-started, "Network exposure").
4. Email: `references/docker-compose-mail.md`. A server certificate for TLS stations: `references/ocpp-tls-certificate.md`.
5. Confirm: `docker compose ps` shows the services healthy and `migrate` exited 0. `curl -s http://localhost:7102/v1/health` answers.

Data lives in named volumes. `docker compose down --volumes` deletes all of them, including the database and the secrets volume. Ask the user first.

## Workflow: Helm chart (`references/helm-chart.md`)

Prerequisites: Kubernetes 1.27+, Helm 3, kubectl and a Gateway API implementation.

1. `git clone https://github.com/EVtivity/evtivity-csms-helm.git && cd evtivity-csms-helm`.
2. Run the chart's install script (`./scripts/install.sh`). It asks for the gateway (Istio or Envoy Gateway), bundled PostgreSQL and bundled Redis, and generates `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, the admin password, database passwords and OCPP TLS certificates. Override any of them with environment variables. `REDIS_TLS=true` serves the bundled Redis over TLS.
3. Without the script (`references/helm-secrets.md`), pass secrets with `--set secrets.*` (`databaseUrl`, `redisUrls.api`, `.ocpp`, `.ocpi`, `.worker`, `.css`, `jwtSecret`, `settingsEncryptionKey`), or point `secrets.existingSecret` at a Secret you manage. Never commit secrets to `values.yaml`.
4. External Redis 7+: create the five ACL users from the chart's `redis/acl-rules.conf` before you install or upgrade.
5. Point DNS (`references/helm-networking.md`) for each hostname (default `csms`, `portal`, `api`, `ocpp`, `ocpi` under `evtivity.local`) at the gateway LoadBalancer IP.
6. Station entry points (`references/helm-networking.md`, "OCPP TLS"): profiles 0 and 1 on `ws://<ocpp route host>/<stationId>` through the gateway `HTTP` listener (on by default). Profile 2 on `wss://<ocpp route host>/<stationId>` needs an `HTTPS` gateway listener with `tls.certificateRefs` and `ocpp.env.trustedProxyCidrs` set to the gateway pod range (off by default). Profile 3 mutual TLS on `wss://<tls-lb-ip>:8443/<stationId>`, the `<release>-ocpp-tls` LoadBalancer (`ocpp.tls.enabled`, on by default; Secret `ocpp.tls.certSecret` with `tls.crt`, `tls.key`, `ca.crt`). Set `api.env.stationTlsUrl` so the API can move connected OCPP 2.x stations to TLS. For OCPP 2.0.1 the operator also picks the station's network interface (Wired 0 by default).
7. Sign in with the admin credentials the script prints. The admin must change the password at first sign-in.
8. Confirm: `kubectl get pods -n evtivity`, `helm status evtivity -n evtivity` shows `deployed`, and the dashboard loads.

`appSettings` (`references/helm-values.md`) seeds selected dashboard settings. Leave a key empty to keep the dashboard value. Payment credentials go under `appSettings.sensitive` with `--set`. The chart refuses `appSettings.payments.provider: adyen`: select Adyen in the dashboard after the upgrade (evtivity-integrations). Monitoring (`monitoring.enabled`, `references/helm-operations.md`) is off by default. Grafana starts with `admin/admin`: change it before you expose it.

The chart's uninstall script removes the releases and offers to delete PVCs and the namespace. Deleting PVCs deletes the bundled database. Ask the user first, and before any `helm uninstall`.

## Workflow: minikube (`references/minikube.md`)

1. `minikube start --cpus=4 --memory=8192`.
2. Install the Gateway API CRDs, then Istio or Envoy Gateway (exact commands and versions on the page).
3. Clone the chart and run its install script. Accept the bundled PostgreSQL and Redis.
4. Run `minikube tunnel` in a separate terminal and keep it open.
5. Add the five `*.evtivity.local` hostnames to `/etc/hosts` with the tunnel IP. This needs `sudo`: ask the user.
6. Open http://csms.evtivity.local and sign in with the printed credentials.

Teardown: the chart's uninstall script, then `minikube delete`. Both delete data. Confirm first.

## Workflow: AWS CDK (`references/aws-deploy.md`)

Six stacks per environment (`dev`, `qa`, `prod`): Network, Domain, Storage, Data, Alb, App. You need your own AWS account and a Route 53 hosted zone.

1. `git clone https://github.com/EVtivity/evtivity-csms-cdk.git && cd evtivity-csms-cdk && npm ci`
2. `cp config/dev.local.yaml.example config/dev.local.yaml` and fill in the account, hosted zone ID and admin email. The file is gitignored.
3. `npm run typecheck && npm run lint && npm test`
4. Bootstrap once per account and region: `npx cdk bootstrap aws://ACCOUNT_ID/us-east-1`
5. `npm run synth -- --context env=dev`, show the user the result, then `npm run deploy -- --context env=dev --all` after the user confirms: it creates billable resources (monthly costs per environment: `references/aws.md`).
6. A database job runs migrations, creates the app role, seeds the first admin and writes settings before services start.
7. Sign in as `initialAdmin.email`. The password: `aws secretsmanager get-secret-value --secret-id evtivity/<env>/initial-admin --query SecretString --output text`.

Station entry points (`<zone>` is `<subdomain>.<apex>`; the dev config turns on all three, qa and prod only profile 2):

| Security profile | Station URL | Setting |
|---|---|---|
| 0 and 1 | `ws://ocpp.<zone>/<stationId>` | `alb.ocppPlainWs: true` (ALB port 80, passwords unencrypted) |
| 2 | `wss://ocpp.<zone>/<stationId>` | always on (ALB, ACM certificate) |
| 3 (mutual TLS) | `wss://ocpp-tls.<zone>:8443/<stationId>` | `ocppTls.enabled: true` and `ocppTls.secretName` (NLB, TCP passthrough) |

Create the profile 3 secret before the deploy: Secrets Manager JSON with the PEM keys `cert` (names `ocpp-tls.<zone>` exactly, no wildcard: stations refuse one), `key` and `ca` (signs station client certificates). Exact command on the page. Config file options: `references/aws-config.md`.

Enter payment credentials in the dashboard, not the config. `payments.allowSimulatedProvider` is refused in `prod`. The SIM provider settings can be seeded in `appSettings` (CDK `sim.*` keys, Helm `appSettings.sim.*`); the Hologram API key goes in the dashboard only (evtivity-integrations). Ask the user before `cdk destroy` or deleting any stack: the Data stack holds the database.

## Workflow: upgrade a release

1. Read the GitHub release notes of every version between the current and the target: `gh release view v<version> -R EVtivity/evtivity-csms`. Start with **Breaking changes** and **Upgrade notes**.
2. Follow required upgrade paths. Example: installs on v0.1.37 or earlier upgrade to v0.1.38 and let every pod roll over before the release after it. v0.1.40 needs v0.1.39 first: its migration drops the old `stripe_*` columns, so no rollback below v0.1.39 afterwards. v0.1.40 also changes the Redis ACL (`report_generate`, worker read of `ocpp:conn:*`): upgrade the Helm chart or CDK stack together with the images, else reports and the offline sweep fail with `NOPERM`.
3. Back up the database with `pg_dump` first. Rollbacks never reverse migrations.
4. Pin the target to an exact stable tag, then:
   - Compose: check out the release tag, then `docker compose up -d --build`.
   - Helm (`references/helm-upgrade.md`): `git pull` in the chart repo, then `helm upgrade evtivity . -n evtivity --reuse-values --set image.tag=<version>`. The migration job runs `pre-upgrade`, so a failed migration stops the upgrade and old pods keep running.
   - AWS CDK: pull the CDK repo (each stable release bumps `image.tag`), review, then `npm run deploy -- --context env=<env> --all`.
5. Confirm: `kubectl rollout status deployment -n evtivity` (Helm), the pod images match the tag, `GET /v1/version` shows the new version, and stations reconnect.

Helm rollback (`references/helm-upgrade.md`): `helm history evtivity -n evtivity`, then `helm rollback evtivity <revision> -n evtivity`. It restores manifests and images, not the database schema. Confirm before rolling back across a release with schema changes.

## Production checklist

- Strong unique `JWT_SECRET` and `SETTINGS_ENCRYPTION_KEY`. Never change `SETTINGS_ENCRYPTION_KEY` on a live install without user approval.
- Change the initial admin password. Helm and CDK force a reset at first sign-in. For Compose, set `INITIAL_ADMIN_*` before the first start.
- One Redis user and password per service. Keep Redis and PostgreSQL off public networks.
- `PAYMENTS_ALLOW_SIMULATED=false` (Helm and CDK `payments.allowSimulatedProvider: false`) and `NODE_ENV=production`.
- Pin exact image tags. Run only stable releases.
- Set the public URLs (`CSMS_URL`, `PORTAL_URL`, `OCPP_STATION_TLS_URL`) and serve the frontends and API over HTTPS. Use OCPP security profile 2 or 3 for real stations.
- Keep monitoring internal, change the Grafana admin password, back up PostgreSQL before every upgrade.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).
