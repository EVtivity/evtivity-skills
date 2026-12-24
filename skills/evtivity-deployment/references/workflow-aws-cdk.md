# AWS CDK

Part of the evtivity-deployment skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/aws-deploy.md`.

Six stacks per environment (`dev`, `qa`, `prod`): Network, Domain, Storage, Data, Alb, App. You need your own AWS account and a Route 53 hosted zone.

1. `git clone https://github.com/EVtivity/evtivity-csms-cdk.git && cd evtivity-csms-cdk && npm ci`
2. `cp config/dev.local.yaml.example config/dev.local.yaml` and fill in the account, hosted zone ID and admin email. The file is gitignored.
3. `npm run typecheck && npm run lint && npm test`
4. Bootstrap once per account and region: `npx cdk bootstrap aws://ACCOUNT_ID/us-east-1`
5. `npm run synth -- --context env=dev`, show the user the result, then `npm run deploy -- --context env=dev --all` after the user confirms: it creates billable resources (monthly costs per environment: `references/aws.md`).
6. A database job runs migrations, creates the app role, seeds the first admin and writes settings before services start.
7. Sign in as `initialAdmin.email`. The password: `aws secretsmanager get-secret-value --secret-id evtivity/<env>/initial-admin --query SecretString --output text`.

Station entry points (`<zone>` is `<subdomain>.<apex>`; the dev config turns on all three, qa and prod only profile 2):

| Security profile | Station URL | Setting |
|---|---|---|
| 0 and 1 | `ws://ocpp.<zone>/<stationId>` | `alb.ocppPlainWs: true` (ALB port 80, passwords unencrypted) |
| 2 | `wss://ocpp.<zone>/<stationId>` | always on (ALB, ACM certificate) |
| 3 (mutual TLS) | `wss://ocpp-tls.<zone>:8443/<stationId>` | `ocppTls.enabled: true` and `ocppTls.secretName` (NLB, TCP passthrough) |

Create the profile 3 secret before the deploy: Secrets Manager JSON with the PEM keys `cert` (names `ocpp-tls.<zone>` exactly, no wildcard: stations refuse one), `key` and `ca` (signs station client certificates). Exact command on the page. Config file options: `references/aws-config.md`.

Enter payment credentials in the dashboard, not the config. `payments.allowSimulatedProvider` is refused in `prod`. The SIM provider settings can be seeded in `appSettings` (CDK `sim.*` keys, Helm `appSettings.sim.*`); the Hologram API key goes in the dashboard only (evtivity-integrations). Ask the user before `cdk destroy` or deleting any stack: the Data stack holds the database.
