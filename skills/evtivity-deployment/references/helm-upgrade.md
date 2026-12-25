Generated from https://www.evtivity.com/docs/deployment/helm-upgrade. Do not edit.

# Upgrade and Roll Back with Helm

Move an installation to another chart version, or return to an earlier revision.

## Before You Start

- You have Helm 3.14 or later, and `kubectl` configured for your cluster.
- You have a `pg_dump` snapshot of the database, because a rollback does not reverse migrations.

## Upgrade

Upgrade with `helm upgrade`. Use the version you want:

```bash
helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.57 \
  -n evtivity --reset-then-reuse-values
```

Each release has one chart version with the same number. `--reset-then-reuse-values` keeps the values you set and takes the defaults of the new chart for all others.

You can also run `scripts/install.sh` of the new version. On a working installation it asks "Upgrade and keep all settings?" Press Enter for yes: it runs the command above and checks HTTPS at the end. `KEEP_SETTINGS=true` answers the question for you. To change a value of the script during the upgrade, set its variable too, for example `DOMAIN` (see [Use Your Own Domain with HTTPS](https://www.evtivity.com/docs/deployment/helm-own-domain#move-a-running-installation)).

From a checkout, run `git checkout main` and `git pull`, then use `.` in place of the package address and its version.

With Argo CD or Flux, point the application at the same package address, or at the Git repository and a release tag.

## Roll Back

If an upgrade introduces a regression, revert the Helm release to a previous revision.

1. Pick the revision to return to. See [View History](#view-history).
2. Roll back. See [Roll Back to the Previous Revision](#roll-back-to-the-previous-revision) or [Roll Back to a Specific Revision](#roll-back-to-a-specific-revision).
3. Check the result. See [Verify](#verify).

### View History

```bash
helm history evtivity -n evtivity
```

Lists every revision with its chart version, app version, deployment status, and timestamp. Use this to pick a rollback target.

### Roll Back to the Previous Revision

```bash
helm rollback evtivity -n evtivity
```

With no revision number, Helm reverts to the immediately previous revision.

### Roll Back to a Specific Revision

```bash
helm rollback evtivity 5 -n evtivity
```

Replace `5` with the revision number from `helm history`. Use this when you need to skip past several recent revisions to a known-good one.

### What Rollback Does and Doesn't Change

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

## Next Steps

- [Helm Operations](https://www.evtivity.com/docs/deployment/helm-operations) for how the migration job runs in an upgrade
- [Helm Values](https://www.evtivity.com/docs/deployment/helm-values) for the values a new chart can change
