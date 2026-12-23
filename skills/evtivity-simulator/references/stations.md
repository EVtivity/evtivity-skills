Generated from https://www.evtivity.com/docs/simulator/stations. Do not edit.

# Managing Simulated Stations

Create, enable, and disable simulated charging stations through the CSMS dashboard.

## Overview

Simulated stations are paired with a real `charging_stations` record in the CSMS database. The pair always exists together: the `charging_stations` row carries identity (vendor, model, OCPP version, security profile), and the `css_stations` row carries simulator runtime config (target URL, credentials, enabled flag).

## How Simulated Stations Work

1. Every simulated station has a row in `charging_stations` with `is_simulator = true` and a paired row in `css_stations` keyed by station ID.
2. The two rows are linked by a foreign key with cascade delete. Removing the `charging_stations` row removes its `css_stations` row automatically.
3. When the `css_stations` row has `enabled = true`, the SimulatorManager creates a StationSimulator instance that connects to the OCPP server.
4. The station sends a BootNotification, receives its configuration, and begins sending heartbeats and status notifications.
5. The CSMS treats the simulated station exactly like a physical station.

## Create a Simulated Station

There are two paths. Both result in the same paired-row state.

### Toggle an existing station

In the CSMS dashboard, open any station detail page, click **Edit** on the **Details** tab, check **Simulator station**, and click **Save**. The PATCH on `/v1/stations/:id` creates a `css_stations` row (or re-enables an existing one) with sensible defaults pulled from the `charging_stations` row. The simulator connects within five seconds.

When the station is a real station, **Save** first opens **Use This Station for the Simulator?**. The simulator then connects with the station ID and a new password, so the real station can no longer connect, and the simulator test driver's RFID cards are accepted at the station. Click **Mark as Simulator** to go ahead. Do this only for a station that is not in service.

Unchecking **Simulator station** sets `enabled = false` on the `css_stations` row. The SimulatorManager reaps the running simulator on its next sync cycle. The `css_stations` row is preserved so a re-enable keeps the previous targetUrl, password, and certs.

### Create directly via the simulator API

Use `POST /v1/css/stations` to create both rows in a single request. If the station ID is new, the endpoint inserts a `charging_stations` row with `is_simulator = true`. If a non-simulator row already exists, the endpoint flips the flag instead. The body accepts:

- **stationId** - The OCPP station ID (required)
- **ocppProtocol** - `ocpp1.6`, `ocpp2.0.1` or `ocpp2.1`
- **securityProfile** - 0, 1, 2, or 3
- **targetUrl** - WebSocket endpoint the simulator connects to. It must be an address the CSMS is set up with: `OCPP_SERVER_URL`, `OCPP_TLS_SERVER_URL` or `OCPP_STATION_TLS_URL`, with the same path. For any other address, the API answers 400 `VALIDATION_ERROR`. To connect simulated stations through a Local Controller, see [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try).
- **password** - For Basic Auth and TLS + Basic Auth stations. Without a password on security profile 1 or 2, the API generates a 20-character password, stores its hash for the CSMS, and gives the same password to the simulator, so the station connects at once. A given password must have 16 to 20 characters for OCPP 1.6 and 16 to 40 for OCPP 2.0.1 and 2.1, otherwise the API answers 400 `VALIDATION_ERROR`. When the station already exists, the password goes through the normal credential change: an online station must accept it, otherwise the API answers 502.
- **clientCert / clientKey / caCert** - For Mutual TLS stations
- **model**, **serialNumber**, **firmwareVersion** - Identity fields stored on `charging_stations`
- **evses** - Array of EVSE definitions for `css_evses`

All multi-table writes are wrapped in a transaction so partial state cannot persist on failure.

## Enable a Station

When a CSS station is enabled (toggle on, or `enabled = true` on the row):

1. The SimulatorManager's sync cycle (every 5 seconds) sees the new enabled row.
2. It creates a StationSimulator instance and registers it with the clock-aligned scheduler.
3. The simulator opens a WebSocket connection to the OCPP server at the row's targetUrl.
4. The station sends BootNotification and waits for the CSMS to accept it.
5. After acceptance, StatusNotification messages are sent for all connectors.
6. The heartbeat timer starts at the interval specified by the CSMS.

The Redis `css_commands` channel is used for action commands (plug in, start charging, inject fault) on already-running simulators, not for connect/disconnect.

