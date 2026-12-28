---
name: evtivity-deployment
description: "Deploy and upgrade EVtivity in production: Docker images and tags, Compose on a server, the Helm chart on Kubernetes, minikube, AWS CDK on ECS Fargate, upgrades, rollbacks and a production checklist. Use to deploy on Kubernetes or AWS, pick image tags, upgrade or roll back. Not for a first local trial (evtivity-getting-started)."
license: MIT
compatibility: Docker Compose targets need Docker with Compose v2. Kubernetes targets need kubectl, Helm 3, Kubernetes 1.27+ and a Gateway API implementation (Istio or Envoy Gateway), plus minikube and optionally istioctl for local clusters. AWS needs Node.js with npm, the AWS CLI and the AWS CDK, run against your own account.
metadata:
  evtivity-version: "0.1.57"
  evtivity-release: "v0.1.57-beta.2"
  evtivity-commit: "fb0a24d3a88257d522e9ad9e2ebea73ad7f7a47d"
  evtivity-docs-section: deployment
---

# EVtivity deployment

Not for: a first local trial on one machine (use evtivity-getting-started), individual environment variables (use evtivity-configuration), failed pods or containers (use evtivity-troubleshoot).

This skill picks a deployment target and walks through install, upgrade and production hardening. The website docs are the source of truth: read the reference for each target, then follow the workflow here. `references/helm-options.md` and `references/aws-options.md` list every option with its default. They and `references/helm-values.md` and `references/aws-config.md` are long: grep them for the value or step you need.

Repositories: CSMS https://github.com/EVtivity/evtivity-csms, Helm chart https://github.com/EVtivity/evtivity-csms-helm, AWS CDK app https://github.com/EVtivity/evtivity-csms-cdk.

## Step 1: choose a target

| Situation | Target | Reference |
| --- | --- | --- |
| Try EVtivity or develop on one machine | Docker Compose (evtivity-getting-started for the local setup) | `references/docker-compose.md`, `references/docker-compose-ports.md`, `references/docker-compose-profiles.md` |
| Build or run single images, size containers | Docker images | `references/docker.md` |
| Production on any Kubernetes cluster | Helm chart | `references/helm-chart.md`, `references/helm-values.md`, `references/helm-options.md`, `references/helm-secrets.md`, `references/helm-networking.md`, `references/helm-own-domain.md`, `references/helm-traffic-protection.md`, `references/helm-operations.md`, `references/helm-upgrade.md` |
| Test the chart or gateway routing locally | minikube with the Helm chart | `references/minikube.md` |
| Production on AWS without managing Kubernetes | AWS CDK (ECS Fargate) | `references/aws.md`, `references/aws-deploy.md`, `references/aws-config.md`, `references/aws-options.md` |

The Compose file builds every service from source with development Dockerfiles. Helm and CDK run the published release images.

## Images and tags (`references/docker.md`)

- Images for `linux/amd64` and `linux/arm64` under `ghcr.io/evtivity/evtivity-csms/<service>`: `api`, `ocpp`, `ocpi`, `csms`, `portal`, `worker`, `css`, `migrate`, `ocpi-simulator`.
- Every release has an exact, immutable tag without a `v` prefix: release `v0.1.38` publishes `0.1.38`. Stable releases also move `0.1`, `0`, `latest` and `stable`. Prereleases (`-alpha.N`, `-beta.N`) move only their channel alias (`alpha` or `beta`). The `nightly` tag no longer moves since v0.1.40: pin a version or use `stable`, `beta` or `alpha`.
- Pin an exact stable tag in production. Aliases change only when a deployment pulls again.
- Build from the repo root so the context includes shared packages: `docker build -f packages/api/Dockerfile -t <your-registry>/api .`
- CSMS and portal images read the API URL at runtime: set `RUNTIME_API_URL` on the container. Their nginx listens on port 8080.

## Install steps per target

| Target | File |
|---|---|
| Docker Compose on a server | `references/workflow-docker-compose.md` |
| Kubernetes with the Helm chart | `references/workflow-helm.md` |
| minikube, local Kubernetes test | `references/workflow-minikube.md` |
| AWS CDK on ECS Fargate | `references/workflow-aws-cdk.md` |

## Workflow: upgrade a release

1. Read the GitHub release notes of every version between the current and the target: `gh release view v<version> -R EVtivity/evtivity-csms`. Start with **Breaking changes** and **Upgrade notes**.
2. Follow required upgrade paths. Example: installs on v0.1.37 or earlier upgrade to v0.1.38 and let every pod roll over before the release after it. v0.1.40 needs v0.1.39 first: its migration drops the old `stripe_*` columns, so no rollback below v0.1.39 afterwards. v0.1.40 also changes the Redis ACL (`report_generate`, worker read of `ocpp:conn:*`): upgrade the Helm chart or CDK stack together with the images, else reports and the offline sweep fail with `NOPERM`.
3. Back up the database with `pg_dump` first. Rollbacks never reverse migrations.
4. Pin the target to an exact stable tag, then:
   - Compose: check out the release tag, then `docker compose up -d --build`.
   - Helm (`references/helm-upgrade.md`): `helm upgrade evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version <version> -n evtivity --reset-then-reuse-values` (Helm 3.14 or later), or the install script of the new chart version with "Upgrade and keep all settings?" answered yes. Never `--reuse-values` or only another `image.tag`: the chart and the images have the same version. With Argo CD or `helm template` and pods in an Istio mesh of your own, read `../evtivity-troubleshoot/references/fix-istio-rules.md` first. The migration job runs `pre-upgrade`, so a failed migration stops the upgrade and old pods keep running.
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
- Helm: serve your own domain with a certificate (`references/helm-own-domain.md`) and protect the traffic between the services (`references/helm-traffic-protection.md`, off by default).
- Docker Compose: a database of an earlier installation keeps the password `evtivity`. Change it with `./scripts/compose-secrets-env.sh --new-database-password`.
- Keep monitoring internal, change the Grafana admin password, back up PostgreSQL before every upgrade.

## References

Generated from the website docs. Never edit them. The first line of each page is its live URL: link it when you answer. To find a page this file does not name, open `references/index.md` (one line per page: file, title, description).

The `references/workflow-*.md` files are hand-written: they hold the steps of this skill and are edited here.
