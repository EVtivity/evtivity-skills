Generated from https://www.evtivity.com/docs/deployment/helm-options. Do not edit.

# Helm Options

Every option of the Helm chart, with its default.

This page lists every option of the chart's `values.yaml` in version 0.1.57. Set them in your own values file or with `--set`. [Helm Values](https://www.evtivity.com/docs/deployment/helm-values) explains the ones most installs change.

## Names and Images

| Option | Default | Description |
| --- | --- | --- |
| `nameOverride` | Empty | Replaces the chart name in resource names |
| `fullnameOverride` | Empty | Replaces the whole prefix of every resource name |
| `image.registry` | `ghcr.io/evtivity/evtivity-csms` | Registry and path of the EVtivity images |
| `image.tag` | Empty | Image version of every service. Empty uses the chart's app version |
| `image.pullPolicy` | `IfNotPresent` | Kubernetes image pull policy |
| `image.pullSecrets` | `[]` | Pull secrets for a private registry, as a list of `name` entries |

## Options of Every Service

Replace `<service>` with `api`, `worker`, `ocpp`, `ocpi`, `csms`, `portal`, `css`, `ocpiSim` or `ocpiCpoSim`. The next section lists the defaults.

| Option | Default | Description |
| --- | --- | --- |
| `<service>.enabled` | See the next section | Installs the service |
| `<service>.replicaCount` | `1` | Number of pods while autoscaling is off |
| `<service>.port` | See the next section | Port of the service. `worker` and `css` have none |
| `<service>.image.repository` | Empty | Full image name that replaces `image.registry` and the service name. Also for `migrate` |
| `<service>.image.tag` | Empty | Image version of this service only. Also for `migrate` |
| `<service>.resources.requests` | See the next section | CPU and memory Kubernetes reserves for each pod |
| `<service>.resources.limits` | See the next section | Highest CPU and memory of each pod |
| `<service>.nodeSelector` | `{}` | Node labels a pod needs to be scheduled |
| `<service>.tolerations` | `[]` | Node taints the pods accept |
| `<service>.affinity` | `{}` | Kubernetes affinity rules of the pods |
| `<service>.podAnnotations` | `{}` | Annotations added to the pods |
| `<service>.autoscaling.enabled` | `false` | Turns on the horizontal pod autoscaler. Only for `api`, `ocpp` and `worker` |
| `<service>.autoscaling.minReplicas` | `1` | Fewest pods with autoscaling |
| `<service>.autoscaling.maxReplicas` | See the next section | Most pods with autoscaling |
| `<service>.autoscaling.targetCPUUtilization` | `70` | Average CPU use, in percent of the CPU request, that autoscaling aims for |

## Defaults by Service

| Service | Enabled | Pods | Port | CPU request / limit | Memory request / limit | Autoscaling |
| --- | --- | --- | --- | --- | --- | --- |
| `api` | Yes | 1 | `7102` | `100m` / `500m` | `512Mi` / `2Gi` | 1 to 5 pods at 70% CPU, off |
| `worker` | Yes | 1 |  | `500m` / `1` | `1Gi` / `2Gi` | 1 to 4 pods at 70% CPU, off |
| `ocpp` | Yes | 1 | `7103` | `200m` / `1` | `1Gi` / `4Gi` | 1 to 5 pods at 70% CPU, off |
| `ocpi` | No | 1 | `7104` | `100m` / `500m` | `256Mi` / `1Gi` |  |
| `csms` | Yes | 1 | `7100` | `100m` / `500m` | `512Mi` / `1Gi` |  |
| `portal` | Yes | 1 | `7101` | `100m` / `500m` | `512Mi` / `1Gi` |  |
| `css` | No | 1 |  | `100m` / `500m` | `512Mi` / `1Gi` |  |
| `ocpiSim` | No | 1 | `7105` | `50m` / `200m` | `64Mi` / `128Mi` |  |
| `ocpiCpoSim` | No | 1 | `7106` | `50m` / `200m` | `64Mi` / `128Mi` |  |
| `migrate` |  |  |  | `100m` / `500m` | `256Mi` / `512Mi` |  |

## Monitoring Components

Replace `<component>` with `prometheus`, `grafana`, `loki` or `alloy`. Alloy keeps no data, so it has no storage or retention.

