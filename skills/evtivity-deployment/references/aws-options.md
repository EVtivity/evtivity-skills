Generated from https://www.evtivity.com/docs/deployment/aws-options. Do not edit.

# AWS Options

Every option of the CDK config file, with its default and its value in production.

This page lists every option of `config/{dev,qa,prod}.yaml` in the CDK repository, version 0.1.56. Put your own values in `config/<env>.local.yaml`, which wins over the shipped file. [AWS Configuration](https://www.evtivity.com/docs/deployment/aws-config) explains the ones most installs change. The `prod.yaml` column shows only the values that differ from the default.

## Environment

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `env` | Required |  | Environment: `dev`, `qa` or `prod` |
| `account` | Required |  | AWS account number, 12 digits |
| `region` | `us-east-1` |  | AWS region |
| `sizing` | Not set |  | `prod` gives the environment the sizes of `prod.yaml` |
| `image.registry` | `ghcr.io/evtivity/evtivity-csms` |  | Registry and path of the EVtivity images |
| `image.tag` | Required |  | EVtivity version, without a leading `v` |
| `domain.apex` | Required |  | Your domain, for example `example.com` |
| `domain.subdomain` | Empty |  | Label between the service and the domain: `dev` gives `csms.dev.example.com` |
| `domain.hostedZoneId` | Required |  | Route 53 hosted zone ID of the domain |
| `tags` | `{}` |  | Extra tags for every resource |
| `createdDate` | Required |  | Date of the first deployment as `YYYY-MM-DD`. Set it once and never change it |

## Network

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `vpc.cidr` | Required |  | IP range of the network |
| `vpc.availabilityZones` | Required |  | Two or three availability zones of the region |
| `vpc.nat.mode` | `fck-nat` | `gateway` | `gateway` is the managed NAT gateway. `fck-nat` is a small NAT instance that costs less |
| `vpc.nat.count` | `1` | `2` | Number of NAT gateways or instances, 1 to 3 |
| `vpc.nat.instanceType` | `t4g.nano` |  | Instance type for `fck-nat` |
| `vpc.nat.amiIds` | `{"us-east-1":"ami-057efe8665d31018f"}` |  | Machine image for `fck-nat` per region. Add yours outside `us-east-1` |
| `vpc.interfaceEndpoints` | `[]` |  | AWS services reached without the internet: `secretsmanager`, `logs`, `ecr`, `ecr.dkr`, `ssm`, `ssmmessages`, `sts`, `elasticache`, `rds`. Each one costs extra |

## Logs and Containers

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `logs.retentionDays` | `30` | `365` | Days CloudWatch keeps the logs. Only the periods CloudWatch offers |
| `logs.removal` | `destroy` | `retain` | What happens to the logs when you delete the stack: `destroy` or `retain` |
| `ecs.containerInsights` | `enabled` |  | Container metrics: `enabled` or `enhanced`. `enhanced` costs more |
| `ecs.executeCommand` | `false` |  | Lets you open a shell in a running container. Must be off in `prod` |
| `ecs.redeployEveryDays` | `7` |  | Restarts every service after this many days, so it uses the rotated passwords. Must be shorter than the rotation period. `0` turns it off, only allowed without rotation |

## Database

The database is Aurora PostgreSQL.

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `aurora.engineVersion` | `17.9` |  | PostgreSQL version |
| `aurora.mode` | `serverless` |  | `serverless` scales with the load. `provisioned` has a fixed size |
| `aurora.minCapacity` | `0.5` | `1` | Smallest serverless size in capacity units, 0 to 256. `0` allows pausing |
| `aurora.maxCapacity` | `4` | `16` | Largest serverless size in capacity units, 1 to 256 |
| `aurora.autoPauseSeconds` | `300` |  | Idle seconds before the database pauses, 300 to 86400. Only with a minimum capacity of `0` and no open connection |
| `aurora.instanceClass` | `r7g.large` |  | Instance class for `provisioned` |
| `aurora.readers` | `0` | `1` | Number of read copies that take over when the writer fails, 0 to 15 |
| `aurora.backupRetentionDays` | `7` | `14` | Days AWS keeps the automatic backups, 1 to 35 |
| `aurora.preferredBackupWindow` | Not set |  | Daily backup time in UTC, for example `03:00-04:00` |
| `aurora.preferredMaintenanceWindow` | Not set |  | Weekly maintenance time in UTC, for example `sun:05:00-sun:06:00` |
| `aurora.deletionProtection` | `false` | `true` | Stops anyone from deleting the database. Must be on in `prod` |
| `aurora.removal` | `snapshot` |  | What happens to the database when you delete the stack: `snapshot`, `retain` or `destroy` |
| `aurora.performanceInsights` | `false` | `true` | Turns on AWS Performance Insights |
| `aurora.monitoringIntervalSeconds` | `60` |  | Seconds between detailed system metrics: 0, 1, 5, 10, 15, 30 or 60. `0` turns them off |
| `aurora.iamAuthentication` | `true` |  | Allows sign-in to the database with AWS identities |
| `aurora.poolMax` | `10` |  | Database connections each task may open |

## Cache

The cache is Valkey, which is compatible with Redis.

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `valkey.engineVersion` | `8.2` |  | Valkey version |
| `valkey.nodeType` | `cache.t4g.micro` | `cache.t4g.medium` | Node size |
| `valkey.replicas` | `0` | `1` | Number of copies that can take over, 0 to 5 |
| `valkey.multiAz` | Not set |  | Spreads the copies over availability zones with automatic failover. Not set means on when copies exist |
| `valkey.snapshotRetentionDays` | `1` | `7` | Days AWS keeps the snapshots, 1 to 35 |
| `valkey.snapshotWindow` | Not set |  | Daily snapshot time in UTC, for example `03:00-04:00` |
| `valkey.maintenanceWindow` | Not set |  | Weekly maintenance time in UTC, for example `sun:05:00-sun:06:00` |
| `valkey.parameters` | `{}` |  | Extra Valkey parameters. `maxmemory-policy` stays `noeviction` |

## Secrets and Rotation

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `rotation.enabled` | `true` |  | Changes the database and cache passwords on a schedule |
| `rotation.databaseDays` | `30` |  | Days between changes of the database password, 1 to 365 |
| `rotation.cacheDays` | `30` |  | Days between changes of the cache passwords, 1 to 365 |
| `secrets.removal` | `destroy` | `retain` | What happens to the application secrets when you delete the stack: `destroy` or `retain`. Without the settings key, stored credentials cannot be read |

## File Storage

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `storage.versioned` | `true` |  | Keeps old versions of changed files |
| `storage.noncurrentVersionExpirationDays` | `30` | `90` | Days before an old version is deleted |
| `storage.logsExpirationDays` | `30` | `365` | Days before the stored access logs are deleted |
| `storage.removal` | `destroy` | `retain` | What happens to the files when you delete the stack: `destroy` or `retain` |
| `storage.extraCorsOrigins` | `[]` |  | More browser origins that may use the bucket |
| `storage.imgSrc` | `[]` |  | Origins the CSMS and the portal may load stored images from, at most 20. Amazon S3 needs none |

## Load Balancer

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `alb.idleTimeoutSeconds` | `600` |  | Seconds a connection may be silent before it closes, 60 to 4000. Keep it above the longest station ping interval plus 30 seconds |
| `alb.deletionProtection` | `false` | `true` | Stops anyone from deleting the load balancer. Must be on in `prod` |
| `alb.ocppPlainWs` | `false` |  | Accepts stations over `ws://` without encryption. Their passwords then cross the internet in clear text |

## Web Application Firewall

The limits count requests from one IP address in 5 minutes.

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `waf.enabled` | `false` | `true` | Turns on the firewall. Must be on in `prod` |
| `waf.rateLimitPer5Min` | `2000` |  | Requests to every host except the OCPP server |
| `waf.ocppRateLimitPer5Min` | `20000` |  | Requests to the OCPP server |
| `waf.authRateLimitPer5Min` | `50` |  | Sign-in requests |
| `waf.guestRateLimitPer5Min` | `100` |  | Guest charging requests |
| `waf.adyenWebhookRateLimitPer5Min` | `1000` |  | Webhook requests from Adyen and the payment terminal providers |
| `waf.stripeWebhookIps` | Stripe's published addresses |  | Addresses Stripe webhooks may come from |
| `waf.allowCountries` | `[US]` |  | Countries whose requests pass, as two-letter codes. An empty list allows all. The OCPP server is exempt |
| `waf.countRules` | `[NoUserAgent_HEADER, SizeRestrictions_BODY]` |  | AWS managed rules that only count matches and do not block |
| `waf.logRetentionDays` | `30` | `90` | Days CloudWatch keeps the firewall logs |

## Station Connections

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `ocppTls.enabled` | `false` |  | Opens a port for stations with client certificates, security profile 3 |
| `ocppTls.secretName` | Not set |  | AWS secret with the keys `cert`, `key` and `ca`. Required while the port is open |
| `ocppTls.port` | `8443` |  | Port for those stations |
| `ocppTls.hostname` | `ocpp-tls` |  | First part of the host name for those stations |
| `cssTls.enabled` | `false` |  | Gives the simulated stations a client certificate |
| `cssTls.secretName` | Not set |  | AWS secret with that certificate. Required while `cssTls.enabled` is on |
| `ocppConnectionAuth.maxConcurrent` | Not set |  | Station sign-ins that run at once, at most `aurora.poolMax`. Not set uses half of `aurora.poolMax` |
| `ocppConnectionAuth.maxQueued` | Not set |  | Station sign-ins that may wait. Not set uses 1000 |
| `ocppConnectionAuth.maxWaitMs` | Not set |  | Longest wait of a station sign-in in milliseconds. Not set uses 10000 |
| `ocppConnectionAuth.maxPendingPerIp` | Not set |  | Connections from one IP address that may wait for sign-in at the same time. Not set uses 50 |

## Services

Replace `<service>` with `api`, `ocpp`, `ocpi`, `csms`, `portal`, `worker`, `css`, `ocpiSim` or `ocpiCpoSim`. The three simulators run as one task only.

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `services.<service>.enabled` | `false` | See the table below | Runs the service |
| `services.<service>.imageTag` | Not set |  | Image version of this service only |
| `services.<service>.imageRepository` | Not set |  | Image name of this service only |
| `services.<service>.cpu` | `256` | See the table below | CPU units per task: 256, 512, 1024, 2048, 4096, 8192 or 16384. `1024` is 1 vCPU |
| `services.<service>.memoryMiB` | `512` | See the table below | Memory per task in MiB, 512 or more |
| `services.<service>.desiredCount` | `1` | See the table below | Number of tasks. With autoscaling it must equal the minimum |
| `services.<service>.autoscaling.min` | Not set | See the table below | Fewest tasks. Required with autoscaling |
| `services.<service>.autoscaling.max` | Not set | See the table below | Most tasks. Required with autoscaling |
| `services.<service>.autoscaling.cpuTargetPercent` | `70` |  | Average CPU use that autoscaling aims for, 10 to 95 percent |
| `services.<service>.autoscaling.memoryTargetPercent` | `85` |  | Average memory use that autoscaling aims for, 10 to 95 percent |
| `services.<service>.autoscaling.scaleInCooldownSeconds` | `120` | `600` (`ocpp`) | Seconds to wait before removing more tasks |
| `services.<service>.autoscaling.scaleOutCooldownSeconds` | `60` |  | Seconds to wait before adding more tasks |
| `services.<service>.capacity` | `FARGATE` |  | Must be `FARGATE` |
| `services.<service>.hostname` | Not set |  | First part of the public host name. Not set uses `api`, `ocpp`, `ocpi`, `csms` or `portal` |
| `services.<service>.deregistrationDelaySeconds` | `30` | `300` (`ocpp`) | Seconds the load balancer lets a stopping task finish its connections, 0 to 3600 |
| `services.<service>.stopTimeoutSeconds` | `30` | `120` (`ocpp`) | Seconds a task has to stop by itself, 2 to 120 |
| `services.<service>.stickinessSeconds` | `0` |  | Seconds a browser stays on the same task, 0 to 604800. `0` turns it off |
| `services.<service>.targetProtocol` | `HTTP` |  | Protocol between the load balancer and the task. The published images support only `HTTP` |
| `services.<service>.user` | Not set |  | Linux user of the container |
| `services.<service>.env` | `{}` |  | Extra environment variables. The stack refuses the ones it sets itself |
| `services.<service>.secrets` | `{}` |  | Extra environment variables from AWS secrets, as `<secret name>` or `<secret name>:<json key>` |

Sizes in `prod.yaml`:

| Service | Enabled | `cpu` | `memoryMiB` | Tasks | Autoscaling |
| --- | --- | --- | --- | --- | --- |
| `api` | Yes | 1024 | 2048 | 2 | 2-6 |
| `ocpp` | Yes | 1024 | 2048 | 2 | 2-6 |
| `ocpi` | Yes | 256 | 512 | 2 | 2-4 |
| `csms` | Yes | 256 | 512 | 2 | Off |
| `portal` | Yes | 256 | 512 | 2 | Off |
| `worker` | Yes | 1024 | 2048 | 1 | 1-4 |
| `css` | No |  |  |  |  |
| `ocpiSim` | No |  |  |  |  |
| `ocpiCpoSim` | No |  |  |  |  |

## Application

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `initialAdmin.email` | Required |  | Email address of the first admin user |
| `appSettings` | `{}` |  | Deployment settings written into the database at every deployment. [AWS Configuration](https://www.evtivity.com/docs/deployment/aws-config#settings-in-appsettings) lists them |
| `mobileAppLinks.iosAppIds` | Not set |  | iOS apps that open portal links: team ID, a dot and the bundle ID |
| `mobileAppLinks.androidAppLinks` | Not set |  | Android apps that open portal links: `packageName` and `sha256CertFingerprints` |
| `ocpi.countryCode` | `US` |  | Your OCPI country code, two letters |
| `ocpi.partyId` | `EVT` |  | Your OCPI party ID, at most three characters |
| `ocpi.businessName` | `EVtivity` |  | Company name shown to OCPI partners |

## Monitoring

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `monitoring.dashboard` | `true` |  | Creates the CloudWatch dashboards |
| `monitoring.alarms` | `true` |  | Creates the CloudWatch alarms |
| `monitoring.alarmEmail` | Not set |  | Email address that receives the alarms |
| `observability.enabled` | `false` | `true` | Runs Prometheus and Grafana |
| `observability.grafana.version` | `11.5.10` |  | Grafana version |
| `observability.grafana.hostname` | `grafana` |  | First part of the Grafana host name |
| `observability.grafana.allowedCidrs` | `[]` |  | IP ranges that may open Grafana. An empty list keeps it off the internet |
| `observability.grafana.cpu` | `256` |  | CPU units of the Grafana task |
| `observability.grafana.memoryMiB` | `512` |  | Memory of the Grafana task in MiB |
| `observability.grafana.capacity` | `FARGATE` |  | Must be `FARGATE` |
| `observability.prometheus.version` | `v3.15.1` |  | Prometheus version |
| `observability.prometheus.scrapeIntervalSeconds` | `60` |  | Seconds between metric reads, 10 or more |
| `observability.prometheus.cpu` | `256` |  | CPU units of the Prometheus task |
| `observability.prometheus.memoryMiB` | `512` |  | Memory of the Prometheus task in MiB |
| `observability.prometheus.capacity` | `FARGATE` |  | Must be `FARGATE` |

## Demo and Test Options

The config refuses demo data and the simulated options in `prod`.

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `seedDemo.enabled` | `false` |  | Creates demo data once |
| `seedDemo.revision` | `1` |  | Raise the number to run the demo data job again |
| `seedDemo.stationLimit` | `50` |  | Simulated stations that stay on, 0 to 2000 |
| `payments.allowSimulatedProvider` | `false` |  | Allows the test payment provider, which moves no money. Demo data needs it |
| `paymentTerminals.allowSimulatedProvider` | `false` |  | Allows the simulated payment terminal |
| `loadManagement.allowSimulatedEnergyAssets` | `false` |  | Allows simulated battery and solar readings |
| `octt.ocspResponder` | `false` |  | Runs the test certificate responder for conformance runs. Needs exactly one worker task |

## Turning Off a Protection in Production

The `prod` environment refuses to turn these protections off unless you write down a reason of at least 10 characters.

| Option | Default | In `prod.yaml` | Description |
| --- | --- | --- | --- |
| `overrides.waf.reason` | Not set |  | Reason for running without the firewall |
| `overrides.auroraDeletionProtection.reason` | Not set |  | Reason for a database without deletion protection |
| `overrides.albDeletionProtection.reason` | Not set |  | Reason for a load balancer without deletion protection |
| `overrides.ecsExecuteCommand.reason` | Not set |  | Reason for allowing a shell in containers |
