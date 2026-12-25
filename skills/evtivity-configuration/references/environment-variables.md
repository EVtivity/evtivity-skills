Generated from https://www.evtivity.com/docs/configuration/environment-variables. Do not edit.

# Environment Variables

All environment variables for EVtivity CSMS, organized by service.

Set variables in `.env` at the repo root. Docker Compose needs no `.env`: it generates the secrets on the first start. For services you start on your machine, run `npm run dev:infra`. It creates `.env` from `.env.example` and fills in the secrets. Production deployments require you to set secrets and URLs explicitly.

## Network

| Variable | Default | Description |
|---|---|---|
| `BIND_IP` | `127.0.0.1` | IP address to bind the user-facing Docker Compose ports to (CSMS, portal, API, OCPP, OCPP TLS, OCPI). Unset, only this machine reaches them. Set `0.0.0.0` to reach the stack from other machines. Change the default admin password first. `scripts/docker-build.sh` asks once (default yes, `0.0.0.0`) and saves the answer here. The MinIO S3 API of the tools profile also binds to it. |
| `INFRA_BIND_IP` | `127.0.0.1` | IP address to bind the Docker Compose infrastructure and tool ports to (postgres, pgadmin, mailpit, ftp, prometheus, grafana, loki). The MinIO console of the tools profile also binds to it. Some use default logins, so they stay on localhost unless you set `0.0.0.0` or a LAN IP on a trusted network. Redis and the Node inspector (9229) always stay on `127.0.0.1`. |
| `COMPOSE_PROJECT_NAME` | `evtivity` | Docker Compose project name. Containers and volumes carry it. A second stack on the same machine needs its own name and free host ports. See [Docker Compose](https://www.evtivity.com/docs/deployment/docker-compose-ports#project-name). |
| `POSTGRES_PORT` | `5433` | Docker Compose host port of PostgreSQL. Programs on the host then need the same port in `DATABASE_URL`. |
| `REDIS_PORT` | `6379` | Docker Compose host port of Redis. Programs on the host then need the same port in `REDIS_URL`. |
| `OCPP_INSPECT_PORT` | `9229` | Docker Compose host port of the OCPP server's Node inspector |

## Database and Redis

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `postgres://evtivity:evtivity@localhost:5433/evtivity` | PostgreSQL connection string. In `.env` it is for programs on the host. `scripts/docker-build.sh`, `npm run dev:infra` and `scripts/compose-secrets-env.sh` write the database password of the Docker Compose stack into it. The containers do not read it. |
| `POSTGRES_PASSWORD` | - | Docker Compose only. Password of a new database. Unset, the first start generates a random one and keeps it in the secrets volume. On an existing database it changes nothing: use `scripts/compose-secrets-env.sh --new-database-password`. See [Database Password](https://www.evtivity.com/docs/configuration/database-setup#database-password). |
| `DB_POOL_MAX` | `20` | Connections each process pools (api, ocpp, ocpi, worker; the simulator defaults to `10`). Keep the sum over all processes below the PostgreSQL `max_connections` (docker-compose sets `200`). The OCPP server authenticates at most half its pool of station connections at once. |
| `DB_POOL_IDLE_TIMEOUT` | `30` | Seconds before an unused database connection closes. `0` keeps it open |
| `DB_POOL_MAX_LIFETIME` | `300` | Seconds a database connection may live before a new one replaces it |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string for pub/sub, queues, and caching. In Docker Compose, Helm, and AWS each service connects as its own ACL user (`redis://<user>:<password>@host:6379`). Docker Compose turns the Redis `default` user off, so programs on the host use `redis://admin:<REDIS_ADMIN_PASSWORD>@localhost:6379`. |
| `REDIS_TLS_CA_PEM` | - | CA certificate (PEM) that signed the Redis server certificate, for a `rediss://` URL with a private CA. The Helm chart sets it when `redisTls.enabled` |
| `REDIS_TLS_CA_FILE` | - | Path to that CA certificate, as an alternative to `REDIS_TLS_CA_PEM` |
| `REDIS_ADMIN_PASSWORD` | - | Password of the development-only Redis `admin` user that host tools (`npm run dev:*`, `redis-cli`) sign in as. Optional for Docker Compose: generated on the first start and kept in the secrets volume. A value set here wins. See [Secrets](https://www.evtivity.com/docs/deployment/docker-compose#secrets). |
| `REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD`, `REDIS_CSS_PASSWORD` | - | Passwords of the Redis users of the api, ocpp, ocpi, worker and simulator services. Optional for Docker Compose: generated on the first start and kept in the secrets volume. A value set here wins. |
| `SEED_DEMO` | `false` | Read by `npm run db:seed` and `scripts/docker-seed.sh`. Set to `true` to populate demo data (stations, sessions, drivers) when seeding. When `false`, only settings, roles, and the admin user are created. The migrate container does not auto-seed; seeding is always explicit. The demo data includes 2,000 simulated stations, which need large database storage once the simulator connects them. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention). |
| `SEED_CSS_TARGET_URL` | `ws://ocpp:7103` | Override for the OCPP URL written to simulator station rows by the demo seed, as reachable from the simulator container. |
| `SEED_CSS_TLS_TARGET_URL` | `wss://ocpp:8443` | TLS variant of the seeded simulator target URL. |
| `REGISTRATION_POLICY` | `approval-required` | Station onboarding policy at first install. `approval-required` or `open`. Change it later in the dashboard or with the API. |

## Initial Seed Credentials

Created by the migrate container's seed steps on first `docker compose up -d`. Idempotent: subsequent runs do not overwrite existing rows. Override these before bringing up the stack in any non-local environment.

| Variable | Default | Description |
|---|---|---|
| `INITIAL_ADMIN_EMAIL` | `admin@evtivity.local` | Email for the initial admin user |
| `INITIAL_ADMIN_PASSWORD` | `admin123` | Password for the initial admin user |
| `INITIAL_ADMIN_MUST_RESET_PASSWORD` | `false` | Force a password change on the admin's first login |
| `INITIAL_DRIVER_EMAIL` | `driver@evtivity.local` | Email for the initial portal driver |
| `INITIAL_DRIVER_PASSWORD` | `driver123` | Password for the initial portal driver |

## API Server

| Variable | Default | Description |
|---|---|---|
| `API_PORT` | `7102` | HTTP port for the REST API. Required outside Docker Compose, Helm and AWS. With Docker Compose it sets the host port, and the container listens on 7102. |
| `API_HOST` | `0.0.0.0` | Bind address |
| `JWT_SECRET` | - | Secret for signing JWTs. Required outside Docker Compose. The API refuses to start with a value shorter than 32 characters or a published example value (except with `NODE_ENV=test`). Use a long random value, for example `openssl rand -hex 32`. Docker Compose generates it on the first start and keeps it in the secrets volume. A value set here wins. |
| `CORS_ORIGIN` | `*` | Allowed CORS origins, comma-separated. With `NODE_ENV=production` the API does not start with `*`, so set it. `local` allows private network and same-origin requests and refuses others with 403. A listed origin gets the CORS headers. Any other origin gets the response without them, so the browser blocks the page from reading it. When the driver portal runs only at the **Driver Portal URL** of Settings > Company Info, add that origin here too. |
| `SETTINGS_ENCRYPTION_KEY` | - | Any non-empty value. The AES-256-GCM key for sensitive settings is derived from it with scrypt. Use a long random value (32 characters or more). Required outside Docker Compose. The API, OCPP server, OCPI server and worker refuse to start without it. Docker Compose generates it on the first start and keeps it in the secrets volume. A value set here must equal the stored key, or the services refuse to start. |
| `LOG_LEVEL` | `info` | Log verbosity: `trace`, `debug`, `info`, `warn`, `error`, `fatal` |
| `NODE_ENV` | `production` | `development`, `production`, or `test`. The published API, OCPP, OCPI and worker images set `production`. Docker Compose sets `development`. Development settings such as the simulated payment provider need `development` or `test`. |
| `RATE_LIMIT_MAX` | `3000` | Max requests per window for general endpoints |
| `RATE_LIMIT_WINDOW` | `1 minute` | Time window for rate limiting |
| `AUTH_RATE_LIMIT_MAX` | `30` | Max requests per window for auth endpoints |
| `AUTH_RATE_LIMIT_WINDOW` | `1 minute` | Time window for auth endpoint rate limiting |
| `FLEET_INVITATION_ADDRESS_DAILY_LIMIT` | `5` | Fleet member invitations per fleet and email address per 24 hours (1 to 100) |
| `FLEET_INVITATION_USER_HOURLY_LIMIT` | `20` | Fleet member invitations per sending user per hour (1 to 10000) |
| `FLEET_INVITATION_FLEET_DAILY_LIMIT` | `100` | Fleet member invitations per fleet per 24 hours (1 to 100000) |
| `METRICS_PORT` | `9091` | Prometheus metrics endpoint port |
| `CSMS_URL` | `http://localhost:7100` | Public URL of the CSMS frontend |
| `PORTAL_URL` | `http://localhost:7101` | Public URL of the driver portal. Links that carry a one-time code (password reset, account activation, email verification, fleet invitations, payout onboarding), payment terminal receipt links, driver passkeys and System Information always use it. QR codes, payment return pages and the other portal links use **Driver Portal URL** of Settings > Company Info when it is set, else this value. See [Company Info](https://www.evtivity.com/docs/csms/settings-company). |
| `COOKIE_DOMAIN` | - | Domain for auth cookies. Set for cross-subdomain cookies. |
| `TRUST_PROXY` | - | API and OCPI. Comma-separated IP addresses or CIDR ranges of the proxies or load balancers in front of the service. The service then takes the client address from their `X-Forwarded-For` (and the scheme from `X-Forwarded-Proto`), so rate limits, the guest charging limits per IP address, and audit and access logs see the real client behind a load balancer or ingress. Empty trusts no proxy, and behind a proxy the guest charging limits per IP address are then off. A hop count or `true` is refused at startup. Leave it empty when the ports are published directly, as in Docker Compose. The exception with Docker Compose: bus depot systems connect through the dashboard container, so they share one IP address and its connection limit. With several of them, enter the IP address of that container. |
| `WEBAUTHN_RP_ID` | - | Relying party ID of passkeys and security keys. Unset, operators use the host of `CSMS_URL` and drivers the host of `PORTAL_URL`. Set it to the CSMS host or a parent domain of it, for example `example.com` for `csms.example.com` and `portal.example.com`, to share one ID. The portal uses it only when it also covers the portal host. The API refuses to start on an IP address, a single label other than `localhost`, a value that does not cover the CSMS host, or any value while the CSMS host is an IP address. Changing it later makes every registered passkey unusable. Never use a parent domain whose subdomains serve user content or are run by third parties. See [Passkeys and Security Keys](https://www.evtivity.com/docs/configuration/passkeys). |
| `RECAPTCHA_DISABLED` | `false` | `true` switches reCAPTCHA off for the CSMS and the driver portal, whatever the settings say. Use it to get back in when reCAPTCHA refuses every sign-in, and remove it afterwards. Helm: `api.env.recaptchaDisabled`. AWS CDK: `services.api.env`. See [Set Up reCAPTCHA](https://www.evtivity.com/docs/configuration/recaptcha#get-back-in-when-nobody-can-sign-in). |
| `OCPP_STATION_TLS_URL` | - | Public `wss://` address of the OCPP TLS endpoint, without the station ID. Local Controller setup codes need it too. Used when upgrading a connected OCPP 2.0.1 or 2.1 station from `ws://` to TLS (TLS + Basic Auth or Mutual TLS). Unset: those upgrades are refused. |

## Worker

| Variable | Default | Description |
|---|---|---|
| `API_BASE_URL` | `http://localhost:7102` | Base URL the worker uses to call the API (conformance test runs) |
| `OCPP_SERVER_URL` | `ws://localhost:7103` | OCPP server URL the worker connects to (conformance test runs) |
| `WORKER_METRICS_PORT` | - | Port of the worker's Prometheus endpoint (`GET /metrics`), 1 to 65535. It reports the jobs in each worker queue by state. Unset, the endpoint does not listen. `scripts/docker-build.sh` writes `9092` into `.env` when you start the monitoring profile. Docker Compose publishes no host port for it. The Helm chart sets it only while `monitoring.enabled` is true, and the AWS stacks only while observability is on. See [Monitoring](https://www.evtivity.com/docs/deployment/docker-compose-profiles#monitoring). |
| `OCTT_OCSP_RESPONDER_URL` | - | URL at which the OCPP server reaches the test OCSP responder the worker starts for a conformance run. Unset: the OCSP tests are skipped. |

## OCPP Server

| Variable | Default | Description |
|---|---|---|
| `OCPP_PORT` | `7103` | WebSocket port for OCPP connections. With Docker Compose it sets the host port, and the container listens on 7103. |
| `OCPP_HOST` | `0.0.0.0` | Bind address |
| `OCPP_HEALTH_PORT` | `8081` | Health check endpoint port |
| `OCPP_TLS_PORT` | `8443` | TLS WebSocket port for TLS + Basic Auth and Mutual TLS connections. With Docker Compose it sets the host port, and the container listens on 8443. |
| `OCPP_TLS_CERT` | - | Path to TLS certificate file |
| `OCPP_TLS_KEY` | - | Path to TLS private key file |
| `OCPP_TLS_CA` | - | Path to CA certificate file for client cert validation |
| `OCPP_TLS_CERT_PEM` | - | Inline PEM certificate content. Alternative to `OCPP_TLS_CERT` when secrets are injected as environment variables. |
| `OCPP_TLS_KEY_PEM` | - | Inline PEM private key content |
| `OCPP_TLS_CA_PEM` | - | Inline PEM CA certificate content |
| `OCPP_MAX_CONNECTIONS_PER_IP` | `2500` | Max concurrent WebSocket connections per IP |
| `OCPP_MAX_MESSAGES_PER_IP_PER_SECOND` | `5000` | Rate limit for OCPP messages per IP |
| `OCPP_MAX_PENDING_AUTH_PER_IP` | `50` | Max connection requests from one client address (an IPv4 address, or an IPv6 /64) whose password check is still running. More answer 429. A station whose password succeeded recently is not counted. |
| `OCPP_TRUSTED_PROXY_CIDRS` | - | Comma-separated IP addresses or CIDR ranges of the proxies or load balancers in front of the OCPP server. From these peers the server takes the station address from `X-Forwarded-For` and TLS from `X-Forwarded-Proto`. Empty trusts no proxy: the socket peer counts as the client for the per-IP limits, so behind a proxy every station shares one address. A `/0` entry or a range that holds every IPv4 address is refused at startup. |
| `OCPP_INSTANCE_ID` | - | Unique pod identifier for horizontal scaling. Typically set from pod name. |
| `OCPP_WS_COMPRESSION` | `true` | WebSocket compression (permessage-deflate) on station connections. `false` turns it off. See [Compression](https://www.evtivity.com/docs/configuration/cellular-values#compression). |
| `OCPP_AUTH_MAX_CONCURRENT` | half of `DB_POOL_MAX` | Station password checks that run at once |
| `OCPP_AUTH_MAX_QUEUED` | `1000` | Station connections that may wait for a password check. More get 503 with `Retry-After`. |
| `OCPP_AUTH_MAX_WAIT_MS` | `10000` | Longest wait for a password check, in milliseconds. After it the station gets 503 with `Retry-After`. |

## OCPI Server

| Variable | Default | Description |
|---|---|---|
| `OCPI_PORT` | `7104` | HTTP port for the OCPI server |
| `OCPI_HOST` | `0.0.0.0` | Bind address |
| `OCPI_BASE_URL` | `http://localhost:7104` | Public base URL for OCPI endpoints |
| `OCPI_COUNTRY_CODE` | `US` | ISO 3166-1 alpha-2 country code |
| `OCPI_PARTY_ID` | `EVT` | Three-character party identifier |
| `OCPI_BUSINESS_NAME` | `EVtivity` | Business name sent in OCPI credentials |
| `OCPI_WEBSITE` | - | Website URL sent in OCPI credentials |
| `TRUST_PROXY` | - | Proxies whose `X-Forwarded-For` the OCPI server trusts. Same format as `TRUST_PROXY` of the API. |

## OCPI Simulator

A standalone eMSP/CPO partner simulator for testing OCPI roaming.

| Variable | Default | Description |
|---|---|---|
| `OCPI_SIM_PORT` | `3003` | HTTP port for the simulator. Docker Compose and the Helm chart set 7105 |
| `OCPI_SIM_HOST` | `0.0.0.0` | Bind address |
| `OCPI_SIM_BASE_URL` | `http://localhost:7105` | Public base URL the simulator advertises |
| `OCPI_SIM_ROLE` | `emsp` | Simulator role: `emsp` or `cpo` |
| `OCPI_SIM_COUNTRY_CODE` | `NL` | ISO 3166-1 alpha-2 country code |
| `OCPI_SIM_PARTY_ID` | `SIM` | Three-character party identifier |
| `OCPI_SIM_NAME` | `OCPI Simulator` | Display name sent in credentials |
| `OCPI_TARGET_URL` | - | OCPI server URL to auto-register against on startup |
| `OCPI_REGISTRATION_TOKEN` | - | Registration token for auto-registration, commented out in `.env.example`. Use the registration token of the partner with the simulator's country code and party ID: the one the seed prints, or a new one from **Roaming > Partners > New Registration Token**. |
| `OCPI_SIM_INCOMING_REG_TOKEN` | - | Restrict inbound registration to a specific token |
| `OCPI_SIM_AUTO_SESSION` | `false` | CPO role only. Automatically generate charging sessions. |
| `OCPI_SIM_SESSION_INTERVAL` | `60` | Seconds between auto-generated sessions |
| `OCPI_SIM_SESSION_DURATION` | `30` | Duration of each auto-generated session in seconds |
| `OCPI_SIM_TARGET_ORIGIN` | - | Replaces the scheme, host and port of every URL the simulator calls, so it reaches the OCPI server inside the stack. Docker Compose sets `http://ocpi:7104`, and the Helm chart sets the service of the OCPI server. |

## Payments

Read by the API, OCPP server, and worker.

| Variable | Default | Description |
|---|---|---|
| `PAYMENTS_ALLOW_SIMULATED` | `true` when `NODE_ENV` is `development` or `test`, otherwise `false` | Allows the test (simulated) payment provider, which moves no money. Docker Compose sets `true`. Required for demo data. Never enable it in production. See [Payment Providers](https://www.evtivity.com/docs/integrations/test-payment-provider). |
| `PAYMENT_TERMINALS_ALLOW_SIMULATED` | `true` when `NODE_ENV` is `development` or `test`, otherwise `false` | Allows the simulated payment terminals, which move no money. Docker Compose sets `true`. Never enable it in production. |

## Load Management

Read by the API and worker.

| Variable | Default | Description |
|---|---|---|
| `ENERGY_ASSETS_ALLOW_SIMULATED` | `true` when `NODE_ENV` is `development` or `test`, otherwise `false` | Allows simulated battery and solar readings (**Simulated (Development and Demos)**), which credit supply that no real equipment gives. Docker Compose sets `true`. In Helm set it with `loadManagement.allowSimulatedEnergyAssets` (default `false`). The CDK sets it with `loadManagement.allowSimulatedEnergyAssets` and refuses it in the `prod` environment. Never enable it in production. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar). |

## Integrations

Integrations (Stripe, S3, SMTP, Twilio, reCAPTCHA, Google Maps, Plug and Charge) are configured in the dashboard Settings page, including the Stripe webhook signing secret. There is no `STRIPE_WEBHOOK_SECRET` environment variable. Credentials are stored AES-256-GCM encrypted in the database.

The mail server has no environment variable. Set it under **Settings > Notification > SMTP Email**. See [Mail Server](https://www.evtivity.com/docs/deployment/docker-compose-mail).

## Charging Station Simulator

| Variable | Default | Description |
|---|---|---|
| `CSS_MODE` | `standby` | Simulator mode on startup: `standby` or `chaos`. Chaos mode needs large database storage, see [Data Retention](https://www.evtivity.com/docs/configuration/data-retention). |
| `CSS_HEALTH_PORT` | `8082` | Health check endpoint port |
| `CSS_ACTION_INTERVAL_MS` | `1000` | Milliseconds between simulated actions. Docker Compose sets `3000` when `.env` does not set it. |
| `CSS_STATION_LIMIT` | `0` | Max stations chaos mode drives. 0 for all. Every enabled simulated station stays connected and writes heartbeats to `ocpp_message_logs`, also beyond this limit. |
| `CSS_STATION_PASSWORD` | `password` | Not used. Each simulated station presents the password stored on its simulator record. |
| `CSS_FILE_TRANSFER_ALLOWED_HOSTS` | (empty) | Comma-separated hosts (`host` or `host:port`) on a loopback or private address that simulated stations may reach for log uploads and firmware downloads. With `NODE_ENV` `development` or `test`, every private address is allowed. Cloud metadata and unroutable addresses are always refused. Docker Compose sets `ftp,sftp,file-receiver`. Helm: `css.env.fileTransferAllowedHosts`. |
| `CSS_SFTP_HOST_KEY_SHA256` | - | SFTP server host key (OpenSSH `SHA256:` fingerprint) that simulated stations require while they verify server certificates. Without it, SFTP transfers fail in that case. Helm: `css.env.sftpHostKeySha256`. |
| `CSS_STATION_SIMS` | `{}` | SIM card a simulated station reports in its BootNotification when the CSMS does not know it yet. A JSON object of station ID to `iccid` and optional `imsi`, each at most 20 characters, for example `{"CS-0001":{"iccid":"8988303000000000001"}}`. An invalid value stops the simulator at startup. Without an entry, a station reports the SIM the CSMS stores for it. |
| `OCPP_SERVER_URL` | `ws://localhost:7103` | OCPP server URL the simulator connects to |
| `OCPP_TLS_SERVER_URL` | `wss://localhost:8443` | TLS OCPP server URL for TLS + Basic Auth and Mutual TLS stations |
| `TLS_REJECT_UNAUTHORIZED` | - | Simulated stations check the certificate of the OCPP server. `false` turns the check off, for example for a self-signed certificate. Docker Compose sets `false`. |
| `CSS_CLIENT_CERT` | - | Path to client certificate file for Mutual TLS stations |
| `CSS_CLIENT_KEY` | - | Path to client private key file |
| `CSS_CA_CERT` | - | Path to CA certificate file |
| `CSS_CLIENT_CERT_PEM` | - | Inline PEM client certificate content. Alternative to `CSS_CLIENT_CERT`. |
| `CSS_CLIENT_KEY_PEM` | - | Inline PEM client private key content |
| `CSS_CA_PEM` | - | Inline PEM CA certificate content |

## Frontend

| Variable | Default | Description |
|---|---|---|
| `CSMS_PORT` | `7100` | Host port for the CSMS dashboard |
| `PORTAL_PORT` | `7101` | Host port for the driver portal |
| `VITE_CSMS_AUTO_LOGIN` | - | Set to a user email to auto-login to the CSMS in development |
| `VITE_PORTAL_AUTO_LOGIN` | - | Set to a driver email to auto-login to the portal in development |
| `STORAGE_IMG_SRC` | (empty) | Space-separated origins (`scheme://host[:port]`, optional `*.` wildcard) added to the CSP `img-src` of the CSMS and portal containers, for images stored with an S3-compatible provider. Any other value stops the container. Amazon S3 needs nothing here. Helm: `storage.imgSrc`. AWS CDK: `storage.imgSrc`. See [Storage](https://www.evtivity.com/docs/csms/settings-storage). |

Frontend variables must be prefixed with `VITE_` to be exposed to the browser bundle.