| Option | Default | Description |
| --- | --- | --- |
| `monitoring.enabled` | `false` | Installs Prometheus and Grafana |
| `monitoring.loki.enabled` | `false` | Installs Loki, which stores the logs |
| `monitoring.alloy.enabled` | `false` | Installs Alloy, which sends the pod logs to Loki |
| `monitoring.grafana.adminPassword` | Empty | Grafana admin password. Required while monitoring is on |
| `monitoring.prometheus.retention` | `15d` | How long Prometheus keeps metrics |
| `monitoring.loki.retention` | `168h` | How long Loki keeps logs |
| `monitoring.prometheus.scrapeInterval` | `60s` | How often Prometheus reads the metrics |
| `monitoring.<component>.image.repository` | See the table below | Image name of the component |
| `monitoring.<component>.image.tag` | See the table below | Image version of the component |
| `monitoring.<component>.resources.requests` | See the table below | CPU and memory Kubernetes reserves for the component |
| `monitoring.<component>.resources.limits` | See the table below | Highest CPU and memory of the component |
| `monitoring.<component>.storage.size` | See the table below | Size of the component's volume |

| Component | Image | CPU request / limit | Memory request / limit | Volume |
| --- | --- | --- | --- | --- |
| `prometheus` | `prom/prometheus:v3.15.1` | `100m` / `500m` | `256Mi` / `512Mi` | `10Gi` |
| `grafana` | `grafana/grafana:11.5.10` | `100m` / `500m` | `128Mi` / `256Mi` | `5Gi` |
| `loki` | `grafana/loki:3.4.6` | `100m` / `500m` | `256Mi` / `512Mi` | `10Gi` |
| `alloy` | `grafana/alloy:v1.8.3` | `50m` / `250m` | `128Mi` / `256Mi` |  |

## API

| Option | Default | Description |
| --- | --- | --- |
| `api.env.logLevel` | `info` | Log level of every service. The OCPP and OCPI servers can have their own |
| `api.env.nodeEnv` | `production` | Must stay `production`. The chart refuses any other value |
| `api.env.corsOrigin` | Empty | Allowed browser origins, comma-separated. Used only when no gateway route serves the CSMS or the portal |
| `api.env.rateLimitMax` | `3000` | API requests one client may send per window |
| `api.env.rateLimitWindow` | `1 minute` | Length of that window |
| `api.env.authRateLimitMax` | `30` | Sign-in requests one client may send per window |
| `api.env.authRateLimitWindow` | `1 minute` | Length of the sign-in window |
| `api.env.fleetInvitationAddressDailyLimit` | `5` | Fleet invitations to one email address per fleet in 24 hours, 1 to 100 |
| `api.env.fleetInvitationUserHourlyLimit` | `20` | Fleet invitations one user may send per hour, 1 to 10000 |
| `api.env.fleetInvitationFleetDailyLimit` | `100` | Invitations of one fleet in 24 hours, 1 to 100000 |
| `api.env.metricsPort` | `9091` | Port of the API's Prometheus metrics |
| `api.env.cookieDomain` | Empty | Domain of the sign-in cookies, to share them across subdomains |
| `api.env.trustProxy` | Empty | IP addresses or CIDRs of the proxies in front of the API and OCPI server, comma-separated. Required behind an HTTPS gateway or a gateway the chart does not create |
| `api.env.webauthnRpId` | Empty | Domain that passkeys belong to. Empty uses the host of the CSMS or the portal |
| `api.env.recaptchaDisabled` | `false` | Turns reCAPTCHA off when it refuses every sign-in, whatever the settings say. Correct the keys, then set it back |
| `api.env.stationTlsUrl` | Empty | Public `wss://` address for security profiles 2 and 3, without the station ID. Empty uses the OCPP route when the gateway serves HTTPS |
| `api.env.internalUrl` | Empty | Address other pods use to reach the API. Empty uses the API service of the release |

## OCPP Server

