Generated from https://www.evtivity.com/docs/csms/settings-integrations. Do not edit.

# Integration and Feature Settings

Set up OCPP, stations, reservations, RFID cards, fleets, guest charging, station messages and outside services.

**Permission:** opening the tab needs `settings.integrations:read` and access to all sites. Most cards need `settings.system:write` to change. Plug & Charge, SIM providers, station message templates and bus depot systems need `settings.integrations:write`.

Feature toggles and third-party service configuration, with one sub-tab per feature or service.

These sub-tabs also have their own pages: [Autocharge](https://www.evtivity.com/docs/csms/autocharge), [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems) and [Storage](https://www.evtivity.com/docs/csms/settings-storage).

## In This Section

- [Plug & Charge Settings](https://www.evtivity.com/docs/csms/settings-plug-and-charge): Set the PKI provider, the certificate renewal and the OCSP hosts of Plug & Charge.
- [Station Message Settings](https://www.evtivity.com/docs/csms/settings-station-messages): Set the messages on the station screens, their language, their templates and the maintenance message.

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

The readings while charging have an **AC Stations** and a **DC Stations** section on each tab. See [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults) for the OCPP keys, how the CSMS tells AC from DC, and the data use of each plan. See [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-stations) for how a station gets its plan.

The tab also has:

- **Offline Command Expiry (hours)** - how long a command for an offline station waits in the queue, 1 to 8760 hours (default 24). The station gets the command when it reconnects within this time. After it, the command is dropped. Setting `ocpp.offlineCommandTtlHours`.
- **Require approval for new stations** - when on, new stations need manual approval. When off, stations are auto-accepted.

## Station

- **Enable Station Units** - lets a station group its EVSEs into physical units, for example a master box and its extenders under one OCPP connection. Each station then has the **This station has multiple physical units** checkbox on its pages. The setting is off by default. While it is off, no station can use units and the checkbox is hidden. You can turn it off only while no station uses units. See [Units](https://www.evtivity.com/docs/csms/station-units).

- **Enable Local Controllers** - shows the **Local Controllers** page and lets stations connect through a registered Local Controller. Off by default. While it is off, the CSMS does no local controller work. See [Local Controllers](https://www.evtivity.com/docs/csms/local-controllers).
- **CSMS Root CA** - shows while **Enable Local Controllers** is on, to users with access to every site. Paste the root CA that issued the certificate of your public OCPP address, one to four certificates in PEM format. Never paste a private key. A [setup code](https://www.evtivity.com/docs/csms/local-controller-setup-code) hands these certificates to a controller.
- **Local Controller CA** - shows while **Enable Local Controllers** is on, to users with access to every site. The CA and its controller domain suffix that sign controller server certificates automatically. See [Local Controller Certificates](https://www.evtivity.com/docs/csms/local-controller-certificates).

![Station settings with Enable Station Units](https://www.evtivity.com/screenshots/csms/settings-station.png)

## Roaming

OCPI roaming feature toggle.

- **Enable Roaming (OCPI)** - toggle for OCPI roaming functionality. When disabled, roaming nav items and endpoints are hidden.

## Reservation

Reservation feature toggle and settings.

- **Enable Reservations** - toggle for the reservation system.
- **Buffer Time (minutes)** - minutes before a reservation starts in which only its driver can start a session in the portal and the mobile app (default 0). See [Reservation Settings](https://www.evtivity.com/docs/csms/reservation-settings).
- **Maximum reservation duration (hours)** - longest reservation, in hours (default 3).
- **Cancellation Window (minutes)** - minutes before the start time within which a cancellation is charged the cancellation fee (default 0).
- **Cancellation Fee** - amount in the company currency, charged for a cancellation inside the cancellation window (default 0). It excludes or includes tax as **Tariff prices are entered** sets, and the label says which. The fee is taxed at the tax rate of the station's tariff. A reservation is charged the fee in effect when it was made.

## Support

Support cases feature toggle.

- **Enable Support** - toggle for the support case system. When disabled, support nav items and endpoints are hidden.

## RFID Cards

Whether drivers manage their own RFID cards, and how many sessions one RFID card may run at the same time.

- **Drivers Manage Their RFID Cards** - lets drivers add, rename, deactivate, reactivate and remove their own RFID cards in the portal and the mobile app. The setting is on by default. While it is off, drivers only see their RFID cards, with a note to contact you, also to block a lost RFID card. You manage the RFID cards on the [Tokens](https://www.evtivity.com/docs/csms/tokens) page. Existing RFID cards keep working either way.
- **Sessions at Once per RFID Card** - in the **Sessions at Once** card. It sets how many charging sessions one RFID card may run at the same time, a whole number from 1 to 100 (default 1). It applies to every RFID card without a value of its own. A value set on an RFID card replaces it for that RFID card (see [Sessions at Once](https://www.evtivity.com/docs/csms/token-sessions-at-once)). A prepaid RFID card always runs one session at a time. Changing it needs `settings.system:write` and access to every site.

## Fleet

Fleet management feature toggle and the limit for stations that charge without a connection.

- **Enable Fleet** - toggle for fleet management. When disabled, fleet nav items and endpoints are hidden.
- **Most a Station May Charge Ahead** - an amount in the company currency (default 50.00, from 0.01 to 1,000,000). OCPP 2.1 stations are told how far a session under a limit of a fleet or an RFID card may go before they hear from the CSMS again. This is the most they are told beyond the cost so far. A lower amount leaves more of the limit to the other cars while a station is offline. Example: with 50.00, a session that costs 12.00 so far may go up to 62.00 at most. Setting `fleet.creditReservationCents`. See [Credit Limit](https://www.evtivity.com/docs/csms/fleet-limits#credit-limit).
- **Fleet Charging** - plans depot charging by each vehicle's departure at sites that use the **Departure Aware** strategy. Off by default. See [Route-Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

![Fleet settings with the amount a station may charge ahead](https://www.evtivity.com/screenshots/csms/settings-fleet-charging.png)

## Guest Charging

Guest charging feature toggle and card testing limits.

- **Enable Guest Charging** - toggle for guest (unauthenticated) charging via the portal. When disabled, the guest checkout flow is hidden.
- **Guest Starts per IP per Hour** - guest starts one client IP address may make in an hour (default 30). Setting `guest.startsPerIpPerHour`.
- **Declined Credit Cards per IP per Hour** - after this many declined credit cards in an hour, the address can place no new payment hold (default 5). Setting `guest.declinesPerIpPerHour`.

0 means no limit. The limits apply only when the server knows the guest's real IP address: set `TRUST_PROXY` behind a load balancer or ingress. A public address reaching the API directly is limited as is. See [Guest Charging](https://www.evtivity.com/docs/portal/guest-checkout#start-protection).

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
- **Connection timeout fallback (seconds)** - setting `session.evConnectionTimeoutSeconds` (default 180). When a driver or guest starts a session in the portal and plugs in no vehicle, the CSMS closes the session and releases the payment hold. It does so after the station's connection timeout plus 60 seconds. This value applies when the station has not reported its own timeout.

## Pricing

Billing settings.

- **Split Billing** - toggle for per-segment billing when tariffs change during a session (`pricing.splitBillingEnabled`, default on). See [Pricing](https://www.evtivity.com/docs/csms/pricing).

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
