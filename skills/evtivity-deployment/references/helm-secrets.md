Generated from https://www.evtivity.com/docs/deployment/helm-secrets. Do not edit.

# Helm Secrets

Store the secrets of the chart and rotate the database and Redis credentials.

## Secrets

Two modes for managing sensitive values:

### Chart-Managed (Default)

Set `secrets.create: true` (default). The chart creates a Kubernetes Secret from values passed via `--set` flags. Never commit secrets to `values.yaml`.

Required keys:

| Key | Description |
|-----|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `REDIS_URL_API`, `REDIS_URL_OCPP`, `REDIS_URL_OCPI`, `REDIS_URL_WORKER`, `REDIS_URL_CSS` | Redis URL of each service's own ACL user (`ocpi` and `css` only when enabled) |
| `JWT_SECRET` | JWT signing key |
| `SETTINGS_ENCRYPTION_KEY` | AES-256 encryption key for settings |

```bash
helm install evtivity oci://ghcr.io/evtivity/charts/evtivity-csms --version 0.1.57 \
  --namespace evtivity --create-namespace \
  --set fullnameOverride=evtivity \
  --set dependencies.postgresHost="db.example.com" \
  --set dependencies.redisHost="redis.example.com" \
  --set secrets.databaseUrl="postgres://..." \
  --set secrets.redisUrls.api="redis://api:..." \
  --set secrets.redisUrls.ocpp="redis://ocpp:..." \
  --set secrets.redisUrls.worker="redis://worker:..." \
  --set secrets.jwtSecret="..." \
  --set secrets.settingsEncryptionKey="..." \
  --set initialAdmin.password="..."
```

Istio and the Gateway API CRDs must already be in the cluster: this command installs only the chart. `secrets.jwtSecret` and `secrets.settingsEncryptionKey` need at least 32 characters. The pages call the API under their own host, so `api.env.cookieDomain` stays empty. Only with routes of your own that lack `/v1` on the hosts of the pages, set it to the domain the hosts share. `fullnameOverride` gives the Services the short names that this page uses, such as `evtivity-api`. To install from a checkout, use the path of the folder in place of the package address and its version.

### External Secrets

Set `secrets.create: false` and `secrets.existingSecret: "my-evtivity-secrets"` to reference a pre-existing Secret created by Vault, Sealed Secrets, or ExternalSecrets. The Secret must contain the same keys: `DATABASE_URL`, `REDIS_URL_API`, `REDIS_URL_OCPP`, `REDIS_URL_OCPI`, `REDIS_URL_WORKER`, `REDIS_URL_CSS`, `JWT_SECRET`, `SETTINGS_ENCRYPTION_KEY`.

### Redis Access Control

Each service connects to Redis as its own ACL user. The chart's `redis/acl-rules.conf` lists the users and what each may do:

| User | Keys | Pub/sub channels |
|------|------|------------------|
| `api` | Response cache, rate limit counters, attestation nonces, SIM provider keys (`~sim:*`), BullMQ queues, payment process watch key (read only) | Core channels and the simulator channels |
| `ocpp` | Station connection registry, station sign-in counters, BullMQ queues | Core channels |
| `worker` | BullMQ queues, worker locks, payment process watch key, station connection registry (read only) | Core channels |
| `ocpi` | OCPI pull locks, OCPI CDR queue | `ocpp_commands`, `ocpp_command_results`, `csms_events`, `ocpi_push`, `ocpi_sync`, `ocpi_register` |
| `css` | None | `css_commands`, `css_command_results` |

No user may run admin or dangerous commands (`CONFIG`, `MODULE`, `FLUSHALL`, `KEYS`, `REPLICAOF`, `SHUTDOWN`, `ACL SETUSER` and the rest of the `@dangerous` category). `INFO` stays allowed because BullMQ reads it. A leaked simulator credential cannot command stations or read queued jobs. A leaked OCPI credential can still publish station commands, but it reads only the OCPI CDR queue. Neither can reconfigure Redis.

