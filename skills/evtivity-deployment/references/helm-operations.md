Generated from https://www.evtivity.com/docs/deployment/helm-operations. Do not edit.

# Helm Operations

Size the database storage, run migrations, scale the services and monitor them.

This page explains how the chart runs migrations, how the services scale and what the monitoring shows, so you can size and run an installation.

## Database Storage

The chart itself does not run PostgreSQL. The install script installs the Bitnami PostgreSQL chart with its default volume size (8 Gi) and a memory limit of 768 MB, which a large network outgrows. Raise `primary.resources` on that PostgreSQL release for more memory. Size the database disk for your station count: set `primary.persistence.size` on that PostgreSQL release, or size your own database. Every OCPP message is a row in `ocpp_message_logs`, heartbeats included, and every meter reading is a row in `meter_values`. On a test network of about 2,000 simulated stations that stayed connected, the database reached 90 GB: 57 GB in `ocpp_message_logs` and 32 GB in `meter_values`. The demo data (`seedDemo`) has 2,000 simulated stations. The chart does not set data retention: lower the retention of these tables in **Settings > Data Retention**. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention).

### Memory of the Bundled PostgreSQL

The install script sets the memory of the bundled PostgreSQL once, when it installs it. An upgrade of the CSMS does not change it. With too little memory, Kubernetes stops PostgreSQL under load. This command shows the limit:

```bash
kubectl get statefulset evtivity-postgresql -n evtivity -o jsonpath='{.spec.template.spec.containers[0].resources.limits.memory}'
```

To raise a limit below 768 MB, for example 192 MB, run this once. PostgreSQL restarts, and the services show errors for about a minute:

```bash
helm upgrade evtivity-postgresql postgresql --repo https://charts.bitnami.com/bitnami --version 18.12.4 \
  -n evtivity --reset-then-reuse-values --wait \
  --set primary.resources.requests.cpu=100m --set primary.resources.requests.memory=256Mi \
  --set primary.resources.limits.cpu=750m --set primary.resources.limits.memory=768Mi
```

## Migration Job

Database migrations run as a Helm hook job with the migrate image:

- Hook annotations: `pre-install`, `pre-upgrade` (weight 0)
- Hook order: Redis ACL sync (weight -15), credentials init (weight -10), migration (weight 0), settings seed (weight 1). The ACL sync and credentials init run only when enabled.
- Deletion policy: `before-hook-creation`
- Init container waits for PostgreSQL
- `backoffLimit: 1`

The job runs on both `helm install` and `helm upgrade` before Helm creates or updates the Deployments, so pods never start against an empty or old schema. If a migration fails, the release fails and the old pods keep running. During an install the chart ConfigMap and Secret do not exist yet. The job therefore reads `DATABASE_URL` from one of these sources:

- a short-lived hook Secret, rendered from `secrets.databaseUrl` and removed after the hooks succeed
- `secrets.existingSecret`
- with credential rotation, the owner connection in `<fullname>-credentials`

The settings job (`post-install`, `post-upgrade`, weight 1) runs after the migration and writes the deployment settings. See [Settings in Deployment Values](https://www.evtivity.com/docs/deployment/helm-values#settings-in-deployment-values).

Helm waits for the job up to the `--timeout` of the `helm` command (default 5 minutes). Some migrations build indexes concurrently, which can take a long time on a large database, so run `helm upgrade` on a large database with a longer timeout, for example `--timeout 60m`. If Helm times out, the release fails while the job keeps working. The next `helm upgrade` runs the job again, which waits for a migration still in progress and skips the work already done.

## Autoscaling

HPA is supported for the API, OCPP, and worker services. Disabled by default. Each pod opens up to 10 database connections (`dependencies.postgresPoolMax`). Before you raise the replica counts, check that the sum stays below `max_connections` of PostgreSQL, 100 by default.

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
- **Grafana** - provisions Prometheus and Loki datasources with pre-built dashboards (system metrics, business metrics, alerts, and logs when Loki is on). The system metrics dashboard shows connected stations per OCPP server. The business metrics dashboard shows the load-managed stations by [limit status](https://www.evtivity.com/docs/csms/load-management-station-status). The system metrics dashboard also shows the worker jobs, cron jobs and queue depth. The alert rules **Worker Jobs Unfinished**, **Cron Job Overdue** and **Worker Queue Backlog** watch them (see [Docker Compose monitoring](https://www.evtivity.com/docs/deployment/docker-compose-profiles#monitoring)). See [Per-process health](https://www.evtivity.com/docs/configuration/ocpp-server#per-process-health).
- **Loki** - log aggregation (sub-toggled under monitoring)
- **Alloy** - ships container logs to Loki (sub-toggled under monitoring)

All monitoring services are deployed as `ClusterIP` only - not exposed via the Gateway and not reachable from outside the cluster. Access them with `kubectl port-forward`:

```bash
kubectl port-forward -n evtivity svc/evtivity-grafana 3000:3000     # http://localhost:3000 (admin / <password>)
kubectl port-forward -n evtivity svc/evtivity-prometheus 9090:9090
kubectl port-forward -n evtivity svc/evtivity-loki 3100:3100
```

This is deliberate: Prometheus and Loki have no built-in auth. Expose them through the Gateway only after adding access controls.

## Next Steps

- [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) to limit how much the database grows
- [Upgrade and Roll Back with Helm](https://www.evtivity.com/docs/deployment/helm-upgrade) to move to another chart version
