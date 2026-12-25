Generated from https://www.evtivity.com/docs/deployment/helm-chart. Do not edit.

# Helm Chart

Install the EVtivity CSMS on Kubernetes with the Helm chart and its install script.

The `evtivity-csms` Helm chart deploys the full EVtivity CSMS platform on Kubernetes. The chart lives in a separate repository (`evtivity-csms-helm`) and packages all microservices, gateway routing, secrets, migrations, and optional monitoring.

Chart name: `evtivity-csms`
Type: application
Source: [github.com/EVtivity/evtivity-csms-helm](https://github.com/EVtivity/evtivity-csms-helm)

PostgreSQL and Redis are not bundled as subcharts. They are installed separately by the install script or by you.

## Before You Start

- Kubernetes cluster (1.27+). The Envoy Gateway that the install script installs needs Kubernetes 1.34 or later. On an older cluster the script stops and names a version that fits.
- Helm 3.14 or later
- A Gateway API implementation: [Istio](https://istio.io/) (recommended) or [Envoy Gateway](https://gateway.envoyproxy.io/)
- `kubectl` configured for your cluster
- OpenSSL for the install script, curl to check HTTPS, and Git when you install from the repository

## Install Script

The interactive install script handles dependency installation, secret generation, TLS certificate creation, and chart deployment.

With Git, clone the chart repository and run the script:

```bash
git clone https://github.com/EVtivity/evtivity-csms-helm.git
cd evtivity-csms-helm
./scripts/install.sh
```

Without Git, download the chart package. It is public and needs no login. Use the version you want:

```bash
helm pull oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.57 --untar
bash evtivity-csms/scripts/install.sh
```

In the examples below, replace `./scripts/install.sh` with this second command when you use the package.

The script asks these questions. Press Enter to accept a default:

1. **Gateway implementation** - Istio (default) or Envoy Gateway (lightweight ingress-only routing). The script uses an implementation that is already in the cluster and installs it otherwise.
2. **Protection of the traffic between the services** - no (default) or yes. Istio encrypts and restricts it, Envoy Gateway restricts it. See [Protect the Traffic Between the Services](https://www.evtivity.com/docs/deployment/helm-traffic-protection).
3. **Domain of the web addresses** - `evtivity.local` (default), a test installation over HTTP, or your own domain with a certificate. See [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain).
4. **Bundled PostgreSQL** - yes (default, installs Bitnami PostgreSQL via Helm) or no (the script asks for the host, port, database, user and password)
5. **Bundled Redis** - yes (default) or no. Yes installs Bitnami Redis via Helm with one ACL user per service. After a no, the script asks for the host, port, and the password of each service user.
6. **Redis over TLS** - no (default) or yes, for the bundled Redis only (see [Redis TLS](https://www.evtivity.com/docs/deployment/helm-secrets#redis-tls))
7. **Monitoring** - no (default) or yes (Prometheus and Grafana). After a yes, the script also asks about log aggregation with Loki and Alloy.

The script auto-generates random values for `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `ADMIN_PASSWORD`, and database passwords. Override any value with environment variables:

```bash
JWT_SECRET="$(openssl rand -hex 32)" SETTINGS_ENCRYPTION_KEY="$(openssl rand -hex 32)" \
  POSTGRES_PASSWORD=mypass ./scripts/install.sh
```

`JWT_SECRET` and `SETTINGS_ENCRYPTION_KEY` need at least 32 characters. Use only letters and digits in the passwords, because they become part of a connection URL.

With `POSTGRES_HOST` or `REDIS_HOST` set, the script uses that external server and skips the question about the bundled one. For an external Redis, create its users first (see [Redis Access Control](https://www.evtivity.com/docs/deployment/helm-secrets#redis-access-control)):

```bash
POSTGRES_HOST=db.example.com REDIS_HOST=redis.example.com ./scripts/install.sh
```

The script asks for the passwords without showing them.

Supported env var overrides: `POSTGRES_PASSWORD`, `REDIS_PASSWORD` (the Redis admin user), `REDIS_API_PASSWORD`, `REDIS_OCPP_PASSWORD`, `REDIS_OCPI_PASSWORD`, `REDIS_WORKER_PASSWORD`, `REDIS_CSS_PASSWORD`, `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, `ADMIN_PASSWORD`, `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_DB`, `POSTGRES_USER`, `REDIS_HOST`, `REDIS_PORT`, `GRAFANA_ADMIN_PASSWORD`, `ENCRYPT_TRAFFIC`, `NETWORK_POLICY`, `KEEP_SETTINGS`, and the [variables of the domain](https://www.evtivity.com/docs/deployment/helm-own-domain#variables-of-the-script).

After installation, the script prints the default admin credentials. The admin user is created with `mustResetPassword: true`, forcing a password change on first login.

The script installs the chart with `--wait --timeout 15m` (set `CSMS_WAIT_TIMEOUT` to change it) and returns once every Deployment is ready. Helm also waits for the address of the OCPP TLS LoadBalancer, so on a cluster without a LoadBalancer provider (kind, or minikube without `minikube tunnel`) set `CSMS_WAIT=false`.

If the script stops with an error, correct the cause and run it again. A second run keeps the keys and the PostgreSQL password of the first one, and it does not change the password of an existing admin user.

On a working installation the script asks "Upgrade and keep all settings?" first. Yes (default) upgrades the installation and keeps every setting. See [Upgrade](https://www.evtivity.com/docs/deployment/helm-upgrade#upgrade).

> **Warning:**
>
> No goes through every question again and resets values that you set outside the script. It keeps the passwords, the keys, the domain and the certificates. Take a database backup before either answer.

When the script stops with `no cached repo found`, run `helm repo update` once and start it again. Helm shows this error when it knows another chart repository but has not downloaded its index.

## Services

The chart can deploy these services, each with its own `enabled` value. OCPI and the simulator (CSS) are off by default, and the install script turns them on:

| Service | Port | Image | Health Probe | Description |
|---------|------|-------|-------------|-------------|
| API | 7102 | api | HTTP /v1/health | Fastify REST API |
| OCPP | 7103, 8443 | ocpp | HTTP / on 8081 | OCPP WebSocket server |
| OCPI | 7104 | ocpi | TCP 7104 | OCPI roaming server |
| CSMS | 7100 | csms | HTTP /health (nginx) | Operator dashboard |
| Portal | 7101 | portal | HTTP /health (nginx) | Driver portal |
| Worker | - | worker | - | Background job processor |
| CSS | - | css | HTTP / on 8082 | Charging station simulator |

Two OCPI simulator services are also available for testing. They are off in the chart, and the install script turns them on. For production, set `css.enabled`, `ocpiSim.enabled` and `ocpiCpoSim.enabled` to `false`:

| Service | Port | Role | Description |
|---------|------|------|-------------|
| OCPI Sim | 7105 | eMSP | Simulates an external eMSP partner |
| OCPI CPO Sim | 7106 | CPO | Simulates an external CPO with auto-session generation |

Both simulators use the same Docker image (`ocpi-simulator`) with different env vars. They are internal-only with no external HTTPRoute.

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

## In This Section

- [Helm Networking and TLS](https://www.evtivity.com/docs/deployment/helm-networking): Set up the gateway, DNS, the client address and OCPP TLS.
- [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain): Serve the web addresses under your domain with a certificate.
- [Protect the Traffic Between the Services](https://www.evtivity.com/docs/deployment/helm-traffic-protection): Encrypt or restrict the traffic between the pods.
- [Helm Secrets](https://www.evtivity.com/docs/deployment/helm-secrets): Store the secrets of the chart and rotate the database and Redis credentials.
- [Helm Operations](https://www.evtivity.com/docs/deployment/helm-operations): Size the database storage, run migrations, scale the services and monitor them.
- [Helm Values](https://www.evtivity.com/docs/deployment/helm-values): The values of the chart and the environment variables they set.
- [Upgrade and Roll Back with Helm](https://www.evtivity.com/docs/deployment/helm-upgrade): Move an installation to another chart version, or return to an earlier revision.

## Next Steps

- [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain) to serve the pages under your domain
- [Helm Networking and TLS](https://www.evtivity.com/docs/deployment/helm-networking) to connect stations over TLS
- [Helm Operations](https://www.evtivity.com/docs/deployment/helm-operations) to size the database disk before stations connect