| Option | Default | Description |
| --- | --- | --- |
| `ocpp.healthPort` | `8081` | Port of the health check |
| `ocpp.tls.enabled` | `false` | Opens a TLS port for stations through its own load balancer. Security profile 3 needs it |
| `ocpp.tls.port` | `8443` | Port of that listener |
| `ocpp.tls.certSecret` | Empty | TLS Secret with `tls.crt`, `tls.key` and `ca.crt`. Required while TLS is on |
| `ocpp.tls.serviceAnnotations` | `{}` | Annotations of the TLS load balancer, for example for an AWS network load balancer |
| `ocpp.env.logLevel` | Empty | Log level of the OCPP server. When not set, it uses `api.env.logLevel` |
| `ocpp.env.maxConnectionsPerIp` | `2500` | Station connections allowed from one IP address |
| `ocpp.env.maxMessagesPerIpPerSecond` | `5000` | OCPP messages allowed per second from one IP address |
| `ocpp.env.maxPendingAuthPerIp` | `50` | Connections from one IP address that may wait for sign-in at the same time |
| `ocpp.env.authMaxConcurrent` | Empty | Station sign-ins that run at once. Empty uses half of the database connections |
| `ocpp.env.authMaxQueued` | Empty | Station sign-ins that may wait. Empty uses 1000. Above it the station gets a 503 reply and tries again |
| `ocpp.env.authMaxWaitMs` | Empty | Longest wait of a station sign-in in milliseconds. Empty uses 10000 |
| `ocpp.env.trustedProxyCidrs` | Empty | CIDRs of the proxies in front of the OCPP server, comma-separated. Set it behind a gateway, or every station counts as the gateway's address |
| `ocpp.env.internalUrl` | Empty | Address other pods use to reach the OCPP server. Empty uses the OCPP service of the release |
| `ocpp.env.wsCompression` | `true` | Compresses WebSocket messages for stations that support it |

## OCPI Server and Worker

| Option | Default | Description |
| --- | --- | --- |
| `ocpi.env.logLevel` | Empty | Log level of the OCPI server. When not set, it uses `api.env.logLevel` |
| `ocpi.env.baseUrl` | Empty | Public address of the OCPI server that partners call |
| `ocpi.env.countryCode` | `US` | Your OCPI country code, two letters |
| `ocpi.env.partyId` | `EVT` | Your OCPI party ID |
| `ocpi.env.businessName` | `EVtivity` | Company name shown to OCPI partners |
| `ocpi.env.website` | Empty | Company website shown to OCPI partners |
| `worker.env.octtOcspResponderUrl` | Empty | Address of the test certificate responder for conformance runs. Needs exactly one worker pod. Empty skips the OCSP tests |
| `worker.env.metricsPort` | `9092` | Port of the worker's Prometheus metrics, open only while monitoring is on |

## Gateway and Service Mesh

| Option | Default | Description |
| --- | --- | --- |
| `gatewayAPI.enabled` | `true` | Creates the gateway and the routes |
| `gatewayAPI.domain` | `evtivity.local` | Domain of the web addresses: `csms.`, `portal.`, `api.`, `ocpp.` and `ocpi.` before it |
| `gatewayAPI.hosts` | `{}` | Full host names in place of the ones made from the domain, by service, for example `csms` |
| `gatewayAPI.tls.secretName` | Empty | TLS Secret with the certificate of the hosts. Set: HTTPS on port 443, and port 80 only redirects. Empty: HTTP, for tests |
| `gatewayAPI.tls.ocppSecretName` | Empty | Another certificate for the OCPP host. Stations refuse a wildcard certificate by default |
| `gatewayAPI.ocppHttpHosts` | `[]` | Hosts where stations may connect without TLS while the gateway serves HTTPS, for example `ocpp` |
| `gatewayAPI.gateway.create` | `true` | Creates a gateway. Off uses the existing one in `gatewayAPI.parentRefs` |
| `gatewayAPI.gateway.gatewayClassName` | `istio` | Gateway implementation, for example `istio` |
| `gatewayAPI.gateway.annotations` | `{}` | Annotations of the gateway |
| `gatewayAPI.gateway.listeners` | `[]` | Your own listeners: name, host name, port, protocol and TLS certificate. Empty makes them from the domain and the certificate. Excludes `gatewayAPI.tls.secretName` |
| `gatewayAPI.parentRefs` | `[]` | Existing gateway the routes attach to. Required when the chart creates none |
| `gatewayAPI.annotations` | `{}` | Annotations of every route |
| `gatewayAPI.routes` | See `values.yaml` | Host names, and the path and service of each |
| `istio.enabled` | `false` | Istio is the gateway |
| `istio.peerAuthentication.mode` | `STRICT` | Only with `istio.mesh: ambient`. `STRICT` refuses unencrypted connections and unknown callers. `PERMISSIVE` refuses nothing, the step in between when you turn the encryption on or off |
| `istio.mesh` | `none` | `ambient` encrypts the traffic between the services and lets each one accept only the callers it needs. `none` does neither |
| `istio.externalTrafficPolicy` | Empty | Traffic policy of the Istio load balancer. `Local` keeps the real IP address of the client. Empty leaves it as it is |
| `istio.keepEarlierRules` | `false` | Only with `istio.mesh: none`. Keeps the rules for pods that you put into an Istio mesh yourself. Needed for `helm template` and Argo CD |
| `networkPolicy.enabled` | `false` | Lets each service accept only the callers it needs, with Envoy Gateway. The cluster network must enforce network policies |
| `networkPolicy.gatewayFrom` | `[]` | Where the gateway connects from, as network policy peers. Empty: the pods of Envoy Gateway |
| `storage.imgSrc` | Empty | Origins the CSMS and the portal may load stored images from, separated by spaces. Amazon S3 needs none |

