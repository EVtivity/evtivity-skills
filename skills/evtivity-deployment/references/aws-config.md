Generated from https://www.evtivity.com/docs/deployment/aws-config. Do not edit.

# AWS Configuration

The options of the CDK config file for sizing, settings, payments, sign-in and storage.

This page lists the options of an environment's config file, `config/{dev,qa,prod}.yaml`, in the CDK repository. [AWS Options](https://www.evtivity.com/docs/deployment/aws-options) lists every option with its default.

## Worker Sizing and Autoscaling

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

## Sizing Preset

`sizing: prod` in `config/dev.local.yaml` or `config/qa.local.yaml` (or `--context sizing=prod`) gives that environment the sizing and topology of `config/prod.yaml`: service sizes and autoscaling, Aurora, Valkey, NAT, and WAF limits. The environment keeps its account, domain, names, and safety settings, and values in its local YAML still win. Use it for load tests and benchmarks. Deploy it to a fresh environment: converting a running one changes NAT and Valkey in place.

## Load Management

- `loadManagement.allowSimulatedEnergyAssets` (default `false`) allows simulated battery and solar readings, which credit supply that no real equipment gives. It sets `ENERGY_ASSETS_ALLOW_SIMULATED` on the API and worker and is refused in the `prod` environment. See [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar).

## Settings in AppSettings

The database job writes only deployment settings from `appSettings`:

| Group | Keys |
|-------|------|
| Mobile app | `mobile.app.urlSchemes` and `mobile.app.androidPackageNames`, the lists of your mobile app builds for the Adyen 3D Secure return (defaults `[evtivity]` and `[com.evtivity.driver]`). These two keys take lists, as in `mobile.app.urlSchemes: [evtivity, acme]`. See [Mobile App White-labeling](https://www.evtivity.com/docs/mobile-app/white-labeling). The app builds that portal links open go in the `mobileAppLinks` block (`iosAppIds`, `androidAppLinks`), not in `appSettings`. |
| Network limits | `notifications.webhookAllowedPrivateHosts`, `guest.startsPerIpPerHour`, `guest.declinesPerIpPerHour` |
| Update check | `system.updateCheckEnabled` |

The stack adds `s3.bucket` and `s3.region`. The config refuses credentials (keys ending in `Enc`): enter them in the dashboard. A rerun with the same values changes nothing.

Every other setting is set in the CSMS Settings, and the database is its only home. This covers the company details, the security policy (two-factor authentication, passwords, sessions), OCPP timing and data plans, payments, AI, SIM providers, payment terminals, notifications, and every feature switch. Each one has a default on a fresh install, and a change in the dashboard is kept at every deploy.

A config that still sets a dashboard setting in `appSettings` does not fail. The stack ignores the value:

- The synth prints `Warning: Ignored N appSettings set in the config: <keys>`, key names only.
- The database job logs each ignored key.
- Settings > **System Information** lists it under **Deployment Values**. See [System Information](https://www.evtivity.com/docs/csms/settings-system#system-information).

From v0.2.0, the config refuses an `appSettings` key for a dashboard setting.

## Payments

Enter payment credentials and choose the payment settings in the dashboard (Settings > Payment), not in the config.

- `payments.allowSimulatedProvider` (default `false`) allows the test payment provider, which moves no money. It is refused in the `prod` environment and required when `seedDemo.enabled` is true, because demo drivers have test cards.

The WAF lets Stripe webhooks through only on `/v1/webhooks/payments/stripe` and only from Stripe's published addresses. A POST to exactly `/v1/webhooks/payments/adyen` on the API host skips the country rule, because Adyen sends from outside the allowed countries and publishes no addresses. The payment terminal webhooks under `/v1/webhooks/payment-terminals/` skip the country rule too. Both share one rate limit, `waf.adyenWebhookRateLimitPer5Min` (default 1000 per IP per 5 minutes).

See [Payment Providers](https://www.evtivity.com/docs/integrations/payment-providers).

## Sign-In Security

Set the two-factor authentication policy in the dashboard (Settings > Security > Two-Factor Authentication). The config holds only the passkey relying party ID:

- `services.api.env.WEBAUTHN_RP_ID`, the passkey relying party ID. Unset by default, so operators use the CSMS host and drivers the portal host. It must be the CSMS host or a parent domain of it, and not an IP address. When it does not cover the portal host, the config load prints a note and the portal uses its own host. Changing it later makes every registered passkey unusable. Never use a parent domain whose subdomains serve user content or are run by third parties.

See [Two-Factor Authentication](https://www.evtivity.com/docs/configuration/multi-factor-authentication).

## SIM Providers

Set the SIM provider settings and their credentials in the dashboard (Settings > Integrations & Features > SIM Providers). The config load refuses the secrets `sim.hologram.apiKey`, `sim.1nce.clientSecret` and `sim.1nce.clientSecretEnc`. See [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers).

## Bus Depot Interface

Bus depot systems connect to `wss://<api host>/vdv463`. The ALB sends every path of the API host to the API service, `/vdv463` and its WebSocket upgrade included, and ends TLS there. The API trusts the ALB through `TRUST_PROXY`. In qa and prod the WAF lets `/vdv463` skip the country rule, so a depot system in another country can connect. Every other WAF rule still applies to the upgrade request, the anonymous IP list included, which blocks VPN exits. Turn the interface on in the dashboard. See [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems).

## Storage Image Origins

The CSMS and portal allow images from Amazon S3 (`https://*.amazonaws.com`). With an S3-compatible storage provider (MinIO or Wasabi) or Cloudflare R2, set `storage.imgSrc` in the config to the origins stored images load from. The stacks set it as `STORAGE_IMG_SRC` on the CSMS and portal tasks, which add the origins to their Content Security Policy.

- A list of at most 20 origins, each `scheme://host[:port]`, with an optional `*.` wildcard. The stacks join them into `STORAGE_IMG_SRC`.
- The config load fails on any other value. Setting `STORAGE_IMG_SRC` in a service `env` fails the synth.
- With path-style requests off, images load from `<bucket>.<endpoint host>`, so list that origin.
- Unset by default. Amazon S3 needs nothing here.

See [Storage](https://www.evtivity.com/docs/csms/settings-storage).

## Client Addresses

The API and OCPI services run behind the Application Load Balancer. The stacks set `TRUST_PROXY` on both to the VPC range. Rate limits, the guest charging limits per IP address, and audit and access logs then see the real client address from `X-Forwarded-For`. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables#api-server).
