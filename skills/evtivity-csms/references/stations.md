Generated from https://www.evtivity.com/docs/csms/stations. Do not edit.

# Stations

Register charging stations, manage connectors, and configure OCPP settings.

## Overview

Stations represent physical charging hardware that communicates with the CSMS over OCPP 1.6, 2.0.1 or 2.1. Each station has one or more EVSEs (Electric Vehicle Supply Equipment), and each EVSE has one or more connectors. The CSMS manages the full lifecycle: registration, real-time monitoring, configuration, security, and certificate management.

![Stations list](https://www.evtivity.com/screenshots/csms/stations-list.png)

The search matches any part of a station's station ID, internal ID, model, serial number, site name or vendor name. It runs as you type, after a short pause, and stays in the page address, so a reload or a shared link keeps it.

Filter the list with these fields. A station must match all the filters you set.

| Filter | Choices |
|---|---|
| **Sites** | One of your sites |
| **Status** | **Charging**, **Reserved**, **Available**, **Faulted**, **Unavailable** |
| **Connectivity** | **Online**, **Offline** |
| **Onboarding Status** | **Pending**, **Accepted**, **Blocked** |
| **Type** | **Simulators**, **Real Stations** |
| **AI Insights** | **In Scope**, **Suppressed** |

The list shows each station's connectors as icons. For a station with [units](https://www.evtivity.com/docs/csms/station-units), the icons are grouped by unit and the unit count, such as **8 Units**, shows under the model.

![Stations list with a station divided into units](https://www.evtivity.com/screenshots/csms/stations-list-units.png)

## In This Section

- [Station Status](https://www.evtivity.com/docs/csms/station-status): What the onboarding status and the station status mean, and how to approve, block and disable a station.
- [Station Units](https://www.evtivity.com/docs/csms/station-units): Split one OCPP station into the charger boxes that drivers see.
- [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes): Print static QR codes and set up dynamic QR codes for a station.
- [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles): What each OCPP security profile protects and which one to choose.
- [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change): Move a station to another security profile.
- [OCPP Commands](https://www.evtivity.com/docs/csms/ocpp-commands): Send OCPP commands to a station and read the answers.

## Create a Station

1. Navigate to **Stations** in the sidebar.
2. Click **Create Station**.
3. Enter the **Station Name**. It is the station ID and must match the identity the station uses when connecting via OCPP.
4. Enter the **Model** and select the **Site**.
5. Select the **OCPP Version** (1.6, 2.0.1 or 2.1). It must match the version the station offers when it connects. See [OCPP Settings](https://www.evtivity.com/docs/configuration/ocpp-settings#ocpp-201-stations) for what OCPP 2.0.1 stations do not support.
6. Set the [security profile](https://www.evtivity.com/docs/csms/security-profiles). Basic Auth and TLS + Basic Auth need a **Password**. Create Station offers **No Auth**, **Basic Auth** and **TLS + Basic Auth**. Set **Mutual TLS** later on the station page.
7. For a station of the charging station simulator, check **Simulator station**. See [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations).
8. For one OCPP station built from several charger boxes, such as a master with extenders, check **This station has multiple physical units** (see [Units](https://www.evtivity.com/docs/csms/station-units)). The checkbox shows only while **Enable Station Units** is on in [Settings](https://www.evtivity.com/docs/csms/settings).
9. Click **Create**.
10. Check the EVSEs on the **EVSE & Connectors** tab of the station page. A station that connects reports its EVSEs and connectors, and the CSMS adds them. Add missing ones with **Create EVSE**.

Each new station gets an empty configuration template bound to it, also when the station comes from a site CSV import.

![Create station](https://www.evtivity.com/screenshots/csms/stations-create.png)

## Security Profiles

The security profile sets how a station proves who it is, whether its connection is encrypted, and whether it checks the CSMS. The four profiles are No Auth, Basic Auth, TLS + Basic Auth and Mutual TLS. See [Security Profiles](https://www.evtivity.com/docs/csms/security-profiles) for what each one protects and which one to use.

### Station Passwords

Basic Auth passwords are 16 to 40 characters for OCPP 2.0.1 and 2.1 and 16 to 20 characters for OCPP 1.6. Allowed characters are letters, digits, and `* - _ = : + | @ .`. **Rotate Credentials** on the **Security** tab sets a new random 20-character password that works for every version.

When the station is online on Basic Auth or TLS + Basic Auth, the CSMS sends the new password to the station: `SetVariables(SecurityCtrlr.BasicAuthPassword)` for OCPP 2.0.1 and 2.1, `ChangeConfiguration(AuthorizationKey)` with the hex-encoded password for OCPP 1.6. The CSMS saves the new password only after the station accepts it. If the station rejects it or does not answer, the old password stays valid. When the station is offline, the CSMS saves the password and you configure the station to match on site. A password command is never queued: if the station disconnects before the command reaches it, the change fails and the old password stays valid.

Change a station password only with **Change Password** or **Rotate Credentials** on the **Security** tab, or through the API with `POST /v1/stations/{id}/credentials`. Change the security profile on the same tab or with `PATCH /v1/stations/{id}`. The generic OCPP command routes refuse a password write with `400 STATION_CREDENTIALS_ROUTE_REQUIRED` (see [Error Codes](https://www.evtivity.com/api-reference/error-codes#sites-stations)):

- `POST /v1/ocpp/commands/v21/SetVariables` with `SecurityCtrlr.BasicAuthPassword`
- `POST /v1/ocpp/commands/v16/ChangeConfiguration` with `AuthorizationKey`
- `POST /v1/ocpp/commands/v21/SetNetworkProfile` with `connectionData.basicAuthPassword`

[Configuration templates](https://www.evtivity.com/docs/csms/station-configurations) cannot hold these variables either.

The CSMS keeps station passwords out of its logs. The OCPP message log (requests and responses, in both directions) and the API access log show the password as `[redacted]`. A station configuration value that holds a password is stored as `[redacted]`.

### Failed Login Throttling

After 5 wrong passwords for one station within 60 seconds, the OCPP server refuses that station for 60 seconds. It answers HTTP 429 with a `Retry-After` header and does not check the password. A station with a wrong password therefore cannot slow down the connections of other stations. The connection log on the station **Security** tab records each refusal as **Authentication Failed** with the reason `Too many failed password attempts`. A station whose last successful login is still cached connects during the lockout. A successful login clears the count. Each OCPP server process keeps its own count.

### Changing the Security Profile

Change the profile under **Change profile** on the station's **Security** tab. A connected station takes the new profile over OCPP. An offline station must be set to match on site. See [Change a Security Profile](https://www.evtivity.com/docs/csms/security-profile-change) for the preparation, the steps, the differences between OCPP versions, and what to do when the station does not come back.

## Connector Types

| Type | Description |
|------|-------------|
| CCS1 | Combined Charging System, Combo 1 (North America) |
| CCS2 | Combined Charging System, Combo 2 (Europe) |
| CHAdeMO | DC fast charging (common in Japan) |
| Type2 | AC charging (European standard) |
| Type1 | AC charging (North American standard) |
| GBT | AC/DC charging (Chinese standard) |
| Tesla | Tesla proprietary connector |
| NACS | North American Charging Standard |

## Station Detail

Click any station in the list to open the detail page. The detail page has the following tabs.

![Station detail](https://www.evtivity.com/screenshots/csms/station-detail.png)

The header shows the online badge, the station status badge, and the **Enable Station** or **Disable Station** action. See [Enable and disable a station](https://www.evtivity.com/docs/csms/station-status#enable-and-disable-a-station).

**Prev** and **Next** in the header open the previous or next station of the list and keep the tab you have open. When that station does not have the tab, its first tab opens.

### Details

Edit station metadata: model, serial number, site, location, and SIM details. Change the security profile and the password on the **Security** tab. The station's OCPP connection URL is displayed for configuration reference.

After the station first boots, its model is the one it reports and cannot be edited here, and so is its serial number when the station reports one. A station that boots without a serial number keeps the field editable, so you can type it from the label. Before the first boot both are editable. The edit form says when the station reports these values. The API answers a change with 409 `STATION_REPORTED_FIELD_LOCKED`.

When you move a station to another site, an active maintenance window at the old site releases it (the station is told it is Operative again unless you disabled it, and the maintenance message is cleared from its screen), and an active window at the new site applies to it at once. Sessions keep the site where they happened, so the revenue, metrics and reports of each site keep their history.

The **AI Insights** row shows whether automatic AI insights watch the station: **In Scope**, **Off** with the reason, or **Suppressed** with the end date, who suppressed them and why. **Off** means the station is outside the AI insights scope (its site is not selected, the station is turned off in the scope, or it has no site while only selected sites are analyzed), or system-initiated AI is off. The reason links to the **AI Insights Scope** card in [Settings](https://www.evtivity.com/docs/csms/settings-ai#automatic-insights). **Suppress** shows only for a station in the scope. Users with the `stations:write` permission click **Suppress**, enter a reason and an optional end date, and confirm. Until the end date, or until **Resume**, no new insight or suggested action is created for the station, its open insights are dismissed, and its waiting actions expire. An active maintenance event that covers the station suppresses them too. The stations list filters by **AI Insights** and marks suppressed stations with a badge.

A station also counts as suppressed while its site is suppressed (see [Sites](https://www.evtivity.com/docs/csms/sites#details)). The row then shows **Suppressed with its site** with a link to the site, and **Resume** is hidden until the site resumes. **Suppress** on the station still works: the station's own suppression stays in effect after the site resumes. Resuming a station while its site is suppressed is refused (`STATION_SITE_SUPPRESSED`).

![Suppress AI insights dialog](https://www.evtivity.com/screenshots/csms/station-ai-insights-suppress.png)

![Station with suppressed AI insights](https://www.evtivity.com/screenshots/csms/station-ai-insights-suppressed.png)

![Stations list filtered to suppressed AI insights](https://www.evtivity.com/screenshots/csms/stations-ai-insights-filter.png)

![Station suppressed with its site](https://www.evtivity.com/screenshots/csms/station-ai-insights-site-suppressed.png)

### Images

Upload and manage station photos. Set a main image that shows on the station's **Details** tab. Tag images and mark them as driver-visible for display in the driver portal. Images are stored in S3 with presigned URLs for upload and download.

![Station images tab](https://www.evtivity.com/screenshots/csms/station-images-tab.png)

### Metrics

Station performance metrics including uptime percentage, utilization, total sessions, session success rate, energy delivered, average session duration, disconnect count, and average downtime, plus **Total Revenue (incl. tax)**, **Revenue (excl. tax)**, **Tax Collected**, electricity cost, and **Profit**. Revenue follows the [dashboard definition](https://www.evtivity.com/docs/csms/dashboard).

![Station metrics tab](https://www.evtivity.com/screenshots/csms/station-metrics-tab.png)

### Sessions

Paginated list of all charging sessions for this station. Filterable by status. The tab shows to users with `sessions:read`.

![Station sessions tab](https://www.evtivity.com/screenshots/csms/station-sessions-tab.png)

### EVSE & Connectors

View and manage EVSEs and connectors. Each connector shows its current status with a color-coded badge. Add new EVSEs and connectors, edit connector types and power ratings, or delete unused ones (blocked if in use).

**Retire EVSE** and **Retire Connector** take hardware out of service and keep its history. Drivers and roaming partners no longer see it, it takes no new sessions or reservations, the station status and uptime leave it out, and the station is told it is Inoperative. A retired EVSE or connector shows a **Retired** badge, and **Restore EVSE** or **Restore Connector** puts it back in service. Retire is refused while the hardware is in use or holds an active or upcoming reservation. Delete is only for hardware without history: retire an EVSE or connector that sessions, reservations or meter values refer to. A status report the station sends for a retired connector is stored, and the connector stays retired until you restore it.

EVSE numbers are unique per station, and connector numbers are unique per EVSE.

To group the EVSEs of the station by physical charger box, add [units](https://www.evtivity.com/docs/csms/station-units#manage-units) on this tab.

The CSMS keeps an EVSE or connector that has charging history. Deleting one that sessions, reservations or meter values refer to fails with `409 EVSE_HAS_HISTORY`: retire it instead. Deleting one that is in use fails with `409 CONNECTOR_OCCUPIED`. The page shows the reason.

On a simulator station, the paired simulator follows these changes: an added, edited or deleted EVSE or connector is changed in the simulator too, so a deleted plug does not come back with the simulator's next status report.

#### OCPP 1.6 Stations

An OCPP 1.6 station has no EVSEs. The CSMS stores connector N as EVSE N with a single connector N.

- In the **Create EVSE** dialog, the connector number follows the EVSE number and cannot be edited.
- The **Create Connector** button is hidden, because a 1.6 EVSE holds exactly one connector.
- `POST /v1/stations/:id/evses` and `POST /v1/stations/:id/evses/:evseId/connectors` return `400 CONNECTOR_ID_MISMATCH` when the request breaks this rule.

#### Max Power

A connector the CSMS creates automatically, because the station reported a connector it did not know, starts without a max power. OCPP 2.0.1 and 2.1 stations fill it in from their configuration report (`NotifyReport`, the `maxLimit` of the `EVSE` component's `Power` variable). The report never replaces a value an operator set. OCPP 1.6 has no equivalent report.

A connector without a max power shows a **Max power unknown** badge. Load management cannot cap the connector at its rating until you set it, so it caps the connector at its equal share of the circuit. Click **Edit EVSE** to set the max power.

NACS, GB/T and Tesla connectors need a max power when you create or edit them, because the power decides whether the connector is AC (22 kW or less) or DC (above 22 kW), and so which AC or DC tariffs price it. The form says so below the **Max Power** field. Connectors the station reports are not refused.

| Status | Color | Description |
|--------|-------|-------------|
| available | Blue | Ready for use |
| charging | Green | Actively charging |
| occupied | Blue | In use (OCPP 2.0.1 and 2.1) |
| preparing | Cyan | Cable plugged in, not yet charging |
| ev_connected | Cyan | EV connected (OCPP 2.0.1 and 2.1) |
| reserved | Orange | Reserved for a driver |
| suspended_ev | Yellow | Paused by vehicle |
| suspended_evse | Yellow | Paused by station |
| idle | Yellow | Transaction active, no energy demand |
| finishing | Violet | Session ending |
| discharging | Green | V2G energy flow |
| faulted | Red | Hardware fault |
| unavailable | Red | Out of service |

![Station EVSE & Connectors tab](https://www.evtivity.com/screenshots/csms/station-connectors-tab.png)

### Payment Terminals

Lists the payment terminals paired to the station. **Pair** pairs an active unpaired terminal to one connector or to the whole station, and **New Payment Terminal** adds a terminal for the station. The tab shows with `paymentTerminals:read` while payment terminals are available, and pairing also needs `paymentTerminals:write` and `stations:write`. See [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals#add-and-pair-a-terminal).

### OCPP Commands

Send OCPP commands to the station and view the real-time OCPP message log. Available commands include Reset, UnlockConnector, ChangeAvailability, TriggerMessage, GetBaseReport (2.0.1 and 2.1), GetConfiguration (1.6), and more.

The tab offers only the commands the station's OCPP version defines. For an OCPP 2.0.1 station it hides the commands that exist only in OCPP 2.1, and the command forms follow the OCPP 2.0.1 schema. A command with a value OCPP 2.0.1 cannot carry, such as a 2.1-only charging profile purpose or display message format, is refused with `400 OCPP_VERSION_MISMATCH` and nothing is sent to the station.

The **OCPP Message Log** shows all OCPP messages exchanged between the station and the CSMS, and the commands queued for it while it is offline. The **Type** column shows CALL, RESULT, or ERROR. The **Status** column shows **Processed** for a message exchanged with the station and **Queued** for a command that waits in the offline queue. Hover **Queued** to read "Sent when the station reconnects".

RFID card values in the messages show as `[redacted]` without `tokens:read`, and costs, prices, and display message text without `sessions:read`. Station configuration values that can hold an RFID card value or price text are hidden the same way.

![OCPP message log with a queued command](https://www.evtivity.com/screenshots/csms/station-ocpp-log-queued.png)

**Destructive commands require confirmation.** The quick buttons for Reset, ChangeAvailability, and ClearCache each open a confirmation dialog before dispatching, since a misclick can wipe runtime state, disable a revenue-generating EVSE, or force every cached idToken to re-authorize. **Advanced Command** sends without a confirmation.

**Offline stations queue the command.** When the target station is not connected to any OCPP pod, the API returns `202 Accepted` with code `COMMAND_QUEUED` and the UI shows a yellow **Queued** badge on the response card. The command is held in the offline queue and dispatched on the next reconnect. The command dialog then shows no **Send** button, so the same command cannot be queued twice from it.

![A command queued for an offline station](https://www.evtivity.com/screenshots/csms/station-command-queued.png)

**Every dispatch is audited.** Each command dispatched through the OCPP Commands tab writes a row to the per-station audit log with `action: 'command_dispatched'`, the actor, the OCPP action name, the outcome (`accepted`, `queued (station offline)`, `timeout`, or `error: <msg>`), and a payload snapshot. Payloads are capped at 16 KB to keep audit rows lean. Oversized payloads are replaced with a `_truncated` marker referencing the original size. View the audit trail under the **History** tab on the station detail page or globally at `/audit`.

![Station OCPP commands tab](https://www.evtivity.com/screenshots/csms/station-commands.png)

### Simulate

Available for simulator stations only. You need `stations:write`. Trigger physical actions on the simulated station: plug in, authorize, start charging, stop charging, unplug, inject fault (an internal error or a high temperature), send a security event, and power cycle. See [Simulator Actions](https://www.evtivity.com/docs/simulator/actions) for details.

![Station simulate tab](https://www.evtivity.com/screenshots/csms/station-simulate-tab.png)

### Security

Manage the station's authentication credentials. Change the security profile, set or rotate the Basic Auth password (Basic Auth and TLS + Basic Auth), and cancel a pending profile upgrade. View the security event log: connection attempts, password changes, profile changes and the security events the station reports. Filter it by source, event, severity and date range, and click a row to see its details as formatted JSON. The security events the station reports need the `securityEvents:read` permission, which operators have by default and viewers do not; without it the log shows the connection events only. For Mutual TLS stations, the password section is hidden and a note directs to the Certificates tab. See [Security Profiles](#security-profiles) for how changes reach the station.

![Station security tab](https://www.evtivity.com/screenshots/csms/station-security-tab.png)

![Security event log with an expanded row](https://www.evtivity.com/screenshots/csms/station-security-log.png)

### Connectivity

The SIM status, cellular data sessions, SIM alerts and modem signal of a cellular station, a timeline of its connects and disconnects with the likely cause of each disconnect, and **Reset Network**. The tab, and the ICCID and IMSI field on the **Details** tab, show only while a SIM provider or station signal reads are on (off by default). The tab shows the SIM attached to the station, with **View SIM** and **Detach SIM**. See [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) and [SIMs](https://www.evtivity.com/docs/csms/sims).

### Certificates

Available for OCPP 2.0.1 and 2.1 stations. View installed certificates, install new CA certificates, query the station for its certificate inventory, and delete certificates. See [Certificates](https://www.evtivity.com/docs/csms/certificates) for details.

![Station certificates tab](https://www.evtivity.com/screenshots/csms/station-certificates-tab.png)

### Messages

Available for OCPP 2.0.1 and 2.1 stations. Send display messages to the station screen via OCPP SetDisplayMessage. View active messages, clear them, and refresh the list from the station via GetDisplayMessages.

![Station display messages tab](https://www.evtivity.com/screenshots/csms/station-messages-tab.png)

### Meter Values

View standalone meter value readings from the station outside of transaction context.

![Station meter values tab](https://www.evtivity.com/screenshots/csms/station-meter-values.png)

### Events

Available for OCPP 2.0.1 and 2.1 stations. View the monitoring events the station reports through `NotifyEvent`, such as threshold breaches, periodic readings and component status changes. Click a row to see its event data as formatted JSON. Security events are in the security event log on the **Security** tab.

![Station events tab](https://www.evtivity.com/screenshots/csms/station-events-tab.png)

![Event row expanded to its JSON](https://www.evtivity.com/screenshots/csms/station-events-expanded.png)

### Configurations

View the station's current OCPP configuration as a read-only table. Click **Refresh from Station** to pull the latest configuration from the station via GetConfiguration (1.6) or GetBaseReport (2.0.1 and 2.1). Push a configuration template to update station settings.

![Station configurations tab](https://www.evtivity.com/screenshots/csms/station-configurations-tab.png)

### Data Plan

Set the data plan of the station, **Wi-Fi or Wired** or **Cellular**, or choose **Use the Site's Plan** (`stations:write`). The tab shows the plan the station uses, where it came from (set on the station, a confirmed SIM, the site, or the default), and whether the station gets the AC or the DC values. See [Pick the Cellular plan](https://www.evtivity.com/docs/configuration/cellular-stations#pick-the-cellular-plan).

### Firmware Updates

View the firmware update operations for this station, including status (downloading, downloaded, installing, installed, failed) and timestamps. A station that is installing firmware is unavailable. A failed install marks the station faulted until the next install or until an operator enables the station.

![Station Firmware Updates tab](https://www.evtivity.com/screenshots/csms/station-firmware-history-tab.png)

### Smart Charging

View and manage OCPP charging profiles on the station. Refresh profiles from the station, push new profiles from templates, clear existing ones, and view the composite schedule. See [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging) for template management.

![Station charging profiles tab](https://www.evtivity.com/screenshots/csms/station-charging-profiles.png)

### Charging Needs and Monitors

Shows what EVs ask for over ISO 15118, the charging schedules they answer with, and the variable monitors set on the station. The tab does not show for OCPP 1.6 stations. See [EV Charging Needs and Variable Monitors](https://www.evtivity.com/docs/csms/smart-charging#ev-charging-needs-and-variable-monitors).

### Pricing

View the active tariff resolved for this station, the pricing formula breakdown, and the full schedule of tariffs that apply at different times. Assign or remove a pricing group.

![Station pricing tab](https://www.evtivity.com/screenshots/csms/station-pricing.png)

### QR Codes

Print the QR code of each EVSE and turn on dynamic QR codes. See [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes).

### Local Auth List

Manage the station's local authorization list. Add driver tokens, remove entries, and push the curated list to the station via OCPP SendLocalList. Changes are database-only until you explicitly push. The tab shows to users with `stations:read` and `tokens:read`. See [Tokens](https://www.evtivity.com/docs/csms/tokens) for token management.

![Station local auth list tab](https://www.evtivity.com/screenshots/csms/station-local-auth-tab.png)

### Authorize Log

Visible to operators with the `tokens:read` permission. Cross-token forensic view filtered to this station: every Authorize attempt (and OCPP 1.6 StartTransaction without prior Authorize) the station has produced, with the matched token, matched driver, outcome (accepted / blocked / expired / concurrent_tx / no_credit / invalid / unknown / not_at_this_location / not_at_this_time / db_error), OCPP version, and a reason tag. Useful for diagnosing why a card was rejected at a specific station.

![Station authorize log tab](https://www.evtivity.com/screenshots/csms/station-authorize-log-tab.png)

### Reservations

Available when reservations are enabled in settings. View reservations for this station, create new ones, and cancel existing reservations.

![Station reservations tab](https://www.evtivity.com/screenshots/csms/station-reservations-tab.png)

### AI Insights

Lists the [automatic insights](https://www.evtivity.com/docs/csms/ai-insights#ai-insights-tab) about the station and its sessions, newest first, with their status. Click a row to open the insight. The tab shows to users with the `aiInsights:read` permission while AI Insights are on. The light bulb button above the assistant button opens this tab and pulses while an insight is open or its action waits for a decision.

### History

Per-station audit trail. Every operator-initiated change to the station (edits, command dispatches, approval changes) is recorded with the actor, the before/after state, and a timestamp.

![Station history tab](https://www.evtivity.com/screenshots/csms/station-history-tab.png)
