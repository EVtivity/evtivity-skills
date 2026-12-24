# Helm chart

Part of the evtivity-deployment skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/helm-chart.md`.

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
