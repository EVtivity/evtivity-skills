# Helm chart

Part of the evtivity-deployment skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/helm-chart.md`.

Prerequisites: Kubernetes 1.27+ (1.34+ when the script installs Envoy Gateway), Helm 3.14+, kubectl, OpenSSL and curl. The script installs the Gateway API and the gateway when they are missing.

1. `git clone https://github.com/EVtivity/evtivity-csms-helm.git && cd evtivity-csms-helm`.
2. Run the chart's install script (`./scripts/install.sh`). It asks for the gateway (Istio or Envoy Gateway), the protection of the traffic between the services, the domain, bundled PostgreSQL and Redis, Redis over TLS and monitoring, and generates `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`, the admin password, database passwords and OCPP TLS certificates. Override any of them with environment variables. `REDIS_TLS=true` serves the bundled Redis over TLS. On a working installation it asks "Upgrade and keep all settings?": yes keeps everything, no resets values set outside the script.
3. Without the script (`references/helm-secrets.md`), pass secrets with `--set secrets.*` (`databaseUrl`, `redisUrls.api`, `.ocpp`, `.ocpi`, `.worker`, `.css`, `jwtSecret`, `settingsEncryptionKey`), or point `secrets.existingSecret` at a Secret you manage. Never commit secrets to `values.yaml`.
4. External Redis 7+: create the five ACL users from the chart's `redis/acl-rules.conf` before you install or upgrade.
5. Domain (`references/helm-own-domain.md`): `DOMAIN=charging.example.com TLS_SECRET=<secret> ./scripts/install.sh`, or `TLS_ISSUER=<issuer>` with cert-manager. The certificate must name the hosts `csms`, `portal`, `api`, `ocpp` and `ocpi` of the domain. Enter the DNS records the script prints. The default `evtivity.local` is a test installation over HTTP. A move of a running installation adds `KEEP_SETTINGS=true`; the page lists the addresses to change by hand, and there is no way back to HTTP. Ask the user first.
6. Station entry points (`references/helm-networking.md`, "OCPP TLS"): profiles 0 and 1 on `ws://<ocpp route host>/<stationId>` through the gateway `HTTP` listener (on by default). Profile 2 on `wss://<ocpp route host>/<stationId>` works once the installation serves your own domain with a certificate (step 5). Many stations refuse a wildcard certificate: give the OCPP host its own with `OCPP_CERT_SECRET`. Profile 3 mutual TLS on `wss://<tls-lb-ip>:8443/<stationId>`, the `<release>-ocpp-tls` LoadBalancer (`ocpp.tls.enabled`, on by default; Secret `ocpp.tls.certSecret` with `tls.crt`, `tls.key`, `ca.crt`). Set `api.env.stationTlsUrl` so the API can move connected OCPP 2.x stations to TLS. For OCPP 2.0.1 the operator also picks the station's network interface (Wired 0 by default).
7. Protect the traffic between the services (`references/helm-traffic-protection.md`): `ENCRYPT_TRAFFIC=true` with Istio, `NETWORK_POLICY=true` with Envoy Gateway. On a running installation it takes several steps and restarts the bundled databases with Istio: ask the user for a quiet time.
8. Sign in with the admin credentials the script prints. The admin must change the password at first sign-in.
9. Confirm: `kubectl get pods -n evtivity`, `helm status evtivity -n evtivity` shows `deployed`, and the dashboard loads.

`appSettings` (`references/helm-values.md`) seeds selected dashboard settings. Leave a key empty to keep the dashboard value. Payment credentials go under `appSettings.sensitive` with `--set`. The chart refuses `appSettings.payments.provider: adyen`: select Adyen in the dashboard after the upgrade (evtivity-billing). Monitoring (`monitoring.enabled`, `references/helm-operations.md`) is off by default. Grafana starts with `admin/admin`: change it before you expose it.

The chart's uninstall script removes the releases and offers to delete PVCs and the namespace. Deleting PVCs deletes the bundled database. Ask the user first, and before any `helm uninstall`.