At each install and upgrade, a job applies the rules of the new release (`redisAcl.sync.enabled`, on by default). For an external Redis, name the Secret with its admin password in `redisAcl.admin.passwordSecret.name`. For a managed cache without `ACL SETUSER`, set `redisAcl.sync.enabled: false` and apply the new rules yourself before each upgrade.

The install script creates the users in the bundled Redis. For an external Redis (7 or later), create them before installing or upgrading. This prints one `ACL SETUSER` command per user. Replace each `CHANGE_ME_*` with a URL-safe password without commas:

```bash
awk '$1 == "user" { name = $2; $1 = $2 = ""; printf "ACL SETUSER %s reset on >CHANGE_ME_%s%s\n", name, toupper(name), $0 }' redis/acl-rules.conf
```

Run them with `redis-cli` as an admin user, persist them (`ACL SAVE` or `CONFIG REWRITE`), and set `secrets.redisUrls.<user>` to `redis://<user>:<password>@<host>:<port>`.

The chart refuses to render while `secrets.redisUrl` is set.

### Redis TLS

Off by default. With TLS on, the per-service passwords and all Redis traffic are encrypted between the pods and Redis. The bundled Redis does not need it with [Istio encryption](https://www.evtivity.com/docs/deployment/helm-traffic-protection), which covers the same traffic.

- **Bundled Redis:** run `REDIS_TLS=true ./scripts/install.sh` (or answer yes to the TLS prompt). On a running installation, add `KEEP_SETTINGS=false`. The script stores the Redis server certificate in the Secret `<release>-redis-tls`, starts Redis with TLS only, switches the service URLs to `rediss://`, and sets `redisTls.enabled` and `redisTls.caSecret`. By default it makes a private CA. With cert-manager, set `REDIS_TLS_ISSUER` (and `REDIS_TLS_ISSUER_KIND`, default `ClusterIssuer`) to a CA or self-signed issuer. A re-run keeps an existing certificate.
- **Chart values:** `redisTls.enabled: true` and `redisTls.caSecret` (key `redisTls.caKey`, default `ca.crt`) give every service the CA in `REDIS_TLS_CA_PEM`. The chart refuses to render while a service URL is not `rediss://`.
- **Managed Redis with a public certificate:** use `rediss://` URLs and leave `redisTls` off.

## Credential Rotation

Off by default. With `credentialRotation.enabled: true`, a CronJob rotates the PostgreSQL and Redis passwords of the services on a schedule, without downtime. It needs admin credentials for both servers, so you turn it on deliberately.

Each run works in five steps:

1. The job checks every connection and server setting. It changes nothing when a check fails.
2. It adds new credentials next to the old ones. The services log in to PostgreSQL as one of two alternating roles, `evtivity_app` and `evtivity_app_clone`, both members of `evtivity_app_group`. The idle role gets a new password. Each Redis service user gets a second password.
3. It writes the new URLs to the Secret `<fullname>-credentials` and restarts the api, ocpp, ocpi, worker, and css Deployments.
4. When every rollout completes, it waits `revokeDelaySeconds` for terminating pods, then removes the old credentials.
5. With `database.rotateOwner`, it also changes the owner password, which only the migrate and seed jobs use.

If a rollout does not finish within `rolloutTimeoutSeconds`, or the run fails before step 4, the old credentials stay valid and the pods keep running. The next run finishes the rollout before it rotates again. A failed run shows as a failed Job of the CronJob and logs `[rotation] failed: <reason>`. At the first run the services move from the owner role to `evtivity_app`, which holds data privileges only. Migrations still run as the owner.

Run one rotation now:

```bash
kubectl create job --from=cronjob/<fullname>-credential-rotation rotate-now -n <namespace>
```

### Credentials Secret

When you enable rotation, a `pre-install`/`pre-upgrade` hook copies `DATABASE_URL` and the `REDIS_URL_*` keys into the Secret `<fullname>-credentials` once. From then on this Secret is the source of truth: the services read their connections from it, the rotation job updates it, and later changes to `secrets.databaseUrl` or `secrets.redisUrls` are ignored. Helm never renders it, so an upgrade cannot restore a password the job has rotated away. `helm uninstall` keeps the Secret.

### Rotation Values

| Value | Default | Description |
|-------|---------|-------------|
| `credentialRotation.enabled` | `false` | Create the credentials Secret and the rotation CronJob |
| `credentialRotation.schedule` | `0 3 1 * *` | Cron schedule (03:00 on the 1st of each month) |
| `credentialRotation.timeZone` | `""` | IANA time zone of the schedule (empty: the controller's zone) |
| `credentialRotation.suspend` | `false` | Pause the schedule |
| `credentialRotation.rolloutTimeoutSeconds` | `900` | Time each Deployment has to finish its rollout |
| `credentialRotation.revokeDelaySeconds` | `120` | Wait after the rollouts before the old credentials are removed |
| `credentialRotation.database.enabled` | `true` | Rotate the PostgreSQL credentials |
| `credentialRotation.database.appUser` | `evtivity_app` | First alternating login role (the second is `<appUser>_clone`) |
| `credentialRotation.database.groupRole` | `evtivity_app_group` | Role that holds the application privileges |
| `credentialRotation.database.rotateOwner` | `true` | Also rotate the owner password |
| `credentialRotation.database.admin.user` | `postgres` | PostgreSQL admin user |
| `credentialRotation.database.admin.passwordSecret.name` | `""` | Secret with the admin password (required) |
| `credentialRotation.database.admin.passwordSecret.key` | `postgres-password` | Key of the admin password |
| `credentialRotation.redis.enabled` | `true` | Rotate the Redis ACL user passwords |
| `credentialRotation.redis.admin.user` | `default` | Redis admin user |
| `credentialRotation.redis.admin.passwordSecret.name` | `""` | Secret with the admin password (required) |
| `credentialRotation.redis.admin.passwordSecret.key` | `redis-password` | Key of the admin password |
| `credentialRotation.redis.aclFile.kind` | `Secret` | `Secret` or `ConfigMap` that holds the ACL file Redis loads at start |
| `credentialRotation.redis.aclFile.name` | `""` | Its name (required for the bundled Redis) |
| `credentialRotation.redis.aclFile.key` | `users.acl` | Its key |

The admin passwords are not rotated. `CREDENTIAL_ROTATION=true ./scripts/install.sh` turns rotation on for the bundled PostgreSQL and Redis and sets the admin Secrets and the Redis ACL file. On a running installation, add `KEEP_SETTINGS=false`.

### External Databases

- **PostgreSQL:** the admin user needs superuser, or `CREATEROLE` with `ADMIN` on the group role (`evtivity_app_group`). On Amazon RDS, use the master user. Store its password in a Secret and set `credentialRotation.database.admin.*`.
- **Redis:** rotation needs a single primary, because ACL changes do not replicate. The job refuses replicas, Sentinel, and cluster setups. The admin user needs `ACL SETUSER`, `ACL GETUSER`, `ACL SAVE`, `CONFIG GET`, and `INFO`. The rotated passwords must survive a restart: either Redis loads a writable `aclfile` (the job runs `ACL SAVE`), or you set `credentialRotation.redis.aclFile` to the Secret or ConfigMap Redis loads at start.
- **Managed caches** that manage users through their own API (ElastiCache, Memorystore, Azure Cache): set `credentialRotation.redis.enabled: false`.
- **Another rotation system** (Vault, External Secrets, a cloud secret manager): leave `credentialRotation.enabled: false` and let that system update `secrets.existingSecret`.

### Turning Rotation Off

Copy the current credentials back into your values first: `secrets.databaseUrl` from `MIGRATE_DATABASE_URL` and each `secrets.redisUrls.<service>` from `REDIS_URL_<SERVICE>` of `<fullname>-credentials`. Then upgrade with `credentialRotation.enabled=false` and delete the Secret.
