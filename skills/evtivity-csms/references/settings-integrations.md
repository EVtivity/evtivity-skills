Generated from https://www.evtivity.com/docs/csms/settings-integrations. Do not edit.

# Integration and Feature Settings

Set up OCPP, stations, reservations, RFID cards, fleets, guest charging, station messages and outside services.

**Permission:** opening the tab needs `settings.integrations:read` and access to all sites. Most cards need `settings.system:write` to change. Plug & Charge, SIM providers, station message templates and bus depot systems need `settings.integrations:write`.

Three sub-tabs have their own pages: [Autocharge](https://www.evtivity.com/docs/csms/autocharge), [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems) and [Storage](https://www.evtivity.com/docs/csms/settings-storage).

Feature toggles and third-party service configuration with 21 sub-tabs.

## OCPP

OCPP values sent to stations at every boot, one set per data plan. The **Wi-Fi or Wired** tab holds the values of the default plan, the **Cellular** tab the values of stations on cellular data plans. Each tab has its own **Save**. A station gets its plan's values at its next boot, or at once when its plan changes while it is online.

| Field | Wi-Fi or wired | Cellular |
|---|---|---|
| Heartbeat interval (seconds), sent in the BootNotification response | 900 | 3600 |
| CSMS ping interval (seconds) | 120 | 240 |
| AC stations: meter value interval (seconds), readings while charging | 60 | 300 |
| AC stations: sampled measurands, readings while charging | `Energy.Active.Import.Register,Power.Active.Import,Current.Import` | `Energy.Active.Import.Register,Power.Active.Import` |
| DC stations: meter value interval (seconds), readings while charging | 30 | 60 |
| DC stations: sampled measurands, readings while charging | `Energy.Active.Import.Register,Power.Active.Import,Current.Import,SoC` | `Energy.Active.Import.Register,Power.Active.Import,SoC` |
| Clock-aligned interval (seconds), idle readings, 0 turns them off | 900 | 0 |
| Clock-aligned measurands | `Energy.Active.Import.Register` | `Energy.Active.Import.Register` |
| Transaction ended measurands | `Energy.Active.Import.Register` | `Energy.Active.Import.Register` |

The readings while charging have an **AC Stations** and a **DC Stations** section on each tab. See [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) for the OCPP keys, how the CSMS tells AC from DC, and the data use of each plan, and [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-stations) for how a station gets its plan.

The tab also has:

- **Command timeout (seconds)** and **Reset retries** - these fields have no effect. The CSMS waits 30 seconds for a station's answer. See [OCPP Commands](https://www.evtivity.com/docs/csms/ocpp-commands).
- **Offline Command Expiry (hours)** - how long a command for an offline station waits in the queue, 1 to 8760 hours (default 24). The station gets the command when it reconnects within this time. After it, the command is dropped. Setting `ocpp.offlineCommandTtlHours`.
- **Require approval for new stations** - when on, new stations need manual approval. When off, stations are auto-accepted.

## Station

- **Enable Station Units** - lets a station group its EVSEs into physical units, for example a master box and its extenders under one OCPP connection. Each station then has the **This station has multiple physical units** checkbox on its pages. The setting is off by default. While it is off, no station can use units and the checkbox is hidden. You can turn it off only while no station uses units. See [Units](https://www.evtivity.com/docs/csms/station-units).

- **Enable Local Controllers** - shows the **Local Controllers** page and lets stations connect through a registered Local Controller. Off by default. While it is off, the CSMS does no local controller work. See [Local Controllers](https://www.evtivity.com/docs/csms/local-controllers).
- **Local Controller CA** - shows while **Enable Local Controllers** is on, to users with access to every site. The CA and its controller domain suffix that sign controller server certificates automatically. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).

![Station settings with Enable Station Units](https://www.evtivity.com/screenshots/csms/settings-station.png)

## Roaming

OCPI roaming feature toggle.

- **Enable Roaming (OCPI)** - toggle for OCPI roaming functionality. When disabled, roaming nav items and endpoints are hidden.

## Plug & Charge

ISO 15118 Plug and Charge configuration.

- **Enable Plug & Charge (ISO 15118)** - feature toggle for Plug and Charge.
- **PKI Provider** - select between the `Hubject`, `Manual`, and **Local Contract CA** PKI providers.
- **eMAID country code** and **eMAID provider ID** - prefix of the eMAIDs the local contract CA issues (Local provider).
- **Create Contract CA** button - creates the local contract CA once (Local provider). See [Certificates](https://www.evtivity.com/docs/csms/certificates#local-contract-ca).
- **Hubject API Base URL** - OPCP API base URL.
- **OAuth2 Client ID** - OAuth2 client ID.
- **OAuth2 Client Secret** - OAuth2 client secret (stored encrypted). Shows **Configured** when stored. Leave it empty to keep it, or type a new one to replace it.
- **OAuth2 Token URL** - OAuth2 token endpoint.
- **Expiration Warning (days)** - days before certificate expiry to show warnings (default 30).
- **Auto-Renewal Threshold (days)** - days before certificate expiry to trigger auto-renewal (default 7).
- **OCSP Hosts on Private Networks** - private or internal hosts the CSMS may send OCSP requests to (default empty). See [OCSP Hosts on Private Networks](#ocsp-hosts-on-private-networks).
- **Test Connection** button - verifies connectivity to the selected PKI provider.

### OCSP Hosts on Private Networks

The CSMS sends OCSP requests to check whether a certificate is revoked. It does this when a station sends `GetCertificateStatus` (OCPP 2.1) and when it checks a contract certificate in a Plug and Charge `Authorize` request. The responder URL comes from the station or from the certificate, not from your configuration.

**Why private hosts are blocked.** A station or a crafted certificate could name an internal address as the responder. Without a guard, the CSMS would send requests into your own network on their behalf (server-side request forgery). Examples are a cloud metadata endpoint such as `169.254.169.254`, the database, Redis, or an admin interface. The CSMS therefore refuses OCSP requests to:

- URLs that are not `http` or `https`
- `localhost` and names ending in `.local`, `.internal`, or `.localhost`
- Non-public IP addresses: loopback (`127.0.0.0/8`, `::1`), private ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `fc00::/7`), link-local (`169.254.0.0/16`, `fe80::/10`), carrier-grade NAT (`100.64.0.0/10`), documentation, multicast, and reserved ranges, and IPv4 addresses embedded in IPv6
- Host names that resolve to any non-public address. The CSMS checks every address a name resolves to when it connects, and connects only to an address it checked, so a DNS answer that changes between the check and the connection cannot reach an internal service.

The CSMS does not follow redirects from an OCSP responder. A blocked request fails the check: `GetCertificateStatus` returns `Failed`, and a contract certificate check returns `Invalid` with certificate status `CertChainError`. The OCPP server log records "OCSP status request failed" with the blocked host.

**When you need it.** List a host when your OCSP responder runs on a private network that the CSMS reaches, for example:

- An in-house OCSP responder of your own PKI
- A responder in the same Docker network or Kubernetes cluster as the CSMS
- The OCSP responder of a conformance test run, such as `host.docker.internal` (see [Conformance](https://www.evtivity.com/docs/conformance/overview))

Public responders, such as those of Hubject or a public CA, need no entry.

**How to set it.** Enter one host per line: a host name or an IP address, without scheme, port, or path (`ocsp.pki.internal`, `10.20.0.15`). The list holds at most 20 hosts. The CSMS stores them in lowercase and removes duplicates. A listed host skips the address check for every address it resolves to, so list only hosts you control. Changes take effect within 60 seconds. The setting key is `pnc.ocsp.allowedPrivateHosts`. The Plug & Charge settings are saved only on this tab or through `PUT /v1/pnc/settings`, which needs `settings.integrations:write`. The generic settings API refuses `pnc.*` keys.

## Reservation

Reservation feature toggle and settings.

- **Enable Reservations** - toggle for the reservation system.
- **Buffer Time (minutes)** - minutes before a reservation starts in which no one else can start a session on the reserved EVSE (default 0).
- **Maximum reservation duration (hours)** - longest reservation, in hours (default 3).
- **Cancellation Window (minutes)** - minutes before the start time within which a cancellation is charged the cancellation fee (default 0).
- **Cancellation Fee** - amount in the company currency, excluding or including tax as **Tariff prices are entered** sets (the label says which), charged for a cancellation inside the cancellation window (default 0). The fee is taxed at the tax rate of the station's tariff. A reservation is charged the fee in effect when it was made.

## Support

Support cases feature toggle.

- **Enable Support** - toggle for the support case system. When disabled, support nav items and endpoints are hidden.

## RFID Cards

Whether drivers manage their own RFID cards, and how many sessions one card may run at the same time.

- **Drivers Manage Their RFID Cards** - lets drivers add, rename, deactivate, reactivate and remove their own RFID cards in the portal and the mobile app. The setting is on by default. While it is off, drivers only see their cards, with a note to contact you, also to block a lost card, and you manage the cards on the [Tokens](https://www.evtivity.com/docs/csms/tokens) page. Existing cards keep working either way.
- **Sessions at Once per RFID Card** - in the **Sessions at Once** card, how many charging sessions one RFID card may run at the same time, a whole number from 1 to 100 (default 1). It applies to every card without a value of its own. A value set on a card replaces it for that card (see [Sessions at Once](https://www.evtivity.com/docs/csms/tokens#sessions-at-once)). A prepaid card always runs one session at a time. Changing it needs `settings.system:write` and access to every site.

## Fleet

Fleet management feature toggle and the credit reservation of account sessions.

- **Enable Fleet** - toggle for fleet management. When disabled, fleet nav items and endpoints are hidden.
- **Credit Reserved per Session** - fleet credit, in the company currency, that an account session reserves at its start and adds each time its cost nears the reservation, for fleets with a credit limit (default 50.00). The other sessions of the fleet can use the rest of the limit. Setting `fleet.creditReservationCents`. See [Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit).
- **Fleet Charging** - plans depot charging by each vehicle's departure at sites that use the **Departure Aware** strategy. Off by default. See [Route-Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

![Fleet settings](https://www.evtivity.com/screenshots/csms/settings-fleet-charging.png)

## Guest Charging

Guest charging feature toggle and card testing limits.

- **Enable Guest Charging** - toggle for guest (unauthenticated) charging via the portal. When disabled, the guest checkout flow is hidden.
- **Guest Starts per IP per Hour** - guest starts one client IP address may make in an hour (default 30). Setting `guest.startsPerIpPerHour`.
- **Declined Cards per IP per Hour** - after this many declined cards in an hour, the address can place no new payment hold (default 5). Setting `guest.declinesPerIpPerHour`.

0 means no limit. The limits apply only when the server knows the guest's real IP address: set `TRUST_PROXY` behind a load balancer or ingress. A public address reaching the API directly is limited as is. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-charging#start-protection).

The Helm chart and the AWS CDK config can also set these two limits. A value set there replaces the value of this tab at every install and upgrade. An empty value keeps it.

## Driver Sign-Up

The **Driver Sign-Up** card decides whether drivers can create their own account.

- **Allow Driver Sign-Up** - lets drivers create their own account in the driver portal and the mobile app (default on). While it is off, drivers cannot sign up, and operators create driver accounts. Turning it off asks you to confirm: drivers can no longer create their own account, and existing drivers keep signing in. Setting `portal.registrationEnabled`. See [Registration](https://www.evtivity.com/docs/portal/registration).

![Driver Sign-Up settings](https://www.evtivity.com/screenshots/csms/settings-driver-sign-up.png)

## Idling

Idle fee configuration.

- **Grace period (minutes)** - minutes of idle time before idle fees start (default 30). The first idle minutes of the session are free, across all of its idle periods and wherever its tariff segments split. Set to 0 to start idle fees immediately.

## Session

Session lifecycle settings.

- **Stale session timeout (hours)** - hours after which an inactive session is marked as stale and cleaned up (default 24). 0 turns the cleanup off. A stale session is marked faulted and not billed: its cost is set to 0 and its payment hold is released. A session replaced by a new transaction on the same EVSE, or one the station no longer knows when an operator stops it, is not stale: it is completed and billed at its last metered energy, and the driver gets the receipt.
- **Connection timeout fallback (seconds)** - setting `session.evConnectionTimeoutSeconds` (default 180). When a driver or guest starts a session in the portal and plugs in no vehicle, the CSMS closes the session after the station's connection timeout plus 60 seconds and releases the payment hold. This value applies when the station has not reported its own timeout.

## Pricing

Billing settings.

- **Split Billing** - toggle for per-segment billing when tariffs change during a session (`pricing.splitBillingEnabled`, default on). See [Pricing](https://www.evtivity.com/docs/csms/pricing).

## Messages

Station display message configuration. Drives the all-state push pipeline that writes context-aware text to OCPP 2.x station displays as the connector and transaction state changes.

- **Enable Station Messages** - master toggle (`stationMessage.enabled`). When on, the CSMS pushes per-state messages to every connected OCPP 2.x station: Available, Occupied, Reserved, Charging, Suspended, Discharging, Faulted, and Unavailable. OCPP 2.0.1 stations show the Suspended and Discharging screens in the Charging state. OCPP 1.6 stations get only the Idle screen as a vendor `DataTransfer`.
- **Pricing Format** - `compact` or `standard` (`stationMessage.pricingFormat`). Controls the format of the `{{pricingDisplay}}` variable inside the Available template.
- **Charging Refresh Interval (seconds)** - per-station refresh threshold for the Charging template during an active session (`stationMessage.charging.refreshSeconds`, default 30). The cron handler ticks every 30 seconds and skips stations whose Charging slot was pushed within this window. Lower values increase OCPP traffic and risk display flicker on slow stations.
- **Brand Line** - optional first line shown on every state (`stationMessage.brandLine`, the `{{brandLine}}` variable). When it is empty, the screens show no brand line.
- **Display Language** - default language of the station screens (`stationMessage.language`, default `en`): English, German, Spanish, Simplified Chinese, or Traditional Chinese. It picks the template language and formats prices, numbers, the tax rate, times, and the elapsed charging time. A site can set its own language on its Details tab ([Sites](https://www.evtivity.com/docs/csms/sites)).

Saving these settings, a state template, or the company name, support phone, currency, price display, or tax basis updates the screens of every online station within a few seconds. Screens whose text did not change are not sent again.

The Messages tab also includes a per-state template editor. Each state has a template per language, chosen with **Template Language** (defaults to the display language). Each of the eight state templates is a Handlebars body with a click-to-insert variable picker filtered by state (e.g., `{{energyKwh}}`, `{{costFormatted}}` show up only for Charging, Suspended, and Discharging). A live preview renders the compiled template with sample values in the company currency, the price display, and the chosen language. Save persists to the `station_message_templates` table. Reset reverts that language's template to the default. Templates accept only variables, comments, and `{{#if}}` / `{{#unless}}` blocks on one variable with an optional `{{else}}`. Save refuses a template that uses any other Handlebars feature.

Below the eight state templates, the list holds the messages a station shows once when the CSMS refuses or stops a session, each with a template per language: **Payment Failed**, **Payment Required**, **Guest Unauthorized**, **Unauthorized**, **Prepaid Credit Used Up**, **Fleet Credit Limit Reached**, **Card Monthly Limit Reached**, **RFID Card Not Allowed Here** (a fleet RFID card used at a station outside its charge area), **Usage Limit Reached** (a session a fleet usage limit stopped), and the payment terminal prompts **Payment Terminal: Present Card**, **Payment Terminal: Result** and **Payment Terminal: Receipt**. Every install has the default text of each in the five display languages.

OCPP 1.6 stations have no native equivalent. They receive the Idle screen (Available, Occupied, Reserved) as a vendor `DataTransfer`.

Below the templates, the **Maintenance Message** card holds **Default Message**, the message station screens show during a site maintenance window that has no message of its own (at most 2000 characters). It can use the placeholders `{{companyName}}`, `{{siteName}}`, `{{endTime}}`, `{{durationMinutes}}`, and `{{reason}}`. Setting `maintenance.defaultMessageTemplate`. See [Maintenance](https://www.evtivity.com/docs/csms/maintenance).

![Maintenance Message card](https://www.evtivity.com/screenshots/csms/settings-maintenance-message.png)

## SIM Providers

The SIM provider accounts (Hologram and 1NCE) and the station signal settings behind the **SIMs** page and the station **Connectivity** tab. Needs access to every site. Off by default: while Hologram, 1NCE and **Read Signal from Stations** are all off, nothing changes. See [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers).

## FTP Server

FTP server configuration for firmware file transfers.

- **Host** - FTP server hostname.
- **Port** - FTP server port (default 21).
- **Username** - FTP authentication username.
- **Password** - FTP authentication password. Shows **Configured** when stored, with **Remove stored value**.
- **Path** - base directory path on the FTP server.

## Google Maps

Google Maps integration for site and station mapping.

- **API Key** - Google Maps JavaScript API key. Shows **Configured** when stored, with **Remove stored value**.
- **Default Latitude** - map center latitude (default 39.8283, center of US).
- **Default Longitude** - map center longitude (default -98.5795).
- **Default Zoom Level** - initial map zoom level (default 4).

## Sentry

Sentry error monitoring configuration.

- **Enable Sentry** - toggle for error reporting.
- **DSN** - Sentry Data Source Name.
- **Environment** - environment label (e.g., `production`, `staging`).
