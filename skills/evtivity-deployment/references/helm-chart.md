Generated from https://www.evtivity.com/docs/deployment/helm-chart. Do not edit.

# Helm Chart

Deploy EVtivity CSMS on Kubernetes using the evtivity-csms Helm chart with Gateway API routing, OCPP TLS, and optional monitoring.

## Overview

The `evtivity-csms` Helm chart deploys the full EVtivity CSMS platform on Kubernetes. The chart lives in a separate repository (`evtivity-csms-helm`) and packages all microservices, gateway routing, secrets, migrations, and optional monitoring.

Chart name: `evtivity-csms`
Type: application
Source: [github.com/EVtivity/evtivity-csms-helm](https://github.com/EVtivity/evtivity-csms-helm)

PostgreSQL and Redis are not bundled as subcharts. They are installed separately by the install script or by you.

## Prerequisites

- Kubernetes cluster (1.27+)
- Helm 3
- A Gateway API implementation: [Istio](https://istio.io/) (recommended) or [Envoy Gateway](https://gateway.envoyproxy.io/)
- `kubectl` configured for your cluster

## Install Script

The interactive install script handles dependency installation, secret generation, TLS certificate creation, and chart deployment.

```bash
git clone https://github.com/EVtivity/evtivity-csms-helm.git
cd evtivity-csms-helm
./scripts/install.sh
```

The script asks these questions. Press Enter to accept a default:

1. **Gateway implementation** - Istio (default) or Envoy Gateway (lightweight ingress-only routing). The script uses an implementation that is already in the cluster and installs it otherwise.
2. **Bundled PostgreSQL** - yes (default, installs Bitnami PostgreSQL via Helm) or no (the script asks for the host, port, database, user and password)
3. **Bundled Redis** - yes (default, installs Bitnami Redis via Helm with one ACL user per service) or no (the script asks for the host, port, and the password of each service user)
4. **Redis over TLS** - no (default) or yes, for the bundled Redis only (see [Redis TLS](#redis-tls))
5. **Monitoring** - no (default) or yes (Prometheus and Grafana). After a yes, the script also asks about log aggregation with Loki and Alloy.

The script auto-generates random values for `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `ADMIN_PASSWORD`, and database passwords. Override any value with environment variables:

```bash
JWT_SECRET="$(openssl rand -hex 32)" SETTINGS_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  POSTGRES_PASSWORD=mypass ./scripts/install.sh
```

`JWT_SECRET` and `SETTINGS_ENCRYPTION_KEY` need at least 32 characters. Use only letters and digits in the passwords, because they become part of a connection URL.

With `POSTGRES_HOST` or `REDIS_HOST` set, the script uses that external server and skips the question about the bundled one. For an external Redis, create its users first (see [Redis Access Control](#redis-access-control)):

```bash
POSTGRES_HOST=db.example.com REDIS_HOST=redis.example.com ./scripts/install.sh
```

The script asks for the passwords without showing them.

Supported env var overrides: `POSTGRES_PASSWORD`, `REDIS_PASSWORD` (the Redis admin user), `REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD`, `REDIS_CSS_PASSWORD`, `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `ADMIN_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `REDIS_HOST`, `REDIS_PORT`.

After installation, the script prints the default admin credentials. The admin user is created with `mustResetPassword: true`, forcing a password change on first login.

The script installs the chart with `--wait --timeout 15m` (set `CSMS_WAIT_TIMEOUT` to change it) and returns once every Deployment is ready. Helm also waits for the address of the OCPP TLS LoadBalancer, so on a cluster without a LoadBalancer provider (kind, or minikube without `minikube tunnel`) set `CSMS_WAIT=false`.

If the script stops with an error, correct the cause and run it again. A second run keeps the keys and the PostgreSQL password of the first one, and it does not change the password of an existing admin user.

## Services

The chart deploys seven microservices, each with an independent enable toggle:

| Service | Port | Image | Health Probe | Description |
|---------|------|-------|-------------|-------------|
| API | 7102 | api | HTTP /v1/health | Fastify REST API |
| OCPP | 7103, 8443 | ocpp | HTTP / on 8081 | OCPP WebSocket server |
| OCPI | 7104 | ocpi | TCP 7104 | OCPI roaming server |
| CSMS | 7100 | csms | HTTP /health (nginx) | Operator dashboard |
| Portal | 7101 | portal | HTTP /health (nginx) | Driver portal |
| Worker | - | worker | - | Background job processor |
| CSS | - | css | HTTP / on 8082 | Charging station simulator |

Two OCPI simulator services are also available for testing:

| Service | Port | Role | Description |
|---------|------|------|-------------|
| OCPI Sim | 7105 | eMSP | Simulates an external eMSP partner |
| OCPI CPO Sim | 7106 | CPO | Simulates an external CPO with auto-session generation |

Both simulators use the same Docker image (`ocpi-simulator`) with different env vars. They are internal-only with no external HTTPRoute.

## Gateway API

The chart uses `gateway.networking.k8s.io/v1` (GA) for ingress routing. Each service gets its own hostname via HTTPRoute resources. All hostnames share a single LoadBalancer IP.

Default hostnames:

- `csms.evtivity.local`
- `portal.evtivity.local`
- `api.evtivity.local`
- `ocpp.evtivity.local`
- `ocpi.evtivity.local`

### Istio (Default)

Istio routes the outside traffic to the services and can also run as a service mesh between them. The install script sets `istio.enabled: true` when you choose Istio. The chart then creates:

- **PeerAuthentication** - namespace-wide mTLS (default STRICT)
- **AuthorizationPolicy** - per-service rules allowing traffic only from the Istio gateway service account

These rules apply only to pods that run the Istio sidecar proxy. The install script does not add it. The traffic between the services inside the cluster is therefore neither encrypted nor restricted. From outside the cluster, the services are reachable only through the Gateway and the OCPP TLS LoadBalancer.

### Envoy Gateway

Envoy Gateway is a lightweight alternative that handles ingress routing only. No mTLS between services, no authorization policies. Set `gatewayClassName: eg` and `istio.enabled: false`.

### DNS

The Gateway creates a `type: LoadBalancer` Service. DNS records for each hostname must point to the LoadBalancer's external IP. Configure this manually or with [external-dns](https://github.com/kubernetes-sigs/external-dns).

### Bus Depot Interface

Bus depot systems connect to `wss://<api host>/vdv463`. The API route carries it, WebSocket upgrades included, so it needs no route of its own. The API accepts these connections only over TLS: end TLS at the gateway and set `api.env.trustProxy` to the gateway pod range, so the API trusts the forwarded protocol.

Turn the interface on in the CSMS settings (off on a fresh install). See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems).

## OCPP TLS

The install script turns on OCPP TLS for station connections on port 8443. In the chart itself it is off (`ocpp.tls.enabled: false`). When it is on, the chart creates a separate LoadBalancer Service for direct TLS access, supporting both Mutual TLS (client certificate validation) and No Auth through TLS + Basic Auth (no client certificate) on the same port.

The install script generates self-signed certificates automatically:

- **CA** - P-256 EC, 10-year validity
- **Server cert** - signed by the CA, stored in `{release}-ocpp-tls` Secret
- **CSS client cert** - signed by the same CA, stored in `{release}-css-tls` Secret

The TLS Secret must contain `tls.crt`, `tls.key`, and `ca.crt`.

The certificate names the OCPP host of `values.yaml`, by default `ocpp.evtivity.local`. For other names or addresses, set `OCPP_TLS_HOSTS` and `OCPP_TLS_IPS`:

```bash
OCPP_TLS_HOSTS=ocpp.example.com OCPP_TLS_IPS=203.0.113.10 ./scripts/install.sh
```

Stations that use TLS and Local Controllers need the CA certificate. Save it with:

```bash
kubectl get secret evtivity-ocpp-tls -n evtivity -o jsonpath='{.data.ca\.crt}' | base64 --decode > csms-ca.crt
```

Another run of the script keeps this certificate. A run with `OCPP_TLS_HOSTS` or `OCPP_TLS_IPS` creates a new CA and a new certificate. Install the new CA certificate on the stations and controllers afterwards.

Stations connect through up to three entry points:

| Security profile | Station URL | Values | Default |
|---|---|---|---|
| 0 and 1 | `ws://<ocpp route host>/<stationId>` | The OCPP route in `gatewayAPI.routes` and an `HTTP` gateway listener | On |
| 2 | `wss://<ocpp route host>/<stationId>` | An `HTTPS` gateway listener with `tls.certificateRefs`, and `ocpp.env.trustedProxyCidrs` | Off |
| 3 (mutual TLS) | `wss://<tls-lb-ip>:8443/<stationId>` | `ocpp.tls.enabled`, `ocpp.tls.certSecret`, `ocpp.tls.port` | Off (on with the install script) |

The gateway terminates TLS for security profile 2 and forwards `X-Forwarded-Proto`. The OCPP server trusts that header only from the CIDRs in `ocpp.env.trustedProxyCidrs`, so set them to the gateway pod range. Security profile 2 stations can also connect to the LoadBalancer on port 8443 without a client certificate. A server certificate must name the host stations connect to exactly: stations refuse a wildcard certificate by default.

The API needs the public TLS address to move a connected OCPP 2.0.1 or 2.1 station from `ws://` to TLS. Set `api.env.stationTlsUrl` (for example `wss://<tls-lb-ip>:8443`). When it is empty and the gateway serves HTTPS, the chart uses `wss://<ocpp route host>`. Otherwise those upgrades are refused.

## Secrets

Two modes for managing sensitive values:

### Chart-Managed (Default)

Set `secrets.create: true` (default). The chart creates a Kubernetes Secret from values passed via `--set` flags. Never commit secrets to `values.yaml`.

Required keys:

| Key | Description |
|-----|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL_API`, `REDIS_URL_OCPP`, `REDIS_URL_OCPI`, `REDIS_URL_WORKER`, `REDIS_URL_CSS` | Redis URL of each service's own ACL user (`ocpi` and `css` only when enabled) |
| `JWT_SECRET` | JWT signing key |
| `SETTINGS_ENCRYPTION_KEY` | AES-256 encryption key for settings |

```bash
helm install evtivity ./evtivity-csms-helm \
  --namespace evtivity --create-namespace \
  --set fullnameOverride=evtivity \
  --set dependencies.postgresHost="db.example.com" \
  --set dependencies.redisHost="redis.example.com" \
  --set secrets.databaseUrl="postgres://..." \
  --set secrets.redisUrls.api="redis://api:..." \
  --set secrets.redisUrls.ocpp="redis://ocpp:..." \
  --set secrets.redisUrls.worker="redis://worker:..." \
  --set secrets.jwtSecret="..." \
  --set secrets.settingsEncryptionKey="..." \
  --set initialAdmin.password="..."
```

Run it in the folder that holds `evtivity-csms-helm`. Istio must already run in the cluster: this command installs only the chart. `secrets.jwtSecret` and `secrets.settingsEncryptionKey` need at least 32 characters. `fullnameOverride` gives the Services the short names that this page uses, such as `evtivity-api`.

### External Secrets

Set `secrets.create: false` and `secrets.existingSecret: "my-evtivity-secrets"` to reference a pre-existing Secret created by Vault, Sealed Secrets, or ExternalSecrets. The Secret must contain the same keys: `DATABASE_URL`, `REDIS_URL_API`, `REDIS_URL_OCPP`, `REDIS_URL_OCPI`, `REDIS_URL_WORKER`, `REDIS_URL_CSS`, `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`.

### Redis Access Control

Each service connects to Redis as its own ACL user. The chart's `redis/acl-rules.conf` lists the users and what each may do:

| User | Keys | Pub/sub channels |
|------|------|------------------|
| `api` | Response cache, attestation nonces, SIM provider keys (`~sim:*`), payment process watch key (read only) | Core channels and the simulator channels |
| `ocpp` | Station connection registry | Core channels |
| `worker` | BullMQ queues, maintenance locks, payment process watch key | Core channels |
| `ocpi` | OCPI pull locks | `ocpp_commands`, `ocpp_command_results`, `csms_events`, `ocpi_push`, `ocpi_sync`, `ocpi_register` |
| `css` | None | `css_commands`, `css_command_results` |

No user may run admin or dangerous commands (`CONFIG`, `MODULE`, `FLUSHALL`, `KEYS`, `REPLICAOF`, `SHUTDOWN`, `ACL SETUSER` and the rest of the `@dangerous` category). `INFO` stays allowed because BullMQ reads it. A leaked simulator or OCPI credential can no longer command stations, read queued jobs, or reconfigure Redis.

The install script creates the users in the bundled Redis. For an external Redis (7 or later), create them before installing or upgrading. This prints one `ACL SETUSER` command per user. Replace each `CHANGE_ME_*` with a URL-safe password without commas:

```bash
awk '$1 == "user" { name = $2; $1 = $2 = ""; printf "ACL SETUSER %s reset on >CHANGE_ME_%s%s\n", name, toupper(name), $0 }' redis/acl-rules.conf
```

Run them with `redis-cli` as an admin user, persist them (`ACL SAVE` or `CONFIG REWRITE`), and set `secrets.redisUrls.<user>` to `redis://<user>:<password>@<host>:<port>`.

The chart refuses to render while `secrets.redisUrl` is set.

### Redis TLS

Off by default. With TLS on, the per-service passwords and all Redis traffic are encrypted between the pods and Redis, which sits outside the Istio mesh.

- **Bundled Redis:** run `REDIS_TLS=true ./scripts/install.sh` (or answer yes to the TLS prompt). The script stores the Redis server certificate in the Secret `<release>-redis-tls`, starts Redis with TLS only, switches the service URLs to `rediss://`, and sets `redisTls.enabled` and `redisTls.caSecret`. By default it makes a private CA. With cert-manager, set `REDIS_TLS_ISSUER` (and `REDIS_TLS_ISSUER_KIND`, default `ClusterIssuer`) to a CA or self-signed issuer. A re-run keeps an existing certificate.
- **Chart values:** `redisTls.enabled: true` and `redisTls.caSecret` (key `redisTls.caKey`, default `ca.crt`) give every service the CA in `REDIS_TLS_CA_PEM`. The chart refuses to render while a service URL is not `rediss://`.
- **Managed Redis with a public certificate:** use `rediss://` URLs and leave `redisTls` off.

## Credential Rotation

Off by default. With `credentialRotation.enabled: true`, a CronJob rotates the PostgreSQL and Redis passwords of the services on a schedule, without downtime. It needs admin credentials for both servers, so you turn it on deliberately.

Each run works in five steps:

1. The job checks every connection and server setting. It changes nothing when a check fails.
2. It adds new credentials next to the old ones. The services log in to PostgreSQL as one of two alternating roles, `evtivity_app` and `evtivity_app_clone`, both members of `evtivity_app_group`. The idle role gets a new password. Each Redis service user gets a second password.
3. It writes the new URLs to the Secret `<fullname>-credentials` and restarts the api, ocpp, ocpi, worker, and css Deployments.
4. When every rollout completes, it waits `revokeDelaySeconds` for terminating pods, then removes the old credentials.
5. With `database.rotateOwner`, it also changes the owner password, which only the migrate and seed jobs use.

If a rollout does not finish within `rolloutTimeoutSeconds`, or the run fails before step 4, the old credentials stay valid and the pods keep running. The next run finishes the rollout before it rotates again. A failed run shows as a failed Job of the CronJob and logs `[rotation] failed: <reason>`. At the first run the services move from the owner role to `evtivity_app`, which holds data privileges only. Migrations still run as the owner.

Run one rotation now:

```bash
kubectl create job --from=cronjob/<fullname>-credential-rotation rotate-now -n <namespace>
```

### Credentials Secret

When you enable rotation, a `pre-install`/`pre-upgrade` hook copies `DATABASE_URL` and the `REDIS_URL_*` keys into the Secret `<fullname>-credentials` once. From then on this Secret is the source of truth: the services read their connections from it, the rotation job updates it, and later changes to `secrets.databaseUrl` or `secrets.redisUrls` are ignored. Helm never renders it, so an upgrade cannot restore a password the job has rotated away. `helm uninstall` keeps the Secret.

### Rotation Values

| Value | Default | Description |
|-------|---------|-------------|
| `credentialRotation.enabled` | `false` | Create the credentials Secret and the rotation CronJob |
| `credentialRotation.schedule` | `0 3 1 * *` | Cron schedule (03:00 on the 1st of each month) |
| `credentialRotation.timeZone` | `""` | IANA time zone of the schedule (empty: the controller's zone) |
| `credentialRotation.suspend` | `false` | Pause the schedule |
| `credentialRotation.rolloutTimeoutSeconds` | `900` | Time each Deployment has to finish its rollout |
| `credentialRotation.revokeDelaySeconds` | `120` | Wait after the rollouts before the old credentials are removed |
| `credentialRotation.database.enabled` | `true` | Rotate the PostgreSQL credentials |
| `credentialRotation.database.appUser` | `evtivity_app` | First alternating login role (the second is `<appUser>_clone`) |
| `credentialRotation.database.groupRole` | `evtivity_app_group` | Role that holds the application privileges |
| `credentialRotation.database.rotateOwner` | `true` | Also rotate the owner password |
| `credentialRotation.database.admin.user` | `postgres` | PostgreSQL admin user |
| `credentialRotation.database.admin.passwordSecret.name` | `""` | Secret with the admin password (required) |
| `credentialRotation.database.admin.passwordSecret.key` | `postgres-password` | Key of the admin password |
| `credentialRotation.redis.enabled` | `true` | Rotate the Redis ACL user passwords |
| `credentialRotation.redis.admin.user` | `default` | Redis admin user |
| `credentialRotation.redis.admin.passwordSecret.name` | `""` | Secret with the admin password (required) |
| `credentialRotation.redis.admin.passwordSecret.key` | `redis-password` | Key of the admin password |
| `credentialRotation.redis.aclFile.kind` | `Secret` | `Secret` or `ConfigMap` that holds the ACL file Redis loads at start |
| `credentialRotation.redis.aclFile.name` | `""` | Its name (required for the bundled Redis) |
| `credentialRotation.redis.aclFile.key` | `users.acl` | Its key |

The admin passwords are not rotated. `CREDENTIAL_ROTATION=true ./scripts/install.sh` turns rotation on for the bundled PostgreSQL and Redis and sets the admin Secrets and the Redis ACL file.

### External Databases

- **PostgreSQL:** the admin user needs superuser, or `CREATEROLE` with `ADMIN` on the group role (`evtivity_app_group`). On Amazon RDS, use the master user. Store its password in a Secret and set `credentialRotation.database.admin.*`.
- **Redis:** rotation needs a single primary, because ACL changes do not replicate. The job refuses replicas, Sentinel, and cluster setups. The admin user needs `ACL SETUSER`, `ACL GETUSER`, `ACL SAVE`, `CONFIG GET`, and `INFO`. The rotated passwords must survive a restart: either Redis loads a writable `aclfile` (the job runs `ACL SAVE`), or you set `credentialRotation.redis.aclFile` to the Secret or ConfigMap Redis loads at start.
- **Managed caches** that manage users through their own API (ElastiCache, Memorystore, Azure Cache): set `credentialRotation.redis.enabled: false`.
- **Another rotation system** (Vault, External Secrets, a cloud secret manager): leave `credentialRotation.enabled: false` and let that system update `secrets.existingSecret`.

### Turning Rotation Off

Copy the current credentials back into your values first: `secrets.databaseUrl` from `MIGRATE_DATABASE_URL` and each `secrets.redisUrls.<service>` from `REDIS_URL_<SERVICE>` of `<fullname>-credentials`. Then upgrade with `credentialRotation.enabled=false` and delete the Secret.

## Database Storage

The chart itself does not run PostgreSQL. The install script installs the Bitnami PostgreSQL chart with its default volume size (8 Gi), which a large network outgrows. Size the database disk for your station count: set `primary.persistence.size` on that PostgreSQL release, or size your own database. Every OCPP message is a row in `ocpp_message_logs`, heartbeats included, and every meter reading is a row in `meter_values`. On a test network of about 2,000 simulated stations that stayed connected, the database reached 90 GB: 57 GB in `ocpp_message_logs` and 32 GB in `meter_values`. The demo data (`seedDemo`) has 2,000 simulated stations. The chart does not set data retention: lower the retention of these tables in **Settings > Data Retention**. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention).

## ConfigMap

Non-sensitive environment variables are stored in a shared ConfigMap mounted by all deployments:

| Variable | Source | Description |
|----------|--------|-------------|
| `NODE_ENV` | `api.env.nodeEnv` | Node environment |
| `LOG_LEVEL` | `api.env.logLevel` | Log verbosity |
| `CORS_ORIGIN` | Auto-derived from routes | Allowed origins |
| `API_PORT` | `api.port` | API listen port |
| `RATE_LIMIT_MAX` | `api.env.rateLimitMax` | Rate limit ceiling |
| `RATE_LIMIT_WINDOW` | `api.env.rateLimitWindow` | Rate limit window |
| `FLEET_INVITATION_ADDRESS_DAILY_LIMIT` | `api.env.fleetInvitationAddressDailyLimit` | Fleet invitations per address and fleet per day |
| `FLEET_INVITATION_USER_HOURLY_LIMIT` | `api.env.fleetInvitationUserHourlyLimit` | Fleet invitations per user per hour |
| `FLEET_INVITATION_FLEET_DAILY_LIMIT` | `api.env.fleetInvitationFleetDailyLimit` | Fleet invitations per fleet per day |
| `OCPI_COUNTRY_CODE` | `ocpi.env.countryCode` | OCPI country code |
| `OCPI_PARTY_ID` | `ocpi.env.partyId` | OCPI party ID |
| `TRUST_PROXY` | `api.env.trustProxy` | Proxy IPs or CIDRs whose `X-Forwarded-For` the API and OCPI trust (empty by default) |
| `WEBAUTHN_RP_ID` | `api.env.webauthnRpId` | Passkey relying party ID, rendered only when set (empty by default) |

`CORS_ORIGIN` is automatically derived from gateway route hostnames. No manual configuration needed.

`api.env.trustProxy` applies to the API and the OCPI server. Set it to the addresses or CIDR ranges of your gateway or load balancer pods, for example `10.0.0.0/8`, so rate limits, the guest charging limits per IP address, and audit and access logs see the real client address. Empty trusts no proxy, and the guest charging limits per IP address are then off. A hop count or `true` is refused when the chart renders. An entry that trusts every address is refused too: a `/0` range, or an IPv6 range that holds every IPv4-mapped address, such as `::ffff:0.0.0.0/96`. Behind a gateway with an HTTPS listener, or a Gateway the chart does not create, the chart refuses to render while it is empty: without it sign-in cookies get no Secure flag.

## Runtime Config

The CSMS and Portal frontends need the API URL at runtime. Since each service has its own hostname in Kubernetes, the API URL cannot be baked into the Docker image.

Each frontend's nginx ConfigMap serves a `/runtime-config.js` endpoint that returns:

```javascript
window.__RUNTIME_CONFIG__ = {
  apiUrl: "http://api.evtivity.local",
  portalUrl: "http://portal.evtivity.local",
  csmsUrl: "http://csms.evtivity.local",
  ocppUrl: "ws://ocpp.evtivity.local"
};
```

Values are derived automatically from the gateway configuration. No separate values key is needed. The frontend `config.ts` module reads `window.__RUNTIME_CONFIG__` with fallbacks to `VITE_*` env vars for local development.

## Storage Image Origins

The CSMS and portal nginx ConfigMaps hold the Content Security Policy of both frontends. It allows images from Amazon S3 (`https://*.amazonaws.com`). With an S3-compatible storage provider (MinIO or Wasabi), set `storage.imgSrc` to the origins stored images load from. The chart adds them to the `img-src` of both frontends.

- Space-separated origins, each `scheme://host[:port]`, with an optional `*.` wildcard, for example `https://s3.example.com https://*.example.net`.
- The chart fails to render on any other value, such as a path, a quote, or a semicolon.
- With path-style requests off, images load from `<bucket>.<endpoint host>`, so list that origin.
- Empty by default. Amazon S3 needs nothing here.

```yaml
storage:
  imgSrc: "https://s3.example.com"
```

See [Storage](https://www.evtivity.com/docs/csms/settings#storage).

## Migration Job

Database migrations run as a Helm hook job with the migrate image:

- Hook annotations: `pre-install`, `pre-upgrade` (weight 0)
- Hook order: Redis ACL sync (weight -15), credentials init (weight -10), migration (weight 0), settings seed (weight 1). The ACL sync and credentials init run only when enabled.
- Deletion policy: `before-hook-creation`
- Init container waits for PostgreSQL
- `backoffLimit: 1`

The job runs on both `helm install` and `helm upgrade` before Helm creates or updates the Deployments, so pods never start against an empty or old schema. If a migration fails, the release fails and the old pods keep running. During an install the chart ConfigMap and Secret do not exist yet, so the job reads `DATABASE_URL` from a short-lived hook Secret rendered from `secrets.databaseUrl` and removed after the hooks succeed, from `secrets.existingSecret`, or, with credential rotation, from the owner connection in `<fullname>-credentials`. The settings job (`post-install`, `post-upgrade`, weight 1) runs after the migration and writes the deployment settings. See [Settings in Deployment Values](#settings-in-deployment-values).

Helm waits for the job up to the `--timeout` of the `helm` command (default 5 minutes). Some migrations build indexes concurrently, which can take a long time on a large database, so run `helm upgrade` on a large database with a longer timeout, for example `--timeout 60m`. If Helm times out, the release fails while the job keeps working. The next `helm upgrade` runs the job again, which waits for a migration still in progress and skips the work already done.

## Initial Admin User

A `post-install` hook (weight 1, runs after migrations) creates an admin role and user. The user is created with `mustResetPassword: true`.

Controlled by:

```yaml
initialAdmin:
  enabled: true
  email: "admin@evtivity.local"
  password: ""  # Set via --set or auto-generated by install script
```

The job uses `ON CONFLICT DO NOTHING` for idempotency. If the admin already exists, the job exits cleanly.

## Autoscaling

HPA is supported for the API, OCPP, and worker services. Disabled by default.

```yaml
api:
  autoscaling:
    enabled: true
    minReplicas: 1
    maxReplicas: 5
    targetCPUUtilization: 70

ocpp:
  autoscaling:
    enabled: true
    minReplicas: 1
    maxReplicas: 5
    targetCPUUtilization: 70
```

The OCPP HPA includes a 300-second scale-down stabilization window with a maximum of 1 pod removed per 120 seconds. This allows graceful WebSocket session draining.

OCPP horizontal scaling uses `RedisConnectionRegistry` with per-pod instance IDs (from Kubernetes downward API) to route station commands to the correct pod.

Worker HPA values and defaults:

```yaml
worker:
  autoscaling:
    enabled: false
    minReplicas: 1
    maxReplicas: 4
    targetCPUUtilization: 70
```

The CPU target is a percentage of `worker.resources.requests.cpu` (default `500m`, limit `1` CPU and `2Gi`). It is safe to run several worker replicas. Keep one replica when `worker.env.octtOcspResponderUrl` is set: the chart refuses more.

## Monitoring

Optional Prometheus, Grafana, Loki, and Alloy stack. Disabled by default (`monitoring.enabled: false`). The install script prompts at install time and defaults to off.

```yaml
monitoring:
  enabled: true
  prometheus:
    retention: 15d
    scrapeInterval: 60s
    storage:
      size: 10Gi
  grafana:
    adminPassword: "<password>"
    storage:
      size: 5Gi
  loki:
    enabled: true
    retention: 168h
  alloy:
    enabled: true
```

`grafana.adminPassword` is required, and the chart refuses `admin`. The install script generates a password and prints it.

Components:

- **Prometheus** - scrapes two targets: the API metrics port (9091, job `evtivity-api`) and the worker metrics port (`worker.env.metricsPort`, default 9092, job `evtivity-worker`). The worker port is set and its `ClusterIP` Service exists only while `monitoring.enabled` is true. The worker endpoint reports the jobs in each worker queue by state (waiting, delayed, active and failed). This queue depth shows in Grafana only, not on the CSMS Dashboard.
- **Grafana** - provisions Prometheus and Loki datasources with four pre-built dashboards (system metrics, business metrics, alerts, and logs when Loki is on). The system metrics dashboard shows connected stations per OCPP server. The business metrics dashboard shows the load-managed stations by [limit status](https://www.evtivity.com/docs/csms/load-management#station-limit-status). The system metrics dashboard also shows the worker jobs, cron jobs and queue depth, and the alert rules **Worker Jobs Unfinished**, **Cron Job Overdue** and **Worker Queue Backlog** watch them (see [Docker Compose monitoring](https://www.evtivity.com/docs/deployment/docker-compose#monitoring)). See [Per-process health](https://www.evtivity.com/docs/configuration/ocpp-settings#per-process-health).
- **Loki** - log aggregation (sub-toggled under monitoring)
- **Alloy** - ships container logs to Loki (sub-toggled under monitoring)

All monitoring services are deployed as `ClusterIP` only - not exposed via the Gateway and not reachable from outside the cluster. Access them with `kubectl port-forward`:

```bash
kubectl port-forward -n evtivity svc/evtivity-grafana 3000:3000     # http://localhost:3000 (admin / <password>)
kubectl port-forward -n evtivity svc/evtivity-prometheus 9090:9090
kubectl port-forward -n evtivity svc/evtivity-loki 3100:3100
```

This is deliberate: Prometheus and Loki have no built-in auth. Expose them through the Gateway only after adding access controls.

## Image Resolution

Images are resolved from three levels:

```yaml
image:
  registry: ghcr.io/evtivity/evtivity-csms   # Base registry for all services
  tag: ""                       # Defaults to Chart.appVersion
  pullPolicy: IfNotPresent

api:
  image:
    repository: ""              # Per-service override
    tag: ""                     # Per-service tag override
```

Full image reference: `{registry}/{component}:{tag}`. Example: `ghcr.io/evtivity/evtivity-csms/api:0.1.18`.

## Values Reference

Key sections in `values.yaml`:

| Section | Description |
|---------|-------------|
| `image.*` | Global registry, tag, pull policy, pull secrets |
| `api.*` | API service config, resources, autoscaling, rate limits |
| `ocpp.*` | OCPP service config, TLS settings, connection limits |
| `ocpi.*` | OCPI service config, country/party settings |
| `csms.*` | CSMS frontend resources |
| `portal.*` | Portal frontend resources |
| `css.*` | Simulator config, TLS client certs, file transfer hosts (`css.env.fileTransferAllowedHosts`) and SFTP host key (`css.env.sftpHostKeySha256`) |
| `worker.*` | Background job processor resources, autoscaling |
| `credentialRotation.*` | Scheduled PostgreSQL and Redis password rotation |
| `gatewayAPI.*` | Gateway creation, routes, listeners |
| `istio.*` | PeerAuthentication mode, enable toggle |
| `secrets.*` | Secret management mode and values |
| `dependencies.*` | PostgreSQL and Redis host/port for init containers |
| `initialAdmin.*` | Admin user creation settings |
| `monitoring.*` | Prometheus, Grafana, Loki, Alloy config |
| `storage.*` | Image origins of an S3-compatible storage provider (`storage.imgSrc`) |
| `appSettings.*` | Deployment settings written into the database, see [Settings in Deployment Values](#settings-in-deployment-values) |

### Settings in Deployment Values

The settings job runs at every install and upgrade. It writes only deployment settings from `appSettings` into the database:

| Group | Values | Settings |
|-------|--------|----------|
| Secrets | `appSettings.sensitive.*`, or `appSettings.sensitive.existingSecret` | Every setting ending in `Enc`, stored encrypted |
| Object storage | `appSettings.s3.*` | `s3.*`, see [Storage settings](#storage-settings) |
| Mobile app | `appSettings.mobile.*` | `mobile.*`, see [Payment settings](#payment-settings) |
| Network limits | `appSettings.notifications.webhookAllowedPrivateHosts`, `appSettings.guest.startsPerIpPerHour`, `appSettings.guest.declinesPerIpPerHour` | The same keys |
| Update check | `appSettings.system.updateCheckEnabled` | `system.updateCheckEnabled` |

An empty value is skipped, so the stored value stays. A rerun with the same values changes nothing.

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `appSettings.notifications.webhookAllowedPrivateHosts` | List of at most 20 private host names or IP addresses | `[]` | Private hosts that notification webhooks may reach |
| `appSettings.guest.startsPerIpPerHour` | Whole number, 0 to 10000 (0 means no limit) | empty (30 on a fresh install) | Settings > Integrations & Features > Guest Charging > Guest Starts per IP per Hour. Needs `api.env.trustProxy` behind a gateway or load balancer. |
| `appSettings.guest.declinesPerIpPerHour` | Whole number, 0 to 10000 (0 means no limit) | empty (5 on a fresh install) | Settings > Integrations & Features > Guest Charging > Declined Cards per IP per Hour. Needs `api.env.trustProxy` behind a gateway or load balancer. |
| `appSettings.system.updateCheckEnabled` | `true` or `false` | empty (on on a fresh install) | Settings > System > Update Check. See [Update check](https://www.evtivity.com/docs/csms/settings#update-check). |

Every other setting is set in the CSMS Settings, and the database is its only home. This covers the company details, the security policy (MFA, passwords, sessions), OCPP timing and data plans, payments, AI, SIM providers, notifications, sustainability, smart charging, and every feature switch. Each one has a default on a fresh install, and a change in the dashboard is kept at every upgrade. The publishable and identifier values (the Stripe publishable key, the reCAPTCHA site key, the Twilio account SID and number, the Hubject URLs and client ID, the Google tags) are dashboard settings too.

A values file that still sets a dashboard setting does not fail. The chart ignores the value:

- The install notes list each ignored setting with where to set it in the CSMS.
- The settings job log names it (`Ignored N settings set in deployment values: ...`), never its value.
- Settings > **System Information** lists it under **Deployment Values**. See [System Information](https://www.evtivity.com/docs/csms/settings#system-information).

From v0.2.0, the chart refuses a values file that sets a dashboard setting.

### Passkey relying party ID

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `api.env.webauthnRpId` | A domain name | empty | `WEBAUTHN_RP_ID`. Empty uses the CSMS host for operators and the portal host for drivers. |

`api.env.webauthnRpId` must be the CSMS route host or a parent domain of it. An IP address, a single label other than `localhost`, or any value while the CSMS host is an IP address fails the render, since browsers refuse passkeys there. The portal shares the ID only when it is also a parent of the portal host. Otherwise the portal uses its own host, and the install notes say so. Changing the value later makes every registered passkey unusable. Never use a parent domain whose subdomains serve user content or are run by third parties. See [Passkeys and Security Keys](https://www.evtivity.com/docs/configuration/authentication#passkeys-and-security-keys).

```yaml
api:
  env:
    webauthnRpId: "example.com"  # csms.example.com, portal.example.com
```

Set the multi-factor authentication policy in Settings > Security > MFA. See [Multi-Factor Authentication](https://www.evtivity.com/docs/configuration/authentication#multi-factor-authentication).

### Storage settings

These keys configure the storage provider. They are also set in Settings > Integrations & Features > Storage. Leave a key empty to keep the value set in the dashboard. The chart fails to render with an invalid endpoint or a cloud metadata address. See [Storage](https://www.evtivity.com/docs/csms/settings#storage).

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `appSettings.s3.provider` | `s3`, `s3-compatible` or `r2` | empty (`s3` on a fresh install) | **Provider** |
| `appSettings.s3.endpoint` | An http or https origin without a path or credentials. For `r2`: the S3 API URL of the account, `https://<account id>.r2.cloudflarestorage.com` | empty | **Endpoint URL** |
| `appSettings.s3.forcePathStyle` | `true` or `false` | empty (off on a fresh install) | Path-style requests |
| `appSettings.s3.allowedPrivateHosts` | List of at most 20 host names or IP addresses | empty | **Endpoint Hosts on Private Networks** |

Enter the bucket and the access keys in the dashboard.

### Load management settings

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `loadManagement.allowSimulatedEnergyAssets` | `true` or `false` | `false` | Sets `ENERGY_ASSETS_ALLOW_SIMULATED` on the API and worker. Allows simulated battery and solar readings, which credit supply that no real equipment gives. Keep it `false` in production. The chart fails to render with any other value. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management#battery-and-solar). |

### Payment settings

Select the payment provider and set the payment amounts, the test provider, and the plain Adyen values in Settings > Payment. See [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers).

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `payments.allowSimulatedProvider` | `true` or `false` | `false` | Sets `PAYMENTS_ALLOW_SIMULATED` on the API, OCPP server, and worker. Allows the test payment provider, which moves no money. Required when demo data is seeded (`seedDemo`). Keep it `false` in production. |
| `appSettings.mobile.app.urlSchemes` | List of lowercase app URL schemes, not `http`, `https`, or `adyencheckout` | `[evtivity]` | `mobile.app.urlSchemes`. The `scheme` of each mobile app brand. The API accepts an Adyen 3D Secure return to the iOS app only for these. |
| `appSettings.mobile.app.androidPackageNames` | List of Android application ids | `[com.evtivity.driver]` | `mobile.app.androidPackageNames`. The `androidPackage` of each mobile app brand, for the Adyen 3D Secure return on Android. |
| `appSettings.mobile.app.iosAppIds` | List of iOS app ids: the 10 character Apple team id, a dot and the bundle id | `[]` | `mobile.app.iosAppIds`. The iOS builds that portal links (`/qr/`, `/charge/`) open. The API serves them in `/.well-known/apple-app-site-association` on the portal host. See [Mobile App White-labeling](https://www.evtivity.com/docs/mobile-app/white-labeling#portal-links-open-the-app). |
| `appSettings.mobile.app.androidAppLinks` | List of `packageName` and `sha256CertFingerprints` (at least one, 32 uppercase hex bytes separated by colons), one entry per package | `[]` | `mobile.app.androidAppLinks`. The Android builds that portal links open, served in `/.well-known/assetlinks.json` on the portal host. |

The mobile app lists have defaults, so every upgrade writes them. Set them to your brands.

Pass payment secrets with `--set` under `appSettings.sensitive`. Never commit them to `values.yaml`. They are stored encrypted.

| Key | Setting |
|-----|---------|
| `appSettings.sensitive.stripeSecretKey` | Settings > Payment > Stripe > Secret Key |
| `appSettings.sensitive.stripeWebhookSecret` | Settings > Payment > Stripe > Webhook Signing Secret, the secret of the platform webhook endpoint. There is no environment variable for it. |
| `appSettings.sensitive.stripeConnectWebhookSecret` | Settings > Payment > Stripe > Connect Webhook Signing Secret, the secret of the Connect webhook endpoint (`stripe.connectWebhookSecretEnc`) |
| `appSettings.sensitive.adyenApiKey` | `adyen.apiKeyEnc` |
| `appSettings.sensitive.adyenHmacKey` | `adyen.hmacKeyEnc`, the hex HMAC key of the Adyen webhook |
| `appSettings.sensitive.adyenHmacKeyPrevious` | `adyen.hmacKeyPreviousEnc`, accepted during a key rotation |
| `appSettings.sensitive.adyenWebhookPassword` | `adyen.webhookPasswordEnc`, the Basic auth password of the Adyen webhook |

## Uninstall

The uninstall script removes all Helm releases and orphaned resources:

```bash
cd evtivity-csms-helm
./scripts/uninstall.sh
```

The script asks you to confirm, then asks whether to delete the PVCs. The uninstall also deletes the PostgreSQL password and the settings key. To use kept PVCs in a new install, save both first and pass them as `POSTGRES_PASSWORD` and `SETTINGS_ENCRYPTION_KEY`. It keeps the namespace and the gateway implementation. To delete the namespace:

```bash
kubectl delete namespace evtivity
```