## Secrets, Database and Redis

| Option | Default | Description |
| --- | --- | --- |
| `secrets.create` | `true` | Creates a Secret from the values below |
| `secrets.existingSecret` | Empty | Name of your own Secret, used when `secrets.create` is off |
| `secrets.databaseUrl` | Empty | PostgreSQL connection string |
| `secrets.redisUrls.<service>` | Empty | Redis address of `api`, `ocpp`, `ocpi`, `worker` or `css`, each with its own user. Required for every enabled service |
| `secrets.jwtSecret` | Empty | Key that signs the login tokens |
| `secrets.settingsEncryptionKey` | Empty | Key that encrypts the credentials stored in the database |
| `dependencies.postgresHost` | Empty | Host name of PostgreSQL that the pods wait for |
| `dependencies.postgresPort` | `5432` | Port of PostgreSQL |
| `dependencies.postgresPoolMax` | `10` | Database connections each pod may open. Keep the sum of all pods below the PostgreSQL `max_connections` |
| `dependencies.redisHost` | Empty | Host name of Redis that the pods wait for |
| `dependencies.redisPort` | `6379` | Port of Redis |
| `redisTls.enabled` | `false` | Trusts a private certificate authority for Redis. Every Redis address must then start with `rediss://` |
| `redisTls.caSecret` | Empty | Secret with that authority's certificate |
| `redisTls.caKey` | `ca.crt` | Key of the certificate in the Secret |
| `redisAcl.sync.enabled` | `true` | Updates the permissions of the Redis users at every install and upgrade |
| `redisAcl.admin.user` | `default` | Redis admin user for that update |
| `redisAcl.admin.passwordSecret.name` | Empty | Secret with the admin password. Empty uses the bundled Redis |
| `redisAcl.admin.passwordSecret.key` | `redis-password` | Key of the admin password |
| `redisAcl.aclFile.kind` | `Secret` | `Secret` or `ConfigMap` with the user file Redis loads at start |
| `redisAcl.aclFile.name` | Empty | Name of that object. Empty uses the bundled Redis |
| `redisAcl.aclFile.key` | `users.acl` | Key of the user file |

## Credential Rotation

