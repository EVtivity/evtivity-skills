Generated from https://www.evtivity.com/docs/deployment/minikube. Do not edit.

# Minikube

Run EVtivity CSMS on a local Kubernetes cluster using minikube for development and testing.

## Purpose

Run the full EVtivity CSMS stack on a local Kubernetes cluster. Useful for testing Helm chart changes, validating gateway routing, and verifying Kubernetes-specific behavior before deploying to a production cluster.

## Prerequisites

- [minikube](https://minikube.sigs.k8s.io/docs/start/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [Helm 3](https://helm.sh/docs/intro/install/), version 3.14 or later
- [istioctl](https://istio.io/latest/docs/setup/getting-started/#download) (only if you install Istio yourself)
- OpenSSL, and Git when you install from the repository

## Start minikube

Start a cluster with enough resources for all services:

```bash
minikube start --cpus=4 --memory=8192
```

## Install Gateway API CRDs

The install script below installs the Gateway API CRDs when they are missing. To install them yourself, for example to use another version, run this command before you install a gateway implementation:

```bash
kubectl apply -f https://github.com/kubernetes-sigs/gateway-api/releases/download/v1.2.1/standard-install.yaml
```

## Install a Gateway Implementation

The install script also installs the gateway implementation you choose. To install it yourself, choose one. Istio is recommended for a production-like environment. The script uses an implementation that is already in the cluster.

### Istio (Recommended)

```bash
istioctl install --set profile=minimal -y
```

### Envoy Gateway

```bash
helm install eg oci://docker.io/envoyproxy/gateway-helm \
  --version v1.3.2 \
  --namespace envoy-gateway-system \
  --create-namespace
```

## Install EVtivity CSMS

Clone the Helm chart repository and run the install script:

```bash
git clone https://github.com/EVtivity/evtivity-csms-helm.git
cd evtivity-csms-helm
./scripts/install.sh
```

Without Git, use the public chart package instead:

```bash
helm pull oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.56 --untar
bash evtivity-csms/scripts/install.sh
```

The script asks these questions. Press Enter to accept a default:

1. **Gateway implementation** - 1 for Istio (default) or 2 for Envoy Gateway
2. **Bundled PostgreSQL** - accept the default (yes)
3. **Bundled Redis** - accept the default (yes)
4. **Redis over TLS** - accept the default (no)
5. **Monitoring** - accept the default (no)

The script auto-generates secrets, TLS certificates, and database passwords. It installs the gateway implementation, PostgreSQL, Redis, and the CSMS chart in order.

The last step waits until the LoadBalancer Services have an address, and `minikube tunnel` gives them one. When the script asks for the tunnel, open it in a separate terminal (see [Access Services](#access-services)). Without the tunnel, the script stops after 15 minutes with `context deadline exceeded`. Start the tunnel, then run the script again.

After completion, the script prints the admin email and password.

Use the script for the first installation only. For a new version, see [Upgrade to the latest version](#upgrade-to-the-latest-version). A run on an existing installation resets settings you added outside the script.

## Access Services

The tunnel exposes the Gateway and the OCPP TLS LoadBalancer. Open it in a separate terminal:

```bash
minikube tunnel
```

Keep this terminal open. The tunnel can ask for your password, because it changes network routes or uses port 80.

## DNS Setup

Get the address of the Gateway. It is in the `ADDRESS` column:

```bash
kubectl get gateway evtivity -n evtivity
```

On Linux it is an address such as `10.107.189.44`. With Docker Desktop it is usually `127.0.0.1`.

Add the host names with this address to `/etc/hosts`:

```bash
ADDRESS=$(kubectl get gateway evtivity -n evtivity -o jsonpath='{.status.addresses[0].value}')
echo "$ADDRESS csms.evtivity.local portal.evtivity.local api.evtivity.local ocpp.evtivity.local ocpi.evtivity.local" | sudo tee -a /etc/hosts
```

After a new install the address can change. Remove the old line from `/etc/hosts` first.

## Verify

Open [http://csms.evtivity.local](http://csms.evtivity.local) in your browser. Log in with the admin credentials printed by the install script.

## Useful Commands

Check pod status:

```bash
kubectl get pods -n evtivity
```

View logs for a service:

```bash
kubectl logs -n evtivity -l app.kubernetes.io/component=api --tail=100
kubectl logs -n evtivity -l app.kubernetes.io/component=ocpp --tail=100
```

Check Helm release status:

```bash
helm status evtivity -n evtivity
```

List all Helm releases in the namespace:

```bash
helm list -n evtivity
```

## Upgrade to the latest version

### Check the latest version

The latest CSMS release is published in three places:

- The [GitHub releases page](https://github.com/EVtivity/evtivity-csms/releases)
- `https://evtivity.com/csms-version.txt` - a plain-text file the CSMS worker reads once a day for the dashboard notice. Only the server's IP address reaches evtivity.com; browsers never contact it. Turn it off with **Check for New Releases** in Settings > System ([Update check](https://www.evtivity.com/docs/csms/settings-system#update-check)).
- The CSMS dashboard itself shows an "Update available" toast to admin users when a newer version exists

Prereleases (tags such as `v0.1.38-alpha.1` or `v0.1.38-beta.1`) are marked **Pre-release** on the GitHub releases page and publish images under their exact version only. They are not announced: `csms-version.txt` and the dashboard toast only name stable releases, and the chart's `appVersion` does not move to a prerelease. A dashboard running a prerelease is told when the stable release of that version ships.

### Run the upgrade

Use the chart package. Replace `0.1.56` with the version you want:

```bash
helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.56 \
  -n evtivity --reset-then-reuse-values
```

`--reset-then-reuse-values` keeps the values you set yourself (database URLs, secrets, TLS certs, gateway hostnames) and takes the defaults of the new chart for all others. It needs Helm 3.14 or later. Each release has one chart version with the same number, and the chart uses the images of its own version. Do not set only `image.tag` to another version.

### Upgrade from a checkout

With a clone of the chart repository, pull the newest chart and upgrade from its folder:

```bash
cd evtivity-csms-helm
git checkout main
git pull
helm upgrade evtivity . -n evtivity --reset-then-reuse-values
```

To run another version, run `git fetch --tags` and check out its tag, for example `git checkout v0.1.56`, before `helm upgrade`.

With Argo CD or Flux, point the application at the package address, or at the Git repository and a release tag.

### Verify

Watch pods cycle to the new images:

```bash
kubectl rollout status deployment -n evtivity
kubectl get pods -n evtivity -o jsonpath='{range .items[*]}{.spec.containers[*].image}{"\n"}{end}' | sort -u
```

All deployments use rolling updates, so the dashboard, portal, OCPP, and API stay reachable during the upgrade. Stations stay connected to the existing OCPP pod until that pod terminates; they reconnect to a new pod automatically.

## Roll back

If an upgrade introduces a regression, revert the Helm release to a previous revision.

### View history

```bash
helm history evtivity -n evtivity
```

Lists every revision with its chart version, app version, deployment status, and timestamp. Use this to pick a rollback target.

### Roll back to the previous revision

```bash
helm rollback evtivity -n evtivity
```

With no revision number, Helm reverts to the immediately previous revision.

### Roll back to a specific revision

```bash
helm rollback evtivity 5 -n evtivity
```

Replace `5` with the revision number from `helm history`. Use this when you need to skip past several recent revisions to a known-good one.

### What rollback does and doesn't change

Helm rollback re-applies the manifests from the target revision. This affects:

- Image tags (pods restart with the older images)
- Helm-managed resources (Deployments, Services, ConfigMaps, HTTPRoutes, AuthorizationPolicies)
- Values stored in the release at the target revision

Helm rollback does NOT touch:

- **Database schema.** Migrations that ran during the upgrade are not reversed. If the upgrade included a breaking schema change, the older application code may be incompatible with the newer schema. Plan a forward fix or restore from a `pg_dump` snapshot instead.
- **PersistentVolumeClaims.** Data on persistent volumes is preserved across rollback.
- **Secrets managed outside the chart** (Vault, ExternalSecrets, Sealed Secrets).
- **Connected charging stations.** They reconnect to the rolled-back OCPP pod automatically as it cycles.

### Verify

```bash
kubectl rollout status deployment -n evtivity
helm list -n evtivity
helm history evtivity -n evtivity | tail -1
```

`helm list` should show `deployed` in the `STATUS` column. The last line of `helm history` is the new revision (rollbacks create a new revision rather than deleting the bad one). Pod images should match the rolled-back chart's `appVersion`.

## Teardown

Remove the CSMS and its dependencies:

```bash
cd evtivity-csms-helm
./scripts/uninstall.sh
```

The script asks you to confirm, then asks whether to delete the PVCs. The uninstall also deletes the PostgreSQL password and the settings key. To use kept PVCs in a new install, save both first and pass them as `POSTGRES_PASSWORD` and `SETTINGS_ENCRYPTION_KEY`. It keeps the namespace. To delete the namespace, run `kubectl delete namespace evtivity`.

Delete the minikube cluster:

```bash
minikube delete
```
