Generated from https://www.evtivity.com/docs/deployment/helm-traffic-protection. Do not edit.

# Protect the Traffic Between the Services

Encrypt or restrict the traffic between the pods of a Helm installation.

At the end each service accepts connections only from the services that need it. With Istio the traffic is also encrypted.

Without this protection, the traffic between the services inside the cluster is neither encrypted nor restricted. From outside the cluster, the services are reachable only through the gateway and the OCPP TLS load balancer.

## Before You Start

- Know which gateway your installation uses: Istio or Envoy Gateway. The gateway decides the option.
- For Istio: a cluster that supports its ambient mode. See the [platform requirements of Istio](https://istio.io/latest/docs/ambient/install/platform-prerequisites/).
- For Envoy Gateway: a cluster network that enforces network policies, such as Calico or Cilium. Many clusters accept network policies and ignore them.

| Gateway | Option of the chart | Variable of the script | Encrypts | Refuses other callers |
|---|---|---|---|---|
| Istio | `istio.mesh: ambient` | `ENCRYPT_TRAFFIC=true` | Yes | Yes |
| Envoy Gateway | `networkPolicy.enabled: true` | `NETWORK_POLICY=true` | No | Yes, when the cluster network enforces it |

Example: with the protection on, only the gateway, the driver portal and the worker reach the API on port 7102. A pod of another application in the same cluster is refused.

The protection covers the pods of the installation and the bundled PostgreSQL and Redis. For an external PostgreSQL or Redis, use TLS.

## Turn It On for a New Installation

Run the install script and answer yes to its question:

- With Istio: "Encrypt the traffic between the services?" On a cluster without Istio, the script installs all parts that Istio needs. It stops when an installed Istio has no ambient parts.
- With Envoy Gateway: "Restrict the traffic between the services with network policies?" The script then tries a forbidden connection and warns you when it gets through.

## Turn It On for a Running Installation

### Istio

A pod outside the encryption cannot reach a pod that accepts encrypted connections only. You therefore change a running installation in two steps. Choose a quiet time: the bundled databases restart once. For about a minute the pages and the API show errors, and stations cannot check an RFID card. Running sessions keep charging, and stations reconnect once.

1. Put the bundled databases into the encryption. Skip this for external databases.

   ```bash
   helm upgrade evtivity-postgresql postgresql --repo https://charts.bitnami.com/bitnami --version 18.12.4 \
     -n evtivity --reset-then-reuse-values --wait --set primary.networkPolicy.enabled=false \
     --set 'primary.podLabels.istio\.io/dataplane-mode=ambient'
   helm upgrade evtivity-redis redis --repo https://charts.bitnami.com/bitnami --version 25.5.3 \
     -n evtivity --reset-then-reuse-values --wait --set networkPolicy.enabled=false \
     --set 'master.podLabels.istio\.io/dataplane-mode=ambient'
   ```

2. Let every pod encrypt, and refuse nothing yet. Wait until no old pod runs.

   ```bash
   helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.57 \
     -n evtivity --reset-then-reuse-values \
     --set istio.mesh=ambient --set istio.peerAuthentication.mode=PERMISSIVE
   kubectl rollout status deployment -n evtivity -l app.kubernetes.io/part-of=evtivity-csms
   ```

3. Refuse unencrypted connections and other callers.

   ```bash
   helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.57 \
     -n evtivity --reset-then-reuse-values --set istio.peerAuthentication.mode=STRICT
   ```

> **Warning:**
>
> With [credential rotation](https://www.evtivity.com/docs/deployment/helm-secrets#credential-rotation) on, the command for Redis puts the old passwords back and the running pods are refused. Use the install script instead: `KEEP_SETTINGS=false ENCRYPT_TRAFFIC=true ./scripts/install.sh`. That run resets values you set outside the script.

Each component then runs under a service account of its own, `<release>-<component>`. Move image pull secrets or cloud permissions of the account `default` to these accounts first.

### Envoy Gateway

No pod of the CSMS restarts.

```bash
helm upgrade evtivity-postgresql postgresql --repo https://charts.bitnami.com/bitnami --version 18.12.4 \
  -n evtivity --reset-then-reuse-values --set primary.networkPolicy.enabled=false
helm upgrade evtivity-redis redis --repo https://charts.bitnami.com/bitnami --version 25.5.3 \
  -n evtivity --reset-then-reuse-values --set networkPolicy.enabled=false
helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.57 \
  -n evtivity --reset-then-reuse-values --set networkPolicy.enabled=true
```

The first two commands turn off the network policies of the bundled databases, which admit every caller. The warning about credential rotation above applies to the Redis command here too.

For another gateway than Envoy Gateway, name where it connects from in `networkPolicy.gatewayFrom`.

## What You'll See

The dashboard, the portal and the stations work as before. Health checks and `kubectl port-forward` keep working.

To admit another caller, such as your own Prometheus or a backup job, add an `AuthorizationPolicy` or a `NetworkPolicy` of your own for that service. The rules add up.

## Turn It Off

- **Istio**: upgrade with `istio.peerAuthentication.mode=PERMISSIVE` first and wait for the rollout. Then upgrade with `istio.mesh=none` and `istio.peerAuthentication.mode=STRICT`. The chart refuses the upgrade when you skip the first step. Keep Istio running, because the bundled databases stay in its encryption.
- **Envoy Gateway**: upgrade with `networkPolicy.enabled=false`.

The install script turns a protection off only after you type `turn off`. Later upgrades keep the option.

## Next Steps

- [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain)
- [Helm Secrets](https://www.evtivity.com/docs/deployment/helm-secrets#redis-tls) for TLS to Redis without Istio
