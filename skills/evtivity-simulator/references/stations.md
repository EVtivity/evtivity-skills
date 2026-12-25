Generated from https://www.evtivity.com/docs/simulator/stations. Do not edit.

# Managing Simulated Stations

Create, enable, and disable simulated charging stations through the CSMS dashboard.

## Overview

Simulated stations are paired with a real `charging_stations` record in the CSMS database. The pair always exists together: the `charging_stations` row carries identity (vendor, model, OCPP version, security profile), and the `css_stations` row carries simulator runtime config (target URL, credentials, enabled flag).

## In This Section

- [Real Stations Marked as Simulators](https://www.evtivity.com/docs/simulator/real-stations): Clear the simulator flag when a real station connects with the ID of a simulated one.
- [Simulated Station Reference](https://www.evtivity.com/docs/simulator/station-reference): OCPP version differences, stored state and API endpoints of simulated stations.

## Before You Start

- You have the `stations:write` permission.
- The simulator runs. Docker Compose starts it with the other services. In development, see [Running the Simulator](https://www.evtivity.com/docs/simulator/overview#running-the-simulator).

## How Simulated Stations Work

1. Every simulated station has a row in `charging_stations` with `is_simulator = true` and a paired row in `css_stations` keyed by station ID.
2. The two rows are linked by a foreign key with cascade delete. Removing the `charging_stations` row removes its `css_stations` row automatically.
3. When the `css_stations` row has `enabled = true`, the SimulatorManager creates a StationSimulator instance that connects to the OCPP server.
4. The station sends a BootNotification, receives its configuration, and begins sending heartbeats and status notifications.
5. The CSMS treats the simulated station exactly like a physical station.

## Create a Simulated Station

There are two ways, with the same result: a pair of rows.

### Toggle an Existing Station

1. Open the station in the CSMS dashboard.
2. On the **Details** tab, click **Edit**.
3. Check **Simulator station**.
4. Click **Save**.

The PATCH on `/v1/stations/:id` creates a `css_stations` row, or re-enables an existing one. Its defaults come from the `charging_stations` row. The simulator connects within five seconds.

When the station is a real station, **Save** first opens **Use This Station for the Simulator?**. The simulator then connects with the station ID and a new password, so the real station can no longer connect. The station also accepts the simulator test driver's RFID cards. Click **Mark as Simulator** to go ahead. Do this only for a station that is not in service.

Unchecking **Simulator station** sets `enabled = false` on the `css_stations` row. The SimulatorManager reaps the running simulator on its next sync cycle. The `css_stations` row is preserved so a re-enable keeps the previous targetUrl, password, and certs.

### Create Directly with the Simulator API

Use `POST /v1/css/stations` to create both rows in a single request. If the station ID is new, the endpoint inserts a `charging_stations` row with `is_simulator = true`. If a non-simulator row already exists, the endpoint flips the flag instead. See [Fields of a New Station](https://www.evtivity.com/docs/simulator/station-reference#fields-of-a-new-station) for the body.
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

Deleting the `charging_stations` row cascades to remove the paired `css_stations` row, all `css_evses`, `css_config_variables`, and any related simulator state. In the dashboard, **Delete** shows only for a station that never connected and has no records. For every other station, use **Block Station**. It keeps the `charging_stations` row, blocks its connections and disables the simulator. **Unblock** turns the simulator on again. To remove only the simulator, use `DELETE /v1/css/stations/:stationId`.

## Notes

- CSS stations do not require physical hardware. They exist entirely in software.
- The SimulatorManager subscribes to Redis pub/sub for action commands and polls the database every 5 seconds to detect new, removed, or disabled stations.
- A TLS reachability check runs each cycle. If the OCPP TLS server is unreachable, the SimulatorManager retries on the next cycle so a server coming online is picked up without restarting CSS.
- In chaos mode, the ChaosOrchestrator reads the stations with `is_simulator = true` that have an enabled `css_stations` row. It creates no rows. The seed, the dashboard toggle, and the simulator API pair stations.
- Security Profile 3 stations connect to the TLS OCPP endpoint with client certificates.

## Next Steps

- [Simulator Actions](https://www.evtivity.com/docs/simulator/actions) to plug in a car and start a session
- [Automatic Simulation](https://www.evtivity.com/docs/simulator/automatic-simulation) to keep cars charging at a site
- [Try It Without a Charger](https://www.evtivity.com/docs/csms/local-controller-try) to connect simulated stations through a Local Controller
