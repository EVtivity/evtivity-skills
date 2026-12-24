Generated from https://www.evtivity.com/docs/deployment/aws-deploy. Do not edit.

# Deploy to AWS

Deploy the CDK stacks to your AWS account, sign in and choose how stations connect.

## Before You Start

You need:

- Node.js 26 or later and Git
- An AWS account and credentials for it in your terminal
- A domain with a Route 53 public hosted zone in the same account
- OpenSSL and `jq` when you create the OCPP TLS secret below

## Hostnames

Hostnames are `<service>.<subdomain>.<apex>`. With `domain.subdomain: dev`, the dashboard is `csms.dev.example.com`. Production can use an empty subdomain (`csms.example.com`). Rename a service with `services.<name>.hostname`. The stacks only add records under your zone. They never change the apex or `www`.

## Deploying

A one-shot database job runs during every deploy that changes the image or settings: it applies migrations, creates the application database role, seeds the first admin, and writes settings. Services start only after it succeeds. If it fails, CloudFormation rolls back and names the log stream.

1. Clone the project and create your local config file:

```bash
git clone https://github.com/EVtivity/evtivity-csms-cdk.git
cd evtivity-csms-cdk
npm ci

# Account, hosted zone id, admin email (gitignored)
cp config/dev.local.yaml.example config/dev.local.yaml
```

2. Open `config/dev.local.yaml` and enter your AWS account ID, your domain, its hosted zone ID and the admin email. The example values belong to no real account.

3. The dev config turns on security profile 3, which needs the secret `evtivity/dev/ocpp-tls` before the first deploy. Create it as described in [Charging Station Connections](#charging-station-connections). To deploy without it, add this to `config/dev.local.yaml`:

```yaml
ocppTls:
  enabled: false
```

4. Check the project, prepare the account and deploy:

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

## Signing In

The App stack prints each service URL as an output. The first dashboard admin is `initialAdmin.email` from the config. Its password is generated at deploy time, and the dashboard asks for a new one at first sign-in:

```bash
aws secretsmanager get-secret-value --secret-id evtivity/dev/initial-admin \
  --query SecretString --output text
```

## Charging Station Connections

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

## Next Steps

- [AWS Configuration](https://www.evtivity.com/docs/deployment/aws-config) to size the services and set the options
- [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding) to connect your first station
