Generated from https://www.evtivity.com/docs/csms/stations. Do not edit.

# Stations

Register charging stations, manage connectors, and configure OCPP settings.

## Overview

Stations represent physical charging hardware that communicates with the CSMS over OCPP 1.6, 2.0.1 or 2.1. Each station has one or more EVSEs (Electric Vehicle Supply Equipment), and each EVSE has one or more connectors. The CSMS manages the full lifecycle: registration, real-time monitoring, configuration, security, and certificate management.

![Stations list](https://www.evtivity.com/screenshots/csms/stations-list.png)

The search matches any part of a station's station ID, internal ID, model, serial number, site name or vendor name. It runs as you type, after a short pause, and stays in the page address, so a reload or a shared link keeps it.

The list shows each station's connectors as icons. For a station with [units](#units), the icons are grouped by unit and the unit count, such as **8 Units**, shows under the model.

![Stations list with a station divided into units](https://www.evtivity.com/screenshots/csms/stations-list-units.png)

## Create a Station

1. Navigate to **Stations** in the sidebar.
2. Click **Create Station**.
3. Enter the station ID (must match the identity the station uses when connecting via OCPP).
4. Select the OCPP protocol version (1.6, 2.0.1 or 2.1). It must match the version the station offers when it connects. See [OCPP Settings](https://www.evtivity.com/docs/configuration/ocpp-settings#ocpp-201-stations) for what OCPP 2.0.1 stations do not support.
5. Assign a site, vendor, and model.
6. Set the security profile (No Auth through Mutual TLS).
7. Add EVSEs and connectors with their power ratings and connector types.
8. For one OCPP station built from several charger boxes, such as a master with extenders, check **This station has multiple physical units** (see [Units](#units)). The checkbox shows only while **Enable Station Units** is on in [Settings](https://www.evtivity.com/docs/csms/settings).
9. Click **Create**.

Each new station gets an empty configuration template bound to it, also when the station comes from a site CSV import.

![Create station](https://www.evtivity.com/screenshots/csms/stations-create.png)

## Onboarding Status

New stations start with a **pending** onboarding status. Operators can approve or block stations from the station detail page.

| Status | Description |
|--------|-------------|
| pending | Awaiting operator approval. Station can connect via OCPP but cannot start charging sessions. |
| accepted | Approved and fully operational. |
| blocked | Rejected or suspended by operator. Station cannot connect via OCPP at all. |

### Connection behavior

- **Pending** stations are allowed to connect over OCPP so operators can send configuration commands during onboarding. Charging is blocked at the API level (remote start requests are refused).
- **Blocked** stations are rejected at the WebSocket connection level. The station cannot connect, send messages, or receive commands.
- **Accepted** stations connect and operate normally.

### Approving and blocking

- To approve a pending station, click **Approve** on the station detail page. A connected station is asked to boot again at once.
- To block a pending station, click **Reject** and confirm. The station's OCPP connection is terminated immediately.
- To unblock a blocked station, click **Unblock**. This sets the status back to pending. The station can reconnect but still requires approval before it can start charging sessions.

### Deleting a station

Stations cannot be permanently deleted. The **Delete** button blocks the station instead of deleting it from the database and closes its OCPP connection. This preserves all historical data (sessions, meter values, logs). You can unblock it later to restore it to pending status. While a charging session is active at the station, **Delete** is refused with `409 STATION_HAS_ACTIVE_SESSION`: stop the session first (**EVSE & Connectors** tab, **Stop Active Session**).

Approve, Reject, Unblock and Delete need the `stations:write` permission. Without it, the station page shows the onboarding notice without the buttons.

## Station Status

The station list, the station detail page, the site **Stations** and **Layout** tabs, and the fleet **Stations** tab show one status per station. Station-level conditions come first. Otherwise the status summarizes the connectors in this order: charging, reserved, faulted, unknown, available, unavailable.

Hover the status badge to see why a station is unavailable or faulted. The **Status** row on the **Details** tab shows the same reason.

| Reason | Status | Cause |
|--------|--------|-------|
| Disabled by an operator | unavailable | An operator clicked **Disable Station** |
| Disabled after a critical security event | unavailable | The station sent a critical `SecurityEventNotification` |
| Firmware install failed | faulted | The last firmware install failed |
| The station reports a fault | faulted | The station reported `Faulted` for itself |
| A connector reports a fault | faulted | At least one connector is faulted |
| Installing firmware | unavailable | A firmware install is in progress |
| The station reports itself unavailable | unavailable | The station reported `Unavailable` for itself |

### How availability is computed

The CSMS computes each station's availability (available, unavailable, or faulted) from separate inputs: an operator disable, a security disable, the firmware install state, the status the station reports for itself, and the connector statuses. The first matching rule wins:

1. Disabled by an operator or after a critical security event: **unavailable**.
2. Failed firmware install, a station-reported fault, or any faulted connector: **faulted**.
3. Firmware install in progress, or the station reports itself unavailable: **unavailable**.
4. Otherwise: **available**.

The station reports its own status on OCPP 1.6 connector 0, on OCPP 2.x EVSE 0, or through `NotifyEvent` with the `ChargingStation` component and the `AvailabilityState` variable. Connector 0 and EVSE 0 describe the station itself. They never appear as a connector or port.

A reboot (`BootNotification`) does not reset availability. A disable or a failed firmware install stays in place until it is cleared.

### Enable and disable a station

Operators with the `stations:write` permission see an **Enable Station** or **Disable Station** button in the station detail header. **Disable Station** is a red button, because it stops new charging at the station.

1. Open the station detail page.
2. Click **Disable Station**. A confirmation dialog explains the effect.
3. Confirm. The CSMS marks the station unavailable and sends OCPP `ChangeAvailability` (Inoperative) to the station.

Drivers cannot start charging at a disabled station until you enable it. Sessions in progress are not stopped.

The header shows **Enable Station** when the station is disabled or its last firmware install failed. Enabling sends `ChangeAvailability` (Operative) and clears a failed firmware install.

To take a whole site out of service for a planned window, use a [maintenance window](https://www.evtivity.com/docs/csms/maintenance) instead.

### Security auto-disable

When a station reports a critical security event, the CSMS disables the station and sends OCPP `ChangeAvailability` (Inoperative), as it does for an operator disable. The `security.autoDisableOnCritical` setting controls this and is on by default. The **History** tab records the change with the triggering event. Click **Enable Station** to put the station back in service.

### Effect on drivers

When the whole station is unavailable (disabled, installing firmware, failed firmware install, or a station-reported fault), the driver portal shows "This station is unavailable right now. Try another station." and no connector can be selected. Portal and guest start requests return `409 STATION_UNAVAILABLE`. OCPI `START_SESSION` commands from roaming partners return `REJECTED`. A single faulted connector blocks only that connector.

### API

`PATCH /v1/stations/:id` accepts `availability` set to `available` or `unavailable`. The CSMS computes `faulted`, so the API rejects it with `400`. Station list and detail responses include `statusReason` and `reportedStatus`. Portal station and EVSE endpoints include `stationUnavailable`.

## Security Profiles

| Profile | Authentication | Transport |
|---------|---------------|-----------|
| No Auth | None | ws:// (unencrypted) |
| Basic Auth | Basic Auth (password) | ws:// |
| TLS + Basic Auth | Basic Auth (password) | wss:// (TLS) |
| Mutual TLS | Client certificate | wss:// (mutual TLS) |

Mutual TLS stations do not require a password. The station presents a client certificate for authentication.

### Station passwords

Basic Auth passwords are 16 to 40 characters for OCPP 2.0.1 and 2.1 and 16 to 20 characters for OCPP 1.6. Allowed characters are letters, digits, and `* - _ = : + | @ .`. **Rotate Credentials** on the **Security** tab sets a new random 20-character password that works for every version.

When the station is online on Basic Auth or TLS + Basic Auth, the CSMS sends the new password to the station: `SetVariables(SecurityCtrlr.BasicAuthPassword)` for OCPP 2.0.1 and 2.1, `ChangeConfiguration(AuthorizationKey)` with the hex-encoded password for OCPP 1.6. The CSMS saves the new password only after the station accepts it. If the station rejects it or does not answer, the old password stays valid. When the station is offline, the CSMS saves the password and you configure the station to match on site. A password command is never queued: if the station disconnects before the command reaches it, the change fails and the old password stays valid.

Change a station password only with **Change Password** or **Rotate Credentials** on the **Security** tab, or through the API with `POST /v1/stations/{id}/credentials`. Change the security profile on the same tab or with `PATCH /v1/stations/{id}`. The generic OCPP command routes refuse a password write with `400 STATION_CREDENTIALS_ROUTE_REQUIRED` (see [Error Codes](https://www.evtivity.com/api-reference/error-codes#sites-stations)):

- `POST /v1/ocpp/commands/v21/SetVariables` with `SecurityCtrlr.BasicAuthPassword`
- `POST /v1/ocpp/commands/v16/ChangeConfiguration` with `AuthorizationKey`
- `POST /v1/ocpp/commands/v21/SetNetworkProfile` with `connectionData.basicAuthPassword`

[Configuration templates](https://www.evtivity.com/docs/csms/station-configurations) cannot hold these variables either.

The CSMS keeps station passwords out of its logs. The OCPP message log (requests and responses, in both directions) and the API access log show the password as `[redacted]`. A station configuration value that holds a password is stored as `[redacted]`. Passwords stored by earlier releases are replaced with `[redacted]` when the database is migrated.

### Failed login throttling

After 5 wrong passwords for one station within 60 seconds, the OCPP server refuses that station for 60 seconds. It answers HTTP 429 with a `Retry-After` header and does not check the password. A station with a wrong password therefore cannot slow down the connections of other stations. The connection log on the station **Security** tab records each refusal as `auth_failed` with the reason `Too many failed password attempts`. A station whose last successful login is still cached connects during the lockout. A successful login clears the count. Each OCPP server process keeps its own count.

### Changing the security profile

For an offline station, the new profile is saved directly. Configure the station to match on site.

For an online station, the CSMS upgrades the station over OCPP:

- **OCPP 2.1:** the CSMS writes a new network connection profile with the higher profile (`SetNetworkProfile`), puts it first in `NetworkConfigurationPriority`, and resets the station when idle. Moving from `ws://` to TLS uses the CSMS TLS address in `OCPP_STATION_TLS_URL`. The station must already trust the CSMS server certificate, and for Mutual TLS it must hold a client certificate, or it rejects the change.
- **OCPP 2.0.1:** the CSMS asks for the **Network Interface** the station uses for the new profile: **Wired 0** (the default) to **Wired 3**, or **Wireless 0** to **Wireless 3**. It then writes a new network connection profile (`SetNetworkProfile`) with the address the station connects on now, or with `OCPP_STATION_TLS_URL` when moving from `ws://` to TLS, and with the station's message timeout (30 seconds when the station does not report one). From No Auth, the CSMS first sets the station password. It puts the new profile first in `NetworkConfigurationPriority` and resets the station when idle. The same certificate requirements as for OCPP 2.1 apply.
- **OCPP 1.6:** the CSMS sets `SecurityProfile` with `ChangeConfiguration` and resets the station.

The new profile shows as pending until the station reconnects with it. Until then the station can still connect with its current profile, so a failed upgrade does not lock it out. A station that cannot connect with the new settings falls back to its previous connection, and the upgrade stays pending. After the station connects with the new profile, the CSMS rejects the old one. Select the current profile to cancel a pending upgrade.

Through the API, an upgrade of a connected OCPP 2.0.1 station needs `ocppInterface` (`Wired0` to `Wired3`, `Wireless0` to `Wireless3`) in `PATCH /v1/stations/{id}` or `PATCH /v1/css/stations/{stationId}`. Without it the API answers `400 VALIDATION_ERROR`. The CSMS records the address a station connects on at each connection. Until it has one, the upgrade answers `400 STATION_ENDPOINT_URL_UNKNOWN` (see [Error Codes](https://www.evtivity.com/api-reference/error-codes#sites-stations)).

OCPP does not allow lowering the security profile of a connected station. Lower profiles are disabled while the station is online. To downgrade, take the station offline, change the profile, and reconfigure the station on site.

## Units

Some charging hardware is one OCPP station spread over several physical charger boxes, for example a master box and its extenders under one Charge Point ID. Units group the EVSEs of such a station by box, so you and your drivers see each box as a charger. For example, the OCPP 1.6 demo station `EM4-MASTER-01` at the site Parkhaus Lindenhof has 8 units, **Box 1** to **Box 8**, with 2 AC EVSEs each. Units are optional: a station without units shows its EVSEs in one grid, and drivers see it as one charger. Each box is one charger with two ports, one EVSE each, and both ports can charge at the same time.

A unit is a grouping in the CSMS only. The station keeps one OCPP connection, and sessions, OCPP commands, configuration, firmware updates, load management, QR codes and billing stay with the station and its EVSE numbers.

Load management can still hold each unit under its own fuse rating: see [Station Unit Budgets](https://www.evtivity.com/docs/csms/load-management#station-unit-budgets). A station with unit fuse ratings that is balanced per EVSE takes EVSE Default Limits only: see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#which-methods-are-offered).

Units are chosen per station. Check **This station has multiple physical units** on the **Create Station** page, or later in the station's **Details** edit form, and save. While it is unchecked, the **EVSE & Connectors** tab shows no unit controls and the station looks as it always has. You can uncheck it only while the station has no units: delete its units first.

For a master and extender system, name the master's unit so it is clear which box holds the OCPP connection, for example **Box 1 (Master)**.

Units are available only while **Enable Station Units** is on in **Settings > Integrations & Features > Station**. It is off for a new install. While it is off, no station can use units: nobody can check the checkbox, create a unit or put an EVSE in a unit. The setting can be turned off only while no station uses units: uncheck **This station has multiple physical units** on every station first.

### Manage units

Open the station's **EVSE & Connectors** tab. The tab header shows **Create Unit** before **Create EVSE**. With units, each unit is a card that holds the cards of its EVSEs and shows the unit's status and EVSE count. The EVSEs without a unit are in the **EVSEs Without a Unit** card, shown while there are any. A unit shows offline while its station is offline. You need `stations:write` to change units. Without it, **Create Unit** and the unit buttons are hidden.

1. Click **Create Unit** in the tab header, enter a **Unit Name**, such as Box 1, and save. A name has 1 to 50 characters and is unique per station, whatever its case. A station holds at most 64 units. You can also enter the box's **Model** (up to 20 characters), **Serial Number** (up to 64 characters) and **IP Address** (one IPv4 or IPv6 address, without a port). These are optional and for your records: the unit card shows the model and serial number, and drivers and roaming partners never see them. You can also enter the box's **Latitude** and **Longitude** (decimal degrees, both or neither) when it stands apart from the station position. Drivers and roaming partners see that position for the box's EVSEs. A box without its own position uses the station position.
2. Put each EVSE in its unit. Click **Assign EVSE** on the unit card and pick an EVSE. The list shows the EVSEs without a unit first, then the EVSEs of other units, each with its current unit. An EVSE belongs to one unit only, so an EVSE from another unit moves out of that unit. The EVSE card moves into the card of its unit.
3. To change a unit's name, model, serial number, IP address or position, use the **Edit Unit** button on its card. An empty field clears the value. **Delete Unit** removes the unit. Deleting a unit asks for confirmation. Its EVSEs stay on the station without a unit, and drivers' favorites and watches of that unit are removed.

To take an EVSE out of a unit, click **Remove EVSE** on the unit card, pick the EVSE and save. The EVSE moves to the **EVSEs Without a Unit** card and stays on the station. The button is disabled while the unit has no EVSEs.

On a station with units, the **Create EVSE** dialog has an optional **Unit** field, **No Unit** by default, that puts the new EVSE straight into the unit you pick.

On a station with units, put every EVSE in a unit. The EVSEs without a unit show to drivers as one more charger named after the station, and a driver's favorite or watch of that charger covers the whole station. To avoid that, click **Assign EVSE** on a unit card for each EVSE in the **EVSEs Without a Unit** card. Each unit change is recorded in the station's **History** tab as **Unit changed**. The session details show the unit in the session's charging point path, in the **Station** row.

![EVSE & Connectors tab with units](https://www.evtivity.com/screenshots/csms/station-connectors-units.png)

![Create Unit dialog](https://www.evtivity.com/screenshots/csms/station-unit-dialog.png)

![Assign EVSE dialog of a unit](https://www.evtivity.com/screenshots/csms/station-unit-assign-evse.png)

![Remove EVSE dialog of a unit](https://www.evtivity.com/screenshots/csms/station-unit-remove-evse.png)

### What drivers and partners see

- In the [portal](https://www.evtivity.com/docs/portal/charging#search-for-a-station) and the [mobile app](https://www.evtivity.com/docs/mobile-app/guide/find-a-charger), each unit is its own charger in search, nearby, the station page, the location page, favorites and Station Watch. The EVSEs without a unit of a station with units form one more charger, named by the station. A unit without an EVSE in service does not show. A box with its own position shows at that position, and the nearby list measures its distance from it.
- Roaming partners receive each EVSE's unit name as its physical reference, and the unit position as the EVSE coordinates when the box has its own (see [Roaming](https://www.evtivity.com/docs/csms/roaming#evse-identifiers)).

### API

`GET /v1/stations/:id/units` lists the units (`stations:read`). `POST /v1/stations/:id/units`, `PATCH /v1/stations/:id/units/:unitId` and `DELETE /v1/stations/:id/units/:unitId` create, rename or reorder, and delete a unit, and `PUT /v1/stations/:id/evses/:evseId/unit` moves an EVSE into a unit or out of it (`stations:write`). Requests name EVSEs by their OCPP EVSE number. A unit carries the optional `serialNumber` and `ipAddress`. An empty string or null clears one, and an invalid IP address answers 400 `VALIDATION_ERROR` with `field` `ipAddress`. The portal, the site layout and roaming partners never receive them. A unit also carries the optional `model` (admin only, like the serial number) and `latitude` and `longitude` (decimal degrees, sent together; one without the other, or a value out of range, answers 400 `VALIDATION_ERROR` with the `field`). The station field `usesUnits` turns units on (`POST /v1/stations`, `PATCH /v1/stations/:id`). A unit create, or a move of an EVSE into a unit, on a station with it off answers 409 `STATION_UNITS_DISABLED`; turning it off while the station has a unit answers 409 `STATION_UNITS_IN_USE`. While the **Enable Station Units** setting (`stationUnits.enabled`) is off, turning `usesUnits` on, a unit create and a move of an EVSE into a unit answer 409 `STATION_UNITS_FEATURE_OFF`; turning the setting off while a station uses units answers 409 `STATION_UNITS_FEATURE_IN_USE`.

## Connector Types

| Type | Description |
|------|-------------|
| CCS2 | Combined Charging System (common in North America and Europe) |
| CHAdeMO | DC fast charging (common in Japan) |
| Type2 | AC charging (European standard) |
| Type1 | AC charging (North American standard) |
| GBT | AC/DC charging (Chinese standard) |
| Tesla | Tesla proprietary connector |
| NACS | North American Charging Standard |

## Station Detail

Click any station in the list to open the detail page. The detail page has the following tabs.

![Station detail](https://www.evtivity.com/screenshots/csms/station-detail.png)

The header shows the online badge, the station status badge, and the **Enable Station** or **Disable Station** action. See [Enable and disable a station](#enable-and-disable-a-station).

**Prev** and **Next** in the header open the previous or next station of the list and keep the tab you have open. When that station does not have the tab, its first tab opens.

### Details

Edit station metadata: name, vendor, model, site assignment, security profile, and password. The station's OCPP connection URL is displayed for configuration reference.

After the station first boots, its model is the one it reports and cannot be edited here, and so is its serial number when the station reports one. A station that boots without a serial number keeps the field editable, so you can type it from the label. Before the first boot both are editable. The edit form says when the station reports these values. The API answers a change with 409 `STATION_REPORTED_FIELD_LOCKED`.

When you move a station to another site, an active maintenance window at the old site releases it (the station is told it is Operative again unless you disabled it, and the maintenance message is cleared from its screen), and an active window at the new site applies to it at once. Sessions keep the site where they happened, so the revenue, metrics and reports of each site keep their history.

The **AI Insights** row shows whether automatic AI insights watch the station: **In Scope**, **Off** with the reason, or **Suppressed** with the end date, who suppressed them and why. **Off** means the station is outside the AI insights scope (its site is not selected, the station is turned off in the scope, or it has no site while only selected sites are analyzed), or system-initiated AI is off. The reason links to the **AI Insights Scope** card in [Settings](https://www.evtivity.com/docs/csms/settings#automatic-insights). **Suppress** shows only for a station in the scope. Users with the `stations:write` permission click **Suppress**, enter a reason and an optional end date, and confirm. Until the end date, or until **Resume**, no new insight or suggested action is created for the station, its open insights are dismissed, and its waiting actions expire. An active maintenance event that covers the station suppresses them too. The stations list filters by **AI Insights** and marks suppressed stations with a badge.

A station also counts as suppressed while its site is suppressed (see [Sites](https://www.evtivity.com/docs/csms/sites#details)). The row then shows **Suppressed with its site** with a link to the site, and **Resume** is hidden until the site resumes. **Suppress** on the station still works: the station's own suppression stays in effect after the site resumes. Resuming a station while its site is suppressed is refused (`STATION_SITE_SUPPRESSED`).

![Suppress AI insights dialog](https://www.evtivity.com/screenshots/csms/station-ai-insights-suppress.png)

![Station with suppressed AI insights](https://www.evtivity.com/screenshots/csms/station-ai-insights-suppressed.png)

![Stations list filtered to suppressed AI insights](https://www.evtivity.com/screenshots/csms/stations-ai-insights-filter.png)

![Station suppressed with its site](https://www.evtivity.com/screenshots/csms/station-ai-insights-site-suppressed.png)

### Images

Upload and manage station photos. Set a main image that displays in the station header. Tag images and mark them as driver-visible for display in the driver portal. Images are stored in S3 with presigned URLs for upload and download.

![Station images tab](https://www.evtivity.com/screenshots/csms/station-images-tab.png)

### Metrics

Station performance metrics including uptime percentage, utilization, total sessions, session success rate, energy delivered, average session duration, disconnect count, and average downtime, plus **Total Revenue (incl. tax)**, **Revenue (excl. tax)**, **Tax Collected**, electricity cost, and **Profit**. Revenue follows the [dashboard definition](https://www.evtivity.com/docs/csms/dashboard).

![Station metrics tab](https://www.evtivity.com/screenshots/csms/station-metrics-tab.png)

### Sessions

Paginated list of all charging sessions for this station. Filterable by status and date range. The tab shows to users with `sessions:read`.

![Station sessions tab](https://www.evtivity.com/screenshots/csms/station-sessions-tab.png)

### EVSE & Connectors

View and manage EVSEs and connectors. Each connector shows its current status with a color-coded badge. Add new EVSEs and connectors, edit connector types and power ratings, or delete unused ones (blocked if in use).

**Retire EVSE** and **Retire Connector** take hardware out of service and keep its history. Drivers and roaming partners no longer see it, it takes no new sessions or reservations, the station status and uptime leave it out, and the station is told it is Inoperative. A retired EVSE or connector shows a **Retired** badge, and **Restore EVSE** or **Restore Connector** puts it back in service. Retire is refused while the hardware is in use or holds an active or upcoming reservation. Delete is only for hardware without history: retire an EVSE or connector that sessions, reservations or meter values refer to. A status report the station sends for a retired connector is stored, and the connector stays retired until you restore it.

EVSE numbers are unique per station, and connector numbers are unique per EVSE.

To group the EVSEs of the station by physical charger box, add [units](#manage-units) on this tab.

#### OCPP 1.6 stations

An OCPP 1.6 station has no EVSEs. The CSMS stores connector N as EVSE N with a single connector N.

- In the **Create EVSE** dialog, the connector number follows the EVSE number and cannot be edited.
- The **Create Connector** button is hidden, because a 1.6 EVSE holds exactly one connector.
- `POST /v1/stations/:id/evses` and `POST /v1/stations/:id/evses/:evseId/connectors` return `400 CONNECTOR_ID_MISMATCH` when the request breaks this rule.

#### Max power

A connector the CSMS creates automatically, because the station reported a connector it did not know, starts without a max power. OCPP 2.0.1 and 2.1 stations fill it in from their configuration report (`NotifyReport`, the `maxLimit` of the `EVSE` component's `Power` variable). The report never replaces a value an operator set. OCPP 1.6 has no equivalent report.

A connector without a max power shows a **Max power unknown** badge. Load management cannot cap the connector at its rating until you set it, so it caps the connector at its equal share of the circuit. Click **Edit EVSE** to set the max power.

NACS, GB/T and Tesla connectors need a max power when you create or edit them, because the power decides whether the connector is AC (22 kW or less) or DC (above 22 kW), and so which AC or DC tariffs price it. The form says so below the **Max Power** field. Connectors the station reports are not refused.

| Status | Color | Description |
|--------|-------|-------------|
| available | Green | Ready for use |
| charging | Blue | Actively charging |
| occupied | Blue | In use (OCPP 2.0.1 and 2.1) |
| preparing | Cyan | Cable plugged in, not yet charging |
| ev_connected | Cyan | EV connected (OCPP 2.0.1 and 2.1) |
| reserved | Orange | Reserved for a driver |
| suspended_ev | Yellow | Paused by vehicle |
| suspended_evse | Yellow | Paused by station |
| idle | Yellow | Transaction active, no energy demand |
| finishing | Violet | Session ending |
| discharging | Blue | V2G energy flow |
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

**Destructive commands require confirmation.** Reset, ChangeAvailability, and ClearCache each open a confirmation dialog before dispatching, since a misclick can wipe runtime state, disable a revenue-generating EVSE, or force every cached idToken to re-authorize.

**Offline stations queue the command.** When the target station is not connected to any OCPP pod, the API returns `202 Accepted` with code `COMMAND_QUEUED` and the UI shows a yellow **Queued** badge on the response card. The command is held in the offline queue and dispatched on the next reconnect. The command dialog then shows no **Send** button, so the same command cannot be queued twice from it.

![A command queued for an offline station](https://www.evtivity.com/screenshots/csms/station-command-queued.png)

**Every dispatch is audited.** Each command dispatched through the OCPP Commands tab writes a row to the per-station audit log with `action: 'command_dispatched'`, the actor, the OCPP action name, the outcome (`accepted`, `queued (station offline)`, `timeout`, or `error: <msg>`), and a payload snapshot. Payloads are capped at 16 KB to keep audit rows lean. Oversized payloads are replaced with a `_truncated` marker referencing the original size. View the audit trail under the **History** tab on the station detail page or globally at `/audit`.

![Station OCPP commands tab](https://www.evtivity.com/screenshots/csms/station-commands.png)

### Simulate

Available for simulator stations only. Trigger physical actions on the simulated station: plug in, authorize, start charging, stop charging, unplug, inject fault (an internal error or a high temperature), send a security event, and power cycle. See [Simulator Actions](https://www.evtivity.com/docs/simulator/actions) for details.

![Station simulate tab](https://www.evtivity.com/screenshots/csms/station-simulate-tab.png)

### Security

Manage the station's authentication credentials. Change the security profile, set or rotate the Basic Auth password (Basic Auth and TLS + Basic Auth), and cancel a pending profile upgrade. View the security event log: connection attempts, password changes, profile changes and the security events the station reports. Filter it by source, event, severity and date range, and click a row to see its details as formatted JSON. The security events the station reports need the `securityEvents:read` permission, which operators have by default and viewers do not; without it the log shows the connection events only. For Mutual TLS stations, the password section is hidden and a note directs to the Certificates tab. See [Security Profiles](#security-profiles) for how changes reach the station.

![Station security tab](https://www.evtivity.com/screenshots/csms/station-security-tab.png)

![Security event log with an expanded row](https://www.evtivity.com/screenshots/csms/station-security-log.png)

### Connectivity

The SIM status, cellular data sessions, SIM alerts and modem signal of a cellular station, a timeline of its connects and disconnects with the likely cause of each disconnect, and **Reset Network**. The tab, and the ICCID and IMSI field on the **Details** tab, show only while a SIM provider or station signal reads are on (off by default). The tab shows the SIM attached to the station, with **View SIM** and **Detach SIM**. See [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) and [SIMs](https://www.evtivity.com/docs/csms/sims).

### Certificates

Available for OCPP 2.0.1 and 2.1 stations when Plug and Charge is enabled. View installed certificates, install new CA certificates, query the station for its certificate inventory, and delete certificates. See [Certificates](https://www.evtivity.com/docs/csms/certificates) for details.

![Station certificates tab](https://www.evtivity.com/screenshots/csms/station-certificates-tab.png)

### Display Messages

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

### Charging Profiles

View and manage OCPP charging profiles on the station. Refresh profiles from the station, push new profiles from templates, clear existing ones, and view the composite schedule. See [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging) for template management.

![Station charging profiles tab](https://www.evtivity.com/screenshots/csms/station-charging-profiles.png)

### QR Codes

Generate and download QR codes for each EVSE on the station. QR codes link to the driver portal charging flow at `/charge/:stationId/:evseId`. With guest charging on, each code shows its link with a copy button.

![Station QR codes tab](https://www.evtivity.com/screenshots/csms/station-qr-tab.png)

Turn off **List in the driver portal** in the **Driver Portal** card to hide the station from the portal search, map and location pages. Drivers still open it by its QR code, a link or their favorites, drivers with an RFID card or the app still start charging there, and roaming partners still see it while its site is published to them. When every station of a site is hidden, the station's portal page shows no site name, address or contact.

#### Dynamic QR codes

A static QR code is printed once and never changes. A dynamic QR code is shown on the station's display and changes over time. Its URL holds a time-based one-time password (TOTP). The station makes a new password every validity period, and the portal checks the password when a driver scans the code. A photo or copy of the code stops working once its password expires.

Dynamic QR codes work only on OCPP 2.1 stations whose firmware implements the `WebPaymentsCtrlr` component and that have a display that can show a changing QR code. Other stations use the static QR code. OCPP 1.6 and 2.0.1 stations show a note instead of the settings.

The **Dynamic QR codes** card on the QR Codes tab shows the station support:

- **Supported**: the station reports `WebPaymentsCtrlr`.
- **Not supported**: the station does not know `WebPaymentsCtrlr`, lacks a setting the feature needs, or reports it as not available. **Enable** is disabled.
- **Unknown**: the station is offline, did not answer, or was not checked yet.

The card also shows what the station reports:

- **Supported URL Parameters** - the limits the station can add to the code URL (`maxcost`, `maxenergy`, `maxtime`), or **None**.
- **QR Code Quality Setting** - **Available** when the station has a QR code quality setting, else **Not available**. **Not reported** means the station has not said.

When the card opens, it uses the station's last device model report from the past 24 hours, if there is one. Select **Check support** to ask the online station now. The CSMS sends GetVariables for `WebPaymentsCtrlr` and shows the answer with the time of the check. **Check support** sends a command to the station, so it needs the `stations:write` permission.

![Dynamic QR codes card after a support check](https://www.evtivity.com/screenshots/csms/station-qr-dynamic.png)

To enable dynamic QR codes:

1. Make sure the station is online.
2. Enter **Password validity (seconds)**, from 6 to 3600. The station shows each code for this long.
3. Enter **Password length**, from 6 to 32 characters.
4. Optionally, pick a **QR Code Quality**. It is sent only when you pick one. The field is disabled when the station reports no QR code quality setting.
5. Select **Enable**.

The fields start with the company defaults of Settings > Payment > Dynamic QR Codes (see [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings#dynamic-qr-codes)).

The CSMS sends the station its `WebPaymentsCtrlr` settings: a URL template that points to the portal, the TOTP version, the validity, the length, a new random shared secret and, when you picked one, the QR code quality. The card turns **On** only when the station accepts every required setting. The QR code quality is optional: when the station does not take it, the card says so and the station keeps its own quality. Each code then opens `/qr/:stationId/:evseId/:password/v1` on the portal.

The card shows **Link template on the station**, the URL template the station holds, with a copy button. The template uses the **Driver Portal URL** of Settings > Company Info, else the `PORTAL_URL` of the deployment. The station keeps it until the next **Enable** or **Update and rotate secret**. When the portal address has changed since, a note asks you to select **Update and rotate secret** to send the new template. When the portal address is `localhost`, `127.0.0.1` or `::1`, a warning says that phones cannot open it: set the **Driver Portal URL** to an address phones can reach first.

You can select **Enable** before a support check. When the station answers that it does not know `WebPaymentsCtrlr`, or its last report shows the component as not available, the CSMS shows that the station does not support dynamic QR codes and stores nothing.

**Update and rotate secret** sends the entered validity, length and QR code quality and the current portal address with a new shared secret. Codes made with the old secret stop working. Use it to change the settings or when the secret may have leaked.

**Disable** asks for confirmation, then turns dynamic QR codes off on the station and removes the stored secret. The portal refuses every code the station showed before. When the station is offline, the CSMS removes the secret at once, so its codes are refused.

A station can let the driver enter a maximum cost, energy, or time before it shows the code. The station adds them to the code URL as `maxcost`, `maxenergy` (Wh), and `maxtime` (seconds), and the session uses them as limits, the same as with a static QR code.

After a valid scan, the CSMS can ask the station to hold the EVSE for the driver for a short time. See **EVSE Hold After QR Scan** in [Dynamic QR Codes](https://www.evtivity.com/docs/csms/settings#dynamic-qr-codes).

### Pricing

View the active tariff resolved for this station, the pricing formula breakdown, and the full schedule of tariffs that apply at different times. Assign or remove a pricing group.

![Station pricing tab](https://www.evtivity.com/screenshots/csms/station-pricing.png)

### Local Auth List

Manage the station's local authorization list. Add driver tokens, remove entries, and push the curated list to the station via OCPP SendLocalList. Changes are database-only until you explicitly push. The tab shows to users with `stations:read` and `tokens:read`. See [Tokens](https://www.evtivity.com/docs/csms/tokens) for token management.

![Station local auth list tab](https://www.evtivity.com/screenshots/csms/station-local-auth-tab.png)

### Authorize Log

Visible to operators with the `drivers:read` permission. Cross-token forensic view filtered to this station: every Authorize attempt (and OCPP 1.6 StartTransaction without prior Authorize) the station has produced, with the matched token, matched driver, outcome (accepted / blocked / expired / concurrent_tx / no_credit / db_error), OCPP version, and a reason tag. Useful for diagnosing why a card was rejected at a specific station.

![Station authorize log tab](https://www.evtivity.com/screenshots/csms/station-authorize-log-tab.png)

### Reservations

Available when reservations are enabled in settings. View reservations for this station, create new ones, and cancel existing reservations.

![Station reservations tab](https://www.evtivity.com/screenshots/csms/station-reservations-tab.png)

### AI Insights

Lists the [automatic insights](https://www.evtivity.com/docs/csms/ai-insights#ai-insights-tab) about the station and its sessions, newest first, with their status. Click a row to open the insight. The tab shows to users with the `aiInsights:read` permission while AI Insights are on. The light bulb button above the assistant button opens this tab and pulses while an insight is open or its action waits for a decision.

### History

Per-station audit trail. Every operator-initiated change to the station (edits, command dispatches, approval changes) is recorded with the actor, the before/after state, and a timestamp.

![Station history tab](https://www.evtivity.com/screenshots/csms/station-history-tab.png)
