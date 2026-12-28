Generated from https://www.evtivity.com/docs/deployment/helm-values. Do not edit.

# Helm Values

The values of the chart and the environment variables they set.

## ConfigMap

Non-sensitive environment variables are stored in a shared ConfigMap that the API, OCPP, OCPI, worker and simulator read. The most used ones:

| Variable | Source | Description |
|----------|--------|-------------|
| `NODE_ENV` | `api.env.nodeEnv` | Node environment |
| `LOG_LEVEL` | `api.env.logLevel` | Log verbosity |
| `CORS_ORIGIN` | Auto-derived from routes | Allowed origins |
| `API_PORT` | `api.port` | API listen port |
| `RATE_LIMIT_MAX` | `api.env.rateLimitMax` | Rate limit ceiling |
| `RATE_LIMIT_WINDOW` | `api.env.rateLimitWindow` | Rate limit window |
| `FLEET_INVITATION_ADDRESS_DAILY_LIMIT` | `api.env.fleetInvitationAddressDailyLimit` | Fleet invitations per address and fleet per day |
| `FLEET_INVITATION_USER_HOURLY_LIMIT` | `api.env.fleetInvitationUserHourlyLimit` | Fleet invitations per user per hour |
| `FLEET_INVITATION_FLEET_DAILY_LIMIT` | `api.env.fleetInvitationFleetDailyLimit` | Fleet invitations per fleet per day |
| `OCPI_COUNTRY_CODE` | `ocpi.env.countryCode` | OCPI country code |
| `OCPI_PARTY_ID` | `ocpi.env.partyId` | OCPI party ID |
| `TRUST_PROXY` | `api.env.trustProxy` | Proxy IPs or CIDRs whose `X-Forwarded-For` the API and OCPI trust (empty by default) |
| `RECAPTCHA_DISABLED` | `api.env.recaptchaDisabled` | `true` switches reCAPTCHA off when it refuses every sign-in (default `false`). See [Set Up reCAPTCHA](https://www.evtivity.com/docs/configuration/recaptcha#get-back-in-when-nobody-can-sign-in) |
| `WEBAUTHN_RP_ID` | `api.env.webauthnRpId` | Passkey relying party ID, rendered only when set (empty by default) |

`CORS_ORIGIN` is automatically derived from gateway route hostnames. No manual configuration needed.

`api.env.trustProxy` applies to the API and the OCPI server. Set it to the addresses or CIDR ranges of your gateway or load balancer pods, for example `10.0.0.0/8`. Rate limits, the guest charging limits per IP address, and audit and access logs then see the real client address. Empty trusts no proxy, and the guest charging limits per IP address are then off. A hop count or `true` is refused when the chart renders. An entry that trusts every address is refused too: a `/0` range, or an IPv6 range that holds every IPv4-mapped address, such as `::ffff:0.0.0.0/96`. Behind a gateway with an HTTPS listener, or a Gateway the chart does not create, the chart refuses to render while it is empty: without it sign-in cookies get no Secure flag.

## Runtime Config

The CSMS and Portal frontends need the API URL at runtime. The host names of an installation are not known when the Docker image is built, so the image cannot hold the URL.

Each frontend's nginx ConfigMap serves a `/runtime-config.js` endpoint that returns:

```javascript
window.__RUNTIME_CONFIG__ = {
  apiUrl: "http://csms.evtivity.local",
  portalUrl: "http://portal.evtivity.local",
  csmsUrl: "http://csms.evtivity.local",
  ocppUrl: "ws://ocpp.evtivity.local"
};
```

Values are derived automatically from the gateway configuration. `apiUrl` is the host of the page itself, because the API answers there under `/v1`. The dashboard and the portal pods restart by themselves when a host name changes. No separate values key is needed. The frontend `config.ts` module reads `window.__RUNTIME_CONFIG__` with fallbacks to `VITE_*` env vars for local development.

## Storage Image Origins

The CSMS and portal nginx ConfigMaps hold the Content Security Policy of both frontends. It allows images from Amazon S3 (`https://*.amazonaws.com`). With an S3-compatible storage provider (MinIO or Wasabi) or Cloudflare R2, set `storage.imgSrc` to the origins stored images load from. The chart adds them to the `img-src` of both frontends.

- Space-separated origins, each `scheme://host[:port]`, with an optional `*.` wildcard, for example `https://s3.example.com https://*.example.net`.
- The chart fails to render on any other value, such as a path, a quote, or a semicolon.
- With path-style requests off, images load from `<bucket>.<endpoint host>`, so list that origin.
- Empty by default. Amazon S3 needs nothing here.

```yaml
storage:
  imgSrc: "https://s3.example.com"
```

After a change on a running installation, restart both frontends:

```bash
kubectl rollout restart deployment evtivity-csms evtivity-portal -n evtivity
```

See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

## Image Resolution

Images are resolved from three levels:

```yaml
image:
  registry: ghcr.io/evtivity/evtivity-csms   # Base registry for all services
  tag: ""                       # Defaults to Chart.appVersion
  pullPolicy: IfNotPresent

api:
  image:
    repository: ""              # Per-service override
    tag: ""                     # Per-service tag override
```

Full image reference: `{registry}/{component}:{tag}`. Example: `ghcr.io/evtivity/evtivity-csms/api:0.1.18`.

## Values Reference

[Helm Options](https://www.evtivity.com/docs/deployment/helm-options) lists every option with its default.

Key sections in `values.yaml`:

| Section | Description |
|---------|-------------|
| `image.*` | Global registry, tag, pull policy, pull secrets |
| `api.*` | API service config, resources, autoscaling, rate limits |
| `ocpp.*` | OCPP service config, TLS settings, connection limits |
| `ocpi.*` | OCPI service config, country/party settings |
| `csms.*` | CSMS frontend resources |
| `portal.*` | Portal frontend resources |
| `css.*` | Simulator config, TLS client certs, file transfer hosts (`css.env.fileTransferAllowedHosts`) and SFTP host key (`css.env.sftpHostKeySha256`) |
| `worker.*` | Background job processor resources, autoscaling |
| `credentialRotation.*` | Scheduled PostgreSQL and Redis password rotation |
| `gatewayAPI.*` | Domain, certificate, Gateway creation, routes, listeners |
| `istio.*` | Istio as the gateway, encryption between the services, client IP address |
| `networkPolicy.*` | Restriction of the traffic between the services with Envoy Gateway |
| `secrets.*` | Secret management mode and values |
| `dependencies.*` | PostgreSQL and Redis host/port for init containers |
| `initialAdmin.*` | Admin user creation settings |
| `monitoring.*` | Prometheus, Grafana, Loki, Alloy config |
| `storage.*` | Image origins of an S3-compatible storage provider (`storage.imgSrc`) |
| `appSettings.*` | Deployment settings written into the database, see [Settings in Deployment Values](#settings-in-deployment-values) |

### Settings in Deployment Values

The settings job runs at every install and upgrade. It writes only deployment settings from `appSettings` into the database:

| Group | Values | Settings |
|-------|--------|----------|
| Secrets | `appSettings.sensitive.*`, or `appSettings.sensitive.existingSecret` | The passwords and keys listed under `appSettings.sensitive` in `values.yaml`, stored encrypted. Set the others in the dashboard |
| Object storage | `appSettings.s3.*` | `s3.*`, see [Storage settings](#storage-settings) |
| Mobile app | `appSettings.mobile.*` | `mobile.*`, see [Payment settings](#payment-settings) |
| Network limits | `appSettings.notifications.webhookAllowedPrivateHosts`, `appSettings.guest.startsPerIpPerHour`, `appSettings.guest.declinesPerIpPerHour` | The same keys |
| Update check | `appSettings.system.updateCheckEnabled` | `system.updateCheckEnabled` |

An empty value is skipped, so the stored value stays. A rerun with the same values changes nothing.

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `appSettings.notifications.webhookAllowedPrivateHosts` | List of at most 20 private host names or IP addresses | `[]` | Private hosts that notification webhooks may reach |
| `appSettings.guest.startsPerIpPerHour` | Whole number, 0 to 10000 (0 means no limit) | empty (30 on a fresh install) | Settings > Integrations & Features > Guest Charging > Guest Starts per IP per Hour. Needs `api.env.trustProxy` behind a gateway or load balancer. |
| `appSettings.guest.declinesPerIpPerHour` | Whole number, 0 to 10000 (0 means no limit) | empty (5 on a fresh install) | Settings > Integrations & Features > Guest Charging > Declined Credit Cards per IP per Hour. Needs `api.env.trustProxy` behind a gateway or load balancer. |
| `appSettings.system.updateCheckEnabled` | `true` or `false` | empty (on on a fresh install) | Settings > System > Update Check. See [Update check](https://www.evtivity.com/docs/csms/settings-system#update-check). |

Every other setting is set in the CSMS Settings, and the database is its only home. This covers the company details, the security policy (two-factor authentication, passwords, sessions), OCPP timing and data plans, payments, AI, SIM providers, notifications, sustainability, smart charging, and every feature switch. Each one has a default on a fresh install, and a change in the dashboard is kept at every upgrade. The publishable and identifier values are dashboard settings too: the Stripe publishable key, the reCAPTCHA site key, the Twilio account SID and number, the Hubject URLs and client ID, and the Google tags.

A values file that still sets a dashboard setting does not fail. The chart ignores the value:

- The install notes list each ignored setting with where to set it in the CSMS.
- The settings job log names it (`Ignored N settings set in deployment values: ...`), never its value.
- Settings > **System Information** lists it under **Deployment Values**. See [System Information](https://www.evtivity.com/docs/csms/settings-system#system-information).

From v0.2.0, the chart refuses a values file that sets a dashboard setting.

### Passkey Relying Party ID

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `api.env.webauthnRpId` | A domain name | empty | `WEBAUTHN_RP_ID`. Empty uses the CSMS host for operators and the portal host for drivers. |

`api.env.webauthnRpId` must be the CSMS route host or a parent domain of it. An IP address, a single label other than `localhost`, or any value while the CSMS host is an IP address fails the render, since browsers refuse passkeys there. The portal shares the ID only when it is also a parent of the portal host. Otherwise the portal uses its own host, and the install notes say so. Changing the value later makes every registered passkey unusable. Never use a parent domain whose subdomains serve user content or are run by third parties. See [Passkeys and Security Keys](https://www.evtivity.com/docs/configuration/passkeys).

```yaml
api:
  env:
    webauthnRpId: "example.com"  # csms.example.com, portal.example.com
```

Set the two-factor authentication policy in Settings > Security > Two-Factor Authentication. See [Two-Factor Authentication](https://www.evtivity.com/docs/configuration/multi-factor-authentication).

### Storage Settings

These keys configure the storage provider. They are also set in Settings > Integrations & Features > Storage. Leave a key empty to keep the value set in the dashboard. The chart fails to render with an invalid endpoint or a cloud metadata address. See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `appSettings.s3.provider` | `s3`, `s3-compatible` or `r2` | empty (`s3` on a fresh install) | **Provider** |
| `appSettings.s3.endpoint` | An http or https origin without a path or credentials. For `r2`: the S3 API URL of the account, `https://<account id>.r2.cloudflarestorage.com` | empty | **Endpoint URL** |
| `appSettings.s3.forcePathStyle` | `true` or `false` | empty (off on a fresh install) | **Path-Style Addressing** |
| `appSettings.s3.allowedPrivateHosts` | List of at most 20 host names or IP addresses | empty | **Endpoint Hosts on Private Networks** |

Set the bucket and the access keys in the dashboard, or with `appSettings.s3.bucket`, `appSettings.s3.region`, `appSettings.sensitive.s3AccessKeyId` and `appSettings.sensitive.s3SecretAccessKey`.

### Load Management Settings

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `loadManagement.allowSimulatedEnergyAssets` | `true` or `false` | `false` | Sets `ENERGY_ASSETS_ALLOW_SIMULATED` on the API and worker. Allows simulated battery and solar readings, which credit supply that no real equipment gives. Keep it `false` in production. The chart fails to render with any other value. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar). |

### Payment Settings

Select the payment provider and set the payment amounts, the test provider, and the plain Adyen values in Settings > Payment. See [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers).

| Key | Values | Default | Setting |
|-----|--------|---------|---------|
| `payments.allowSimulatedProvider` | `true` or `false` | `false` | Sets `PAYMENTS_ALLOW_SIMULATED` on the API, OCPP server, and worker. Allows the test payment provider, which moves no money. Required when demo data is seeded (`seedDemo`). Keep it `false` in production. |
| `appSettings.mobile.app.urlSchemes` | List of lowercase app URL schemes, not `http`, `https`, or `adyencheckout` | `[evtivity]` | `mobile.app.urlSchemes`. The `scheme` of each mobile app brand. The API accepts an Adyen 3D Secure return to the iOS app only for these. |
| `appSettings.mobile.app.androidPackageNames` | List of Android application ids | `[com.evtivity.driver]` | `mobile.app.androidPackageNames`. The `androidPackage` of each mobile app brand, for the Adyen 3D Secure return on Android. |
| `appSettings.mobile.app.iosAppIds` | List of iOS app ids: the 10 character Apple team id, a dot and the bundle id | `[]` | `mobile.app.iosAppIds`. The iOS builds that portal links (`/qr/`, `/charge/`) open. The API serves them in `/.well-known/apple-app-site-association` on the portal host. See [Open Portal Links in the App](https://www.evtivity.com/docs/mobile-app/portal-links). |
| `appSettings.mobile.app.androidAppLinks` | List of `packageName` and `sha256CertFingerprints` (at least one, 32 uppercase hex bytes separated by colons), one entry per package | `[]` | `mobile.app.androidAppLinks`. The Android builds that portal links open, served in `/.well-known/assetlinks.json` on the portal host. |

The mobile app lists have defaults, so every upgrade writes them. Set them to your brands.

Pass payment secrets with `--set` under `appSettings.sensitive`. Never commit them to `values.yaml`. They are stored encrypted.

| Key | Setting |
|-----|---------|
| `appSettings.sensitive.stripeSecretKey` | Settings > Payment > Stripe > Secret Key |
| `appSettings.sensitive.stripeWebhookSecret` | Settings > Payment > Stripe > Webhook Signing Secret, the secret of the platform webhook endpoint. There is no environment variable for it. |
| `appSettings.sensitive.stripeConnectWebhookSecret` | Settings > Payment > Stripe > Connect Webhook Signing Secret, the secret of the Connect webhook endpoint (`stripe.connectWebhookSecretEnc`) |
| `appSettings.sensitive.adyenApiKey` | `adyen.apiKeyEnc` |
| `appSettings.sensitive.adyenHmacKey` | `adyen.hmacKeyEnc`, the hex HMAC key of the Adyen webhook |
| `appSettings.sensitive.adyenHmacKeyPrevious` | `adyen.hmacKeyPreviousEnc`, accepted during a key rotation |
| `appSettings.sensitive.adyenWebhookPassword` | `adyen.webhookPasswordEnc`, the Basic auth password of the Adyen webhook |