## Disable a Station

When a CSS station is disabled (toggle off, or `enabled = false` on the row):

1. The SimulatorManager's sync cycle (every 5 seconds) detects the row is no longer in the active set.
2. The manager calls `stop()` on the StationSimulator, which closes the WebSocket gracefully.
3. The CSMS detects the disconnection and marks the station as offline.
4. The `css_stations` row is preserved with `enabled = false`. Re-enabling reuses the existing config.

## Delete a Simulated Station

Deleting the `charging_stations` row cascades to remove the paired `css_stations` row, all `css_evses`, `css_config_variables`, and any related simulator state. The dashboard has no permanent delete: **Block Station** keeps the `charging_stations` row, blocks its connections and disables the simulator. To remove only the simulator, use `DELETE /v1/css/stations/:stationId`.

## Real Stations on a Simulator Row

A real charging station can connect with the station ID of a station marked as a simulator, for example after you replace a simulated station with hardware. Both pass the same credentials, so the real station and the simulator would keep taking the connection from each other. To tell them apart, the simulator sends the header `x-evtivity-simulator: css` on every connection. The header is not a credential: a station that sends it only keeps the simulator flag.

On every successful connection to a station marked as a simulator, the OCPP server decides:

| Simulator header | Security profile | Paired simulator | Result |
|------------------|------------------|------------------|--------|
| Yes | Any | Any | Simulator. The first connection with the header records that the simulator owns this station ID. |
| No | 1, 2, or 3 | None, disabled, or already seen with the header | Automatic fix |
| No | 1, 2, or 3 | Enabled and never seen with the header | Conflict |
| No | 0 | Any | Conflict |

The OCPP server accepts the connection in every case. The check never changes the authentication result.

### Automatic Fix

A station that authenticated with a password or a certificate, sent no header, and could not have come from a current simulator is a real station. The CSMS then:

1. Clears the simulator flag on the station.
2. Disables the paired simulator. The SimulatorManager stops it at its next sync cycle.
3. Writes the event `simulator_self_healed` to the connection log on the station **Security** tab, and a `simulator_toggled` audit row (actor `ocpp`) to the **History** tab.

### Conflict

The CSMS does not clear the flag on its own in two cases:

- Security profile 0 (`unauthenticated_profile`): the connection has no credentials, so any device can claim the station ID.
- An enabled simulator that never connected with the header (`simulator_not_verified`): a simulator of an earlier release sends no header.

The CSMS records the time of the conflict and writes the event `simulator_conflict` with the reason to the connection log. The simulator flag stays. When the simulator next connects with the header, the CSMS clears a conflict recorded before that.

### Confirm a Real Station

A station with a conflict shows a warning on its detail page: "On *time* a connection that did not come from the simulator reached this station." If a real charging station uses this station ID:

1. Click **This is a real station**.
2. Confirm in the **Confirm a Real Station** dialog.

The CSMS clears the simulator flag and the conflict, disables the paired simulator, and writes a `simulator_toggled` audit row with your user. The button needs the `stations:write` permission. To use the simulator again later, edit the station and turn the simulator back on. Changing the simulator setting on the station also clears a conflict.

## OCPP 1.6, 2.0.1 and 2.1 Support

The simulator supports OCPP 1.6, 2.0.1 and 2.1. The version is determined by the `ocppProtocol` field on the charging station record. A simulated station offers only its own version when it connects.

| Feature | OCPP 1.6 | OCPP 2.0.1 and 2.1 |
|---------|----------|----------|
| BootNotification | Supported | Supported |
| StatusNotification | 9 statuses | 5 statuses |
| Transactions | StartTransaction / StopTransaction | TransactionEvent |
| Configuration | ChangeConfiguration / GetConfiguration | SetVariables / GetVariables |
| Meter values | MeterValues action | TransactionEvent Updated |
| Heartbeat | Supported | Supported |
| Reset | Hard / Soft | Immediate / OnIdle |

### OCPP 2.0.1 mode

An OCPP 2.0.1 simulated station runs the same station logic as a 2.1 station and sends only what OCPP 2.0.1 defines:

