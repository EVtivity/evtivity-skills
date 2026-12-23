Generated from https://www.evtivity.com/docs/deployment/aws. Do not edit.

# AWS Deployment

Deploy EVtivity to AWS using CDK (ECS Fargate).

## AWS CDK (ECS Fargate)

The CDK app lives in a separate repository: [github.com/EVtivity/evtivity-csms-cdk](https://github.com/EVtivity/evtivity-csms-cdk). It runs the same platform as the Helm chart on AWS: ECS Fargate (ARM64), Aurora PostgreSQL Serverless v2, ElastiCache Valkey, an Application Load Balancer with WAF, and Prometheus and Grafana for observability.

### Stack Architecture

Six stacks per environment. Supported environments: `dev`, `qa`, `prod`.

| Stack   | Resources |
|---------|-----------|
| Network | VPC across two AZs, public/private/isolated subnets, NAT (fck-nat or NAT gateway), security groups, flow logs |
| Domain  | Reference to your Route 53 hosted zone |
| Storage | S3 buckets for app files, logs, and Grafana provisioning |
| Data    | Aurora PostgreSQL 17, ElastiCache Valkey 8, application secrets, credential rotation |
| Alb     | Application Load Balancer, ACM certificate that names each service host (DNS validation in your Route 53 zone), WAF web ACL, Grafana allowlist |
| App     | ECS cluster, database job, services, DNS records, observability, alarms, scheduled redeploys |

All public services share one ALB and are routed by hostname: `csms`, `portal`, `api`, `ocpp` (WebSockets), `ocpi`, and `grafana`. An optional NLB passes OCPP security profile 3 (mutual TLS) straight through to the OCPP server. The API gets the `ocpp` host as `OCPP_STATION_TLS_URL`, the address it gives OCPP 2.0.1 and 2.1 stations upgraded from `ws://` to TLS.

### Per-Environment Sizing

Each environment is driven by one YAML file (`config/{dev,qa,prod}.yaml`). Every service can be resized or turned off. Defaults:

| Environment | Compute | Aurora | Valkey | NAT | WAF |
|-------------|---------|--------|--------|-----|-----|
| dev  | 1 task per service, Fargate on-demand | Serverless v2, 0 to 2 ACU, pauses when idle | t4g.micro, single node | fck-nat | Off |
| qa   | 1 task per service | Serverless v2, 0.5 to 4 ACU | t4g.micro, single node | fck-nat | On |
| prod | 2+ tasks per public service, autoscaling | Serverless v2, 1 to 16 ACU, writer and reader | t4g.medium, replica, failover | NAT gateway x 2 | On |

In qa and prod, the WAF lets only requests from the United States through (`waf.allowCountries`, default `[US]`). List your countries there, or set `[]` to turn the rule off. The OCPP host is exempt.

### Worker Sizing and Autoscaling

In prod the worker runs on 1 vCPU and 2 GB and autoscales from 1 to 4 tasks. It is safe to run several worker tasks. Set the worker size and scaling under `services.worker` in the environment's config YAML:

```yaml
services:
  worker:
    enabled: true
    cpu: 1024
    memoryMiB: 2048
    desiredCount: 1
    autoscaling:
      min: 1
      max: 4
      cpuTargetPercent: 70
      memoryTargetPercent: 85
```

`cpuTargetPercent` (default 70), `memoryTargetPercent` (default 85), `scaleInCooldownSeconds` (default 120), and `scaleOutCooldownSeconds` (default 60) are optional. With autoscaling, set `desiredCount` equal to `autoscaling.min`, or the synth fails. Leave out `autoscaling` for a fixed task count. Every other service takes the same keys. `octt.ocspResponder` needs exactly one worker task, so the synth fails when it is on and the worker can run more.

### Sizing Preset

`sizing: prod` in `config/dev.local.yaml` or `config/qa.local.yaml` (or `--context sizing=prod`) gives that environment the sizing and topology of `config/prod.yaml`: service sizes and autoscaling, Aurora, Valkey, NAT, and WAF limits. The environment keeps its account, domain, names, and safety settings, and values in its local YAML still win. Use it for load tests and benchmarks. Deploy it to a fresh environment: converting a running one changes NAT and Valkey in place.

### Hostnames

Hostnames are `<service>.<subdomain>.<apex>`. With `domain.subdomain: dev`, the dashboard is `csms.dev.example.com`. Production can use an empty subdomain (`csms.example.com`). Rename a service with `services.<name>.hostname`. The stacks only add records under your zone. They never change the apex or `www`.

### Deploying

You need:

- Node.js 26 or later and Git
- An AWS account and credentials for it in your terminal
- A domain with a Route 53 public hosted zone in the same account
- OpenSSL and `jq` when you create the OCPP TLS secret below

A one-shot database job runs during every deploy that changes the image or settings: it applies migrations, creates the application database role, seeds the first admin, and writes settings. Services start only after it succeeds. If it fails, CloudFormation rolls back and names the log stream.

```bash
git clone https://github.com/EVtivity/evtivity-csms-cdk.git
cd evtivity-csms-cdk
npm ci

# Account, hosted zone id, admin email (gitignored)
cp config/dev.local.yaml.example config/dev.local.yaml
```

Open `config/dev.local.yaml` and enter your AWS account ID, your domain, its hosted zone ID and the admin email. The example values belong to no real account.

The dev config turns on security profile 3, which needs the secret `evtivity/dev/ocpp-tls` before the first deploy. Create it as described in [Charging Station Connections](#charging-station-connections). To deploy without it, add this to `config/dev.local.yaml`:

```yaml
ocppTls:
  enabled: false
```

Then check the project, prepare the account and deploy:

```bash
# Checks: typecheck, lint, compliance tests
npm run typecheck && npm run lint && npm test

# Bootstrap (one-time per account/region)
npx cdk bootstrap aws://ACCOUNT_ID/us-east-1

# Preview, then deploy
npm run synth -- --context env=dev
npm run deploy -- --context env=dev --all
```

A first deploy takes about 30 minutes, mostly Aurora and Valkey.

### Signing In

The App stack prints each service URL as an output. The first dashboard admin is `initialAdmin.email` from the config. Its password is generated at deploy time, and the dashboard asks for a new one at first sign-in:

```bash
aws secretsmanager get-secret-value --secret-id evtivity/dev/initial-admin \
  --query SecretString --output text
```

### Charging Station Connections

Stations connect through up to three entry points. `<zone>` is `<subdomain>.<apex>`.

| Security profile | Station URL | Setting | Default |
|---|---|---|---|
| 0 and 1 | `ws://ocpp.<zone>/<stationId>` | `alb.ocppPlainWs: true` | Off |
| 2 | `wss://ocpp.<zone>/<stationId>` | None | On |
| 3 (mutual TLS) | `wss://ocpp-tls.<zone>:8443/<stationId>` | `ocppTls.enabled: true` and `ocppTls.secretName` | Off |

The dev config turns on all three so dev tests every entry point. qa and prod turn on only security profile 2.

- **Security profiles 0 and 1**: `alb.ocppPlainWs: true` adds one rule on port 80 of the load balancer that forwards the OCPP host to the OCPP server. Every other host still redirects to HTTPS. Station passwords cross the internet unencrypted, so use it only for stations that support nothing else.
- **Security profile 2**: always on. Stations send their password with HTTP Basic Auth over TLS. The load balancer certificate comes from AWS Certificate Manager.
- **Security profile 3**: `ocppTls.enabled: true` adds a Network Load Balancer on port 8443 that passes TLS straight to the OCPP server, which checks the station's client certificate. Create the Secrets Manager secret first. It holds three PEM values: `cert` (the server certificate), `key` (its private key) and `ca` (the CA that signs station client certificates). The certificate must name `ocpp-tls.<zone>` exactly. Stations refuse a wildcard certificate by default.

```bash
aws secretsmanager create-secret --name evtivity/dev/ocpp-tls --secret-string "$(jq -n \
  --arg cert "$(cat tls.crt)" --arg key "$(cat tls.key)" --arg ca "$(cat ca.crt)" \
  '{cert:$cert, key:$key, ca:$ca}')"
```

```yaml
alb:
  ocppPlainWs: true
ocppTls:
  enabled: true
  secretName: evtivity/dev/ocpp-tls
```

The Helm chart offers the same three entry points. See [Helm Chart](https://www.evtivity.com/docs/deployment/helm-networking#ocpp-tls).

### Load Management

- `loadManagement.allowSimulatedEnergyAssets` (default `false`) allows simulated battery and solar readings, which credit supply that no real equipment gives. It sets `ENERGY_ASSETS_ALLOW_SIMULATED` on the API and worker and is refused in the `prod` environment. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar#battery-and-solar).

### Settings in AppSettings

The database job writes only deployment settings from `appSettings`:

| Group | Keys |
|-------|------|
| Mobile app | `mobile.app.urlSchemes` and `mobile.app.androidPackageNames`, the lists of your mobile app builds for the Adyen 3D Secure return (defaults `[evtivity]` and `[com.evtivity.driver]`). These two keys take lists, as in `mobile.app.urlSchemes: [evtivity, acme]`. See [Mobile App White-labeling](https://www.evtivity.com/docs/mobile-app/white-labeling). The app builds that portal links open go in the `mobileAppLinks` block (`iosAppIds`, `androidAppLinks`), not in `appSettings`. |
| Network limits | `notifications.webhookAllowedPrivateHosts`, `guest.startsPerIpPerHour`, `guest.declinesPerIpPerHour` |
| Update check | `system.updateCheckEnabled` |

The stack adds `s3.bucket` and `s3.region`. The config refuses credentials (keys ending in `Enc`): enter them in the dashboard. A rerun with the same values changes nothing.

Every other setting is set in the CSMS Settings, and the database is its only home. This covers the company details, the security policy (MFA, passwords, sessions), OCPP timing and data plans, payments, AI, SIM providers, payment terminals, notifications, and every feature switch. Each one has a default on a fresh install, and a change in the dashboard is kept at every deploy.

A config that still sets a dashboard setting in `appSettings` does not fail. The stack ignores the value:

- The synth prints `Warning: Ignored N appSettings set in the config: <keys>`, key names only.
- The database job logs each ignored key.
- Settings > **System Information** lists it under **Deployment Values**. See [System Information](https://www.evtivity.com/docs/csms/settings-system#system-information).

From v0.2.0, the config refuses an `appSettings` key for a dashboard setting.

### Payments

Enter payment credentials and choose the payment settings in the dashboard (Settings > Payment), not in the config.

- `payments.allowSimulatedProvider` (default `false`) allows the test payment provider, which moves no money. It is refused in the `prod` environment and required when `seedDemo.enabled` is true, because demo drivers have test cards.

The WAF lets Stripe webhooks through only on `/v1/webhooks/payments/stripe` and only from Stripe's published addresses. A POST to exactly `/v1/webhooks/payments/adyen` on the API host skips the country rule, because Adyen sends from outside the allowed countries and publishes no addresses. The payment terminal webhooks under `/v1/webhooks/payment-terminals/` skip the country rule too. Both share one rate limit, `waf.adyenWebhookRateLimitPer5Min` (default 1000 per IP per 5 minutes).

See [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers).

### Sign-In Security

Set the multi-factor authentication policy in the dashboard (Settings > Security > MFA). The config holds only the passkey relying party ID:

- `services.api.env.WEBAUTHN_RP_ID`, the passkey relying party ID. Unset by default, so operators use the CSMS host and drivers the portal host. It must be the CSMS host or a parent domain of it, and not an IP address. When it does not cover the portal host, the config load prints a note and the portal uses its own host. Changing it later makes every registered passkey unusable. Never use a parent domain whose subdomains serve user content or are run by third parties.

See [Multi-Factor Authentication](https://www.evtivity.com/docs/configuration/multi-factor-authentication).

### SIM Providers

Set the SIM provider settings and their credentials in the dashboard (Settings > Integrations & Features > SIM Providers). The config load refuses the secrets `sim.hologram.apiKey`, `sim.1nce.clientSecret` and `sim.1nce.clientSecretEnc`. See [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers).

### Bus Depot Interface

Bus depot systems connect to `wss://<api host>/vdv463`. The ALB sends every path of the API host to the API service, `/vdv463` and its WebSocket upgrade included, and ends TLS there. The API trusts the ALB through `TRUST_PROXY`. In qa and prod the WAF lets `/vdv463` skip the country rule, so a depot system in another country can connect. Every other WAF rule still applies to the upgrade request, the anonymous IP list included, which blocks VPN exits. Turn the interface on in the dashboard. See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems).

### Storage Image Origins

The CSMS and portal allow images from Amazon S3 (`https://*.amazonaws.com`). With an S3-compatible storage provider (MinIO or Wasabi) or Cloudflare R2, set `storage.imgSrc` in the config to the origins stored images load from. The stacks set it as `STORAGE_IMG_SRC` on the CSMS and portal tasks, which add the origins to their Content Security Policy.

- A list of at most 20 origins, each `scheme://host[:port]`, with an optional `*.` wildcard. The stacks join them into `STORAGE_IMG_SRC`.
- The config load fails on any other value. Setting `STORAGE_IMG_SRC` in a service `env` fails the synth.
- With path-style requests off, images load from `<bucket>.<endpoint host>`, so list that origin.
- Unset by default. Amazon S3 needs nothing here.

See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

### Client Addresses

The API and OCPI services run behind the Application Load Balancer. The stacks set `TRUST_PROXY` on both to the VPC range, so rate limits, the guest charging limits per IP address, and audit and access logs see the real client address from `X-Forwarded-For`. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables#api-server).

### Observability

Every environment runs the Helm chart's dashboards and alert rules:

- **Prometheus** runs in agent mode and writes to Amazon Managed Service for Prometheus. It scrapes the API (port 9091, job `evtivity-api`) and the worker (port 9092, job `evtivity-worker`). The stacks set `WORKER_METRICS_PORT` on the worker task only while observability is on, and only the observability security group reaches the port. The worker endpoint reports the jobs in each worker queue by state. This queue depth shows in Grafana only, not on the CSMS Dashboard.
- **Logs** stay in CloudWatch Logs. Grafana reads them directly through its CloudWatch data source, so the logs dashboard uses Logs Insights instead of Loki.
- **Grafana** keeps its database on encrypted EFS. Alerts publish to the environment's SNS topic.

Grafana answers only to addresses in a WAF IP set. Change the list at any time, no deploy needed:

```bash
./scripts/grafana-access.sh dev add me              # this machine's public IP
./scripts/grafana-access.sh dev add 203.0.113.0/24  # an office or VPN range
./scripts/grafana-access.sh dev list
```

Sign in as `admin` with the password from `evtivity/<env>/grafana-admin`.

### Valkey Users

Each enabled service connects to Valkey as its own RBAC user: `api`, `ocpp`, `ocpi`, `worker`, and `css`. A user gets only the keys, pub/sub channels, and commands of its service, from `config/redis-acl-rules.conf`, a copy of the CSMS rules. [Redis Access Control](https://www.evtivity.com/docs/deployment/helm-secrets#redis-access-control) lists what each user may do. Each user has its own Secrets Manager secret, `evtivity/<env>/cache-<service>`.

A change to `config/redis-acl-rules.conf` updates the users and resets their passwords to the current secrets. Redeploy the services after an ACL change.

### Credential Rotation

The database owner, the application database user, and the Valkey user of each service rotate automatically (every 30 days by default, `rotation.databaseDays` and `rotation.cacheDays`). The application user alternates between two database roles and each Valkey user keeps two active passwords, the current and the pending one, so the previous credential stays valid while services restart. Every service is redeployed weekly to pick up new credentials. Rotation runs on its schedule, not on ordinary deploys, and a failed rotation publishes an alert.

### Security Posture

The stacks are built to pass the AWS Foundational Security Best Practices controls that apply to their resources. Account-level services (Security Hub, AWS Config, CloudTrail, GuardDuty) are out of scope. Every synth runs cdk-nag, and `npm test` asserts the controls for each environment. Highlights:

- Encryption at rest for Aurora, Valkey, S3, EFS, Secrets Manager, and SNS. TLS required to Aurora, Valkey, and S3.
- Every container runs as a non-root user with a read-only root filesystem.
- No task has a public IP. Aurora and Valkey sit in isolated subnets.
- ALB with TLS 1.2+, HTTP-to-HTTPS redirect, and access logs. WAF managed rules and rate limiting in qa and prod.
- Credentials only through Secrets Manager. Valkey uses one RBAC user per service instead of an AUTH token.
- Every resource tagged with `Environment`, `Service`, `Stack`, `CreatedDate`, and `UpdatedDate`.

The repository documents each accepted gap (for example, HTTP between the load balancer and containers) with compensating controls and a review date.

### Cost

Approximate monthly cost with the default configs in `us-east-1`, including observability:

| Environment | Monthly |
|-------------|---------|
| dev  | $178 - $242 |
| qa   | $203 - $271 |
| prod | $621 - $991 |

Aurora and Fargate are the largest items. Aurora storage grows with the data and is billed by the amount stored. A large network or chaos mode in the simulator stores many rows in `ocpp_message_logs` and `meter_values`: about 2,000 simulated stations filled 90 GB on a test network. Lower the retention of these tables in **Settings > Data Retention** to keep it smaller: the CDK config does not set data retention. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention). Setting every service to `desiredCount: 0` in dev lets Aurora pause and drops dev to about $45 per month. The dev config turns on the OCPP TLS Network Load Balancer, which adds about $28 per month.

### Release Auto-Bump

When a new CSMS version is released, CI sets `image.tag` in `config/{dev,qa,prod}.yaml` and the `version` in `package.json` of the CDK repository, and tags a matching CDK release. Review the commit and run `npm run deploy` per environment. For stricter promotion, pin a different `image.tag` in the environment's config before deploying.