| Option | Default | Description |
| --- | --- | --- |
| `credentialRotation.enabled` | `false` | Create the credentials Secret and the rotation CronJob |
| `credentialRotation.schedule` | `0 3 1 * *` | Cron schedule (03:00 on the 1st of each month) |
| `credentialRotation.timeZone` | Empty | IANA time zone of the schedule (empty: the controller's zone) |
| `credentialRotation.suspend` | `false` | Pause the schedule |
| `credentialRotation.rolloutTimeoutSeconds` | `900` | Time each Deployment has to finish its rollout |
| `credentialRotation.revokeDelaySeconds` | `120` | Wait after the rollouts before the old credentials are removed |
| `credentialRotation.database.enabled` | `true` | Rotate the PostgreSQL credentials |
| `credentialRotation.database.appUser` | `evtivity_app` | First alternating login role (the second is `<appUser>_clone`) |
| `credentialRotation.database.groupRole` | `evtivity_app_group` | Role that holds the application privileges |
| `credentialRotation.database.rotateOwner` | `true` | Also rotate the owner password |
| `credentialRotation.database.admin.user` | `postgres` | PostgreSQL admin user |
| `credentialRotation.database.admin.passwordSecret.name` | Empty | Secret with the admin password (required) |
| `credentialRotation.database.admin.passwordSecret.key` | `postgres-password` | Key of the admin password |
| `credentialRotation.redis.enabled` | `true` | Rotate the Redis ACL user passwords |
| `credentialRotation.redis.admin.user` | `default` | Redis admin user |
| `credentialRotation.redis.admin.passwordSecret.name` | Empty | Secret with the admin password (required) |
| `credentialRotation.redis.admin.passwordSecret.key` | `redis-password` | Key of the admin password |
| `credentialRotation.redis.aclFile.kind` | `Secret` | `Secret` or `ConfigMap` that holds the ACL file Redis loads at start |
| `credentialRotation.redis.aclFile.name` | Empty | Its name (required for the bundled Redis) |
| `credentialRotation.redis.aclFile.key` | `users.acl` | Its key |
| `credentialRotation.resources.requests` | `50m CPU, 128Mi` | CPU and memory Kubernetes reserves for the rotation job |
| `credentialRotation.resources.limits` | `500m CPU, 256Mi` | Highest CPU and memory of the rotation job |
| `credentialRotation.nodeSelector` | `{}` | Node labels the job needs to be scheduled |
| `credentialRotation.tolerations` | `[]` | Node taints the job accepts |
| `credentialRotation.affinity` | `{}` | Kubernetes affinity rules of the job |

## First Admin and Demo Data

| Option | Default | Description |
| --- | --- | --- |
| `initialAdmin.enabled` | `true` | Creates an admin user at the first install |
| `initialAdmin.email` | `admin@evtivity.local` | Email address of that user |
| `initialAdmin.password` | Empty | First password. Required while `initialAdmin.enabled` is on. The user changes it at the first sign-in |
| `seedDemo.enabled` | `false` | Creates demo data. Not for production |
| `seedDemo.confirmed` | `false` | Second confirmation that demo data requires |
| `payments.allowSimulatedProvider` | `false` | Allows the test payment provider, which moves no money. Demo data needs it. Keep it off in production |
| `paymentTerminals.allowSimulatedProvider` | `false` | Allows the simulated payment terminal. Keep it off in production |
| `loadManagement.allowSimulatedEnergyAssets` | `false` | Allows simulated battery and solar readings. Keep it off in production |

## Simulators

| Option | Default | Description |
| --- | --- | --- |
| `css.healthPort` | `8082` | Port of the station simulator's health check |
| `css.env.mode` | `standby` | `standby` waits for your actions, `chaos` acts at random |
| `css.env.actionIntervalMs` | `1000` | Milliseconds between simulated actions |
| `css.env.stationPassword` | `password` | Password the simulated stations connect with |
| `css.env.stationLimit` | `0` | Most stations that `chaos` acts on. `0` means all |
| `css.env.tlsRejectUnauthorized` | `false` | Refuses servers with a certificate the simulator does not trust |
| `css.env.fileTransferAllowedHosts` | Empty | Private hosts the stations may exchange log and firmware files with, comma-separated |
| `css.env.sftpHostKeySha256` | Empty | SHA-256 fingerprint of the SFTP server the stations trust |
| `css.tls.enabled` | `false` | Gives the simulated stations client certificates for security profile 3 |
| `css.tls.certSecret` | Empty | Secret with `client.pem`, `client-key.pem` and `ca.pem` |
| `ocpiSim.env.role` | `emsp` | OCPI role of the first simulator |
| `ocpiSim.env.baseUrl` | Empty | Address the simulator gives its partner. Empty uses its service in the cluster |
| `ocpiSim.env.countryCode` | `NL` | Its OCPI country code |
| `ocpiSim.env.partyId` | `SIM` | Its OCPI party ID |
| `ocpiSim.env.name` | `OCPI Simulator` | Its display name |
| `ocpiCpoSim.env.role` | `cpo` | OCPI role of the second simulator |
| `ocpiCpoSim.env.baseUrl` | Empty | Address the simulator gives its partner. Empty uses its service in the cluster |
| `ocpiCpoSim.env.countryCode` | `DE` | Its OCPI country code |
| `ocpiCpoSim.env.partyId` | `CPO` | Its OCPI party ID |
| `ocpiCpoSim.env.name` | `OCPI CPO Simulator` | Its display name |
| `ocpiCpoSim.env.autoSession` | `true` | Creates charging sessions by itself |
| `ocpiCpoSim.env.sessionInterval` | `60` | Seconds between those sessions |
| `ocpiCpoSim.env.sessionDuration` | `30` | Length of each session in seconds |

## Settings Written to the Database

Every install and upgrade writes these values into the database. An empty value keeps what is stored.

| Option | Default | Description |
| --- | --- | --- |
| `appSettings.system.updateCheckEnabled` | Empty | Checks once a day for a new EVtivity release |
| `appSettings.notifications.webhookAllowedPrivateHosts` | `[]` | Private hosts that notification webhooks may reach, at most 20 |
| `appSettings.guest.startsPerIpPerHour` | Empty | Guest charging starts per IP address and hour, 0 to 10000. `0` means no limit |
| `appSettings.guest.declinesPerIpPerHour` | Empty | Declined guest credit cards per IP address and hour, 0 to 10000. `0` means no limit |
| `appSettings.mobile.attestation.enabled` | `false` | Checks that requests come from your genuine mobile app |
| `appSettings.mobile.attestation.iosTeamId` | Empty | Apple team ID of the app |
| `appSettings.mobile.attestation.iosBundleId` | Empty | iOS bundle ID of the app |
| `appSettings.mobile.attestation.iosEnvironment` | `development` | Apple App Attest environment: `development` or `production` |
| `appSettings.mobile.attestation.androidCloudProjectNumber` | Empty | Google Cloud project number of the app |
| `appSettings.mobile.attestation.androidPackageName` | Empty | Android package name of the app |
| `appSettings.mobile.attestation.androidServiceAccount` | Empty | Google service account key in JSON. A secret: pass it with `--set-file` |
| `appSettings.mobile.app.urlSchemes` | `[evtivity]` | URL schemes of your app builds, for the return from 3D Secure |
| `appSettings.mobile.app.androidPackageNames` | `[com.evtivity.driver]` | Android package names of your app builds, for the return from 3D Secure |
| `appSettings.mobile.app.iosAppIds` | `[]` | iOS apps that open portal links: team ID, a dot and the bundle ID |
| `appSettings.mobile.app.androidAppLinks` | `[]` | Android apps that open portal links: `packageName` and `sha256CertFingerprints` |
| `appSettings.s3.bucket` | Empty | Bucket for stored files |
| `appSettings.s3.region` | Empty | Region of the bucket |
| `appSettings.s3.provider` | Empty | `s3`, `s3-compatible` or `r2` |
| `appSettings.s3.endpoint` | Empty | Address of an S3-compatible provider or Cloudflare R2 |
| `appSettings.s3.forcePathStyle` | Empty | Puts the bucket name in the path. Only for `s3-compatible` |
| `appSettings.s3.allowedPrivateHosts` | `[]` | Private hosts the endpoint may name, at most 20. Only for `s3-compatible` |

## Credentials Written to the Database

The database stores these encrypted. Pass them with `--set`, never in a values file you commit.

| Option | Default | Description |
| --- | --- | --- |
| `appSettings.sensitive.existingSecret` | Empty | Your own Secret with the key `sensitive-settings.json`, used instead of the values below |
| `appSettings.sensitive.smtpPassword` | Empty | Password of the mail server |
| `appSettings.sensitive.ftpPassword` | Empty | Password of the FTP server |
| `appSettings.sensitive.twilioAuthToken` | Empty | Twilio auth token for SMS |
| `appSettings.sensitive.s3AccessKeyId` | Empty | Access key ID of the storage bucket |
| `appSettings.sensitive.s3SecretAccessKey` | Empty | Secret access key of the storage bucket |
| `appSettings.sensitive.stripeSecretKey` | Empty | Stripe secret key |
| `appSettings.sensitive.stripeWebhookSecret` | Empty | Signing secret of the Stripe platform webhook |
| `appSettings.sensitive.stripeConnectWebhookSecret` | Empty | Signing secret of the Stripe Connect webhook |
| `appSettings.sensitive.adyenApiKey` | Empty | Adyen API key |
| `appSettings.sensitive.adyenHmacKey` | Empty | HMAC key of the Adyen webhook, in hex |
| `appSettings.sensitive.adyenHmacKeyPrevious` | Empty | Previous HMAC key, accepted while you change keys |
| `appSettings.sensitive.adyenWebhookPassword` | Empty | Password of the Adyen webhook |
| `appSettings.sensitive.recaptchaSecretKey` | Empty | reCAPTCHA secret key |
| `appSettings.sensitive.googleMapsApiKey` | Empty | Google Maps API key |
| `appSettings.sensitive.pncHubjectClientSecret` | Empty | Hubject client secret for Plug and Charge |
| `appSettings.sensitive.aiAnthropicApiKey` | Empty | Anthropic API key for the AI features |
| `appSettings.sensitive.aiOpenaiApiKey` | Empty | OpenAI API key for the AI features |
| `appSettings.sensitive.aiGeminiApiKey` | Empty | Gemini API key for the AI features |
| `appSettings.sensitive.aiDeepseekApiKey` | Empty | DeepSeek API key for the AI features |