- Messages that exist only in OCPP 2.1 are never sent. A CSMS command that exists only in OCPP 2.1 is answered with `NotImplemented`.
- Fields and values that exist only in OCPP 2.1 are left out of its messages or mapped to their OCPP 2.0.1 equivalent, such as a 2.1-only trigger reason.
- Meter values with a measurand OCPP 2.0.1 does not define are left out.
- A simulator API action under `/v1/css/actions/v21/` whose message exists only in OCPP 2.1 answers `400 OCPP_VERSION_MISMATCH`. The other 2.1 actions run on 2.0.1 stations.

To add an OCPP 2.0.1 simulated station, create a station with **OCPP Version** set to OCPP 2.0.1 and turn on **Simulator station**, or call `POST /v1/css/stations` with `ocppProtocol` set to `ocpp2.0.1`. The demo data includes OCPP 2.0.1 stations: a third of its OCPP 2.x stations use OCPP 2.0.1.

## Internal State

Each simulated station maintains internal state that mirrors what a real station would track. Identity fields (vendor, model, OCPP protocol, security profile, serial number, firmware version) live on the paired `charging_stations` row. Simulator runtime tables hold the rest:

- **Configuration variables** - Stored in `css_config_variables`, updated via SetVariables/ChangeConfiguration
- **Charging profiles** - Stored in `css_charging_profiles`, set via SetChargingProfile
- **Local auth list** - Stored in `css_local_auth_entries`, managed via SendLocalList
- **Installed certificates** - Stored in `css_installed_certificates`
- **Display messages** - Stored in `css_display_messages`
- **Reservations** - Stored in `css_reservations`
- **Active transactions** - Stored in `css_transactions`

The SimulatorManager joins `charging_stations` and `vendors` when it loads station config so the simulator's BootNotification carries the right vendor and model values without duplicating them on the simulator side.

The BootNotification also carries the SIM card of the station's modem when it has one: OCPP 2.0.1 and 2.1 in `chargingStation.modem` (`iccid`, `imsi`), OCPP 1.6 as `iccid` and `imsi`. The simulator takes it from the `CSS_STATION_SIMS` environment variable, else from the SIM attached to the station, else from the ICCID and IMSI stored on the station. It reads them when the simulated station starts. A station without a SIM sends none of these fields. A boot that reports the SIM the CSMS already holds changes no SIM, attachment or confirmation, so you can test the station SIM features without a real charger.

## API Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/v1/css/stations` | List all CSS station records |
| GET | `/v1/css/stations/:stationId` | Get one CSS station record |
| POST | `/v1/css/stations` | Create both rows. Auto-creates the `charging_stations` row when missing or flips `is_simulator` on an existing row. |
| PATCH | `/v1/css/stations/:stationId` | Update simulator runtime fields. Identity changes (model, ocppProtocol, securityProfile, serialNumber, firmwareVersion) route to `charging_stations`. `password` and `securityProfile` behave as on `PATCH /v1/stations/:id`: no downgrade while the station is online (400 `SECURITY_PROFILE_DOWNGRADE`), and an online upgrade stays pending until the station reconnects with the new profile. |
| DELETE | `/v1/css/stations/:stationId` | Remove the simulator row. The paired `charging_stations` row is preserved. |
| POST | `/v1/css/stations/:stationId/enable` | Enable the simulator row |
| POST | `/v1/css/stations/:stationId/disable` | Disable the simulator row |
| PATCH | `/v1/stations/:id` | Toggling `isSimulator` true/false syncs the `css_stations` row (create + enable, or disable). |
| POST | `/v1/stations/:id/confirm-real-station` | Confirm a real station: clears the simulator flag and the conflict, and disables the paired simulator. Requires `stations:write`. |

The simulator station endpoints never return `password` or `clientKey`. Their responses carry `hasPassword` and `hasClientKey` instead.

## Notes

- CSS stations do not require physical hardware. They exist entirely in software.
- The SimulatorManager subscribes to Redis pub/sub for action commands and polls the database every 5 seconds to detect new, removed, or disabled stations.
- A TLS reachability check runs each cycle. If the OCPP TLS server is unreachable, the SimulatorManager retries on the next cycle so a server coming online is picked up without restarting CSS.
- In chaos mode, the ChaosOrchestrator reads the stations with `is_simulator = true` that have an enabled `css_stations` row. It creates no rows. The seed, the dashboard toggle, and the simulator API pair stations.
- Security Profile 3 stations connect to the TLS OCPP endpoint with client certificates.
