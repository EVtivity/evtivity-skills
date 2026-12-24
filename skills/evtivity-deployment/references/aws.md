Generated from https://www.evtivity.com/docs/deployment/aws. Do not edit.

# AWS Deployment

Deploy EVtivity to AWS using CDK (ECS Fargate).

The CDK app lives in a separate repository: [github.com/EVtivity/evtivity-csms-cdk](https://github.com/EVtivity/evtivity-csms-cdk). It runs the same platform as the Helm chart on AWS: ECS Fargate (ARM64), Aurora PostgreSQL Serverless v2, ElastiCache Valkey, an Application Load Balancer with WAF, and Prometheus and Grafana for observability.

## Stack Architecture

Each environment has these stacks. Supported environments: `dev`, `qa`, `prod`.

| Stack   | Resources |
|---------|-----------|
| Network | VPC across two AZs, public/private/isolated subnets, NAT (fck-nat or NAT gateway), security groups, flow logs |
| Domain  | Reference to your Route 53 hosted zone |
| Storage | S3 buckets for app files, logs, and Grafana provisioning |
| Data    | Aurora PostgreSQL 17, ElastiCache Valkey 8, application secrets, credential rotation |
| Alb     | Application Load Balancer, ACM certificate that names each service host (DNS validation in your Route 53 zone), WAF web ACL, Grafana allowlist |
| App     | ECS cluster, database job, services, DNS records, observability, alarms, scheduled redeploys |

All public services share one ALB and are routed by hostname: `csms`, `portal`, `api`, `ocpp` (WebSockets), `ocpi`, and `grafana`. An optional NLB passes OCPP security profile 3 (mutual TLS) straight through to the OCPP server. The API gets the `ocpp` host as `OCPP_STATION_TLS_URL`, the address it gives OCPP 2.0.1 and 2.1 stations upgraded from `ws://` to TLS.

## Per-Environment Sizing

Each environment is driven by one YAML file (`config/{dev,qa,prod}.yaml`). Every service can be resized or turned off. Defaults:

| Environment | Compute | Aurora | Valkey | NAT | WAF |
|-------------|---------|--------|--------|-----|-----|
| dev  | 1 task per service, Fargate on-demand | Serverless v2, 0 to 2 ACU, pauses when idle | t4g.micro, single node | fck-nat | Off |
| qa   | 1 task per service | Serverless v2, 0.5 to 4 ACU | t4g.micro, single node | fck-nat | On |
| prod | 2+ tasks per public service, autoscaling | Serverless v2, 1 to 16 ACU, writer and reader | t4g.medium, replica, failover | NAT gateway x 2 | On |

In qa and prod, the WAF lets only requests from the United States through (`waf.allowCountries`, default `[US]`). List your countries there, or set `[]` to turn the rule off. The OCPP host is exempt.

## Observability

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

## Valkey Users

Each enabled service connects to Valkey as its own RBAC user: `api`, `ocpp`, `ocpi`, `worker`, and `css`. A user gets only the keys, pub/sub channels, and commands of its service, from `config/redis-acl-rules.conf`, a copy of the CSMS rules. [Redis Access Control](https://www.evtivity.com/docs/deployment/helm-secrets#redis-access-control) lists what each user may do. Each user has its own Secrets Manager secret, `evtivity/<env>/cache-<service>`.

A change to `config/redis-acl-rules.conf` updates the users and resets their passwords to the current secrets. Redeploy the services after an ACL change.

## Credential Rotation

The database owner, the application database user, and the Valkey user of each service rotate automatically (every 30 days by default, `rotation.databaseDays` and `rotation.cacheDays`). The application user alternates between two database roles. Each Valkey user keeps two active passwords, the current and the pending one. The previous credential therefore stays valid while services restart. Every service is redeployed weekly to pick up new credentials. Rotation runs on its schedule, not on ordinary deploys, and a failed rotation publishes an alert.

## Security Posture

The stacks are built to pass the AWS Foundational Security Best Practices controls that apply to their resources. Account-level services (Security Hub, AWS Config, CloudTrail, GuardDuty) are out of scope. Every synth runs cdk-nag, and `npm test` asserts the controls for each environment. Highlights:

- Encryption at rest for Aurora, Valkey, S3, EFS, Secrets Manager, and SNS. TLS required to Aurora, Valkey, and S3.
- Every container runs as a non-root user with a read-only root filesystem.
- No task has a public IP. Aurora and Valkey sit in isolated subnets.
- ALB with TLS 1.2+, HTTP-to-HTTPS redirect, and access logs. WAF managed rules and rate limiting in qa and prod.
- Credentials only through Secrets Manager. Valkey uses one RBAC user per service instead of an AUTH token.
- Every resource tagged with `Environment`, `Service`, `Stack`, `CreatedDate`, and `UpdatedDate`.

The repository documents each accepted gap (for example, HTTP between the load balancer and containers) with compensating controls and a review date.

## Cost

Approximate monthly cost with the default configs in `us-east-1`, including observability:

| Environment | Monthly |
|-------------|---------|
| dev  | $178 - $242 |
| qa   | $203 - $271 |
| prod | $621 - $991 |

Aurora and Fargate are the largest items. Aurora storage grows with the data and is billed by the amount stored. A large network or chaos mode in the simulator stores many rows in `ocpp_message_logs` and `meter_values`: about 2,000 simulated stations filled 90 GB on a test network. Lower the retention of these tables in **Settings > Data Retention** to keep it smaller: the CDK config does not set data retention. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention). Setting every service to `desiredCount: 0` in dev lets Aurora pause and drops dev to about $45 per month. The dev config turns on the OCPP TLS Network Load Balancer, which adds about $28 per month.

## Release Auto-Bump

When a new CSMS version is released, CI sets `image.tag` in `config/{dev,qa,prod}.yaml` and the `version` in `package.json` of the CDK repository, and tags a matching CDK release. Review the commit and run `npm run deploy` per environment. For stricter promotion, pin a different `image.tag` in the environment's config before deploying.

## In This Section

- [Deploy to AWS](https://www.evtivity.com/docs/deployment/aws-deploy): Deploy the CDK stacks to your AWS account, sign in and choose how stations connect.
- [AWS Configuration](https://www.evtivity.com/docs/deployment/aws-config): The options of the CDK config file for sizing, settings, payments, sign-in and storage.

## Next Steps

- [Deploy to AWS](https://www.evtivity.com/docs/deployment/aws-deploy) to deploy your first environment
- [AWS Configuration](https://www.evtivity.com/docs/deployment/aws-config) to change sizes, payments and sign-in security
