Generated from https://www.evtivity.com/docs/csms/station-status. Do not edit.

# Station Status

What the onboarding status and the station status mean, and how to approve, block and disable a station.

## Station Lifecycle

A station goes through four phases:

1. **Create** - Add the station in the CSMS with an identifier, site assignment, and connector configuration.
2. **Connect** - The station opens a WebSocket connection and sends a `BootNotification`. The CSMS registers the station and returns a heartbeat interval. A reboot does not change the station's availability, so a disable or a failed firmware install stays in place.
3. **Heartbeat** - The station sends periodic `Heartbeat` messages to confirm it is online. If heartbeats stop, the CSMS marks the station offline.
4. **Status Updates** - The station sends `StatusNotification` messages whenever a connector state changes (plug inserted, charging started, fault detected). OCPP 1.6 connector 0 and OCPP 2.x EVSE 0 report the status of the station itself, not a connector.

## Onboarding Status

New stations start with a **pending** onboarding status. Operators can approve or block stations from the station detail page.

| Status | Description |
|--------|-------------|
| pending | Awaiting operator approval. Station can connect via OCPP but cannot start charging sessions. |
| accepted | Approved and fully operational. |
| blocked | Rejected or suspended by operator. Station cannot connect via OCPP at all. |

### Connection Behavior

- **Pending** stations are allowed to connect over OCPP so operators can send configuration commands during onboarding. Charging is blocked at the API level (remote start requests are refused).
- **Blocked** stations are rejected at the WebSocket connection level. The station cannot connect, send messages, or receive commands.
- **Accepted** stations connect and operate normally.

### Approving and Blocking

- To approve a pending station, click **Approve** on the station detail page. A connected station is asked to boot again at once.
- To block a pending station, click **Reject** and confirm. The station's OCPP connection is terminated immediately.
- To unblock a blocked station, click **Unblock**. This sets the status back to pending. The station can reconnect but still requires approval before it can start charging sessions.

### Deleting a Station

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

### How Availability Is Computed

The CSMS computes each station's availability (available, unavailable, or faulted) from separate inputs: an operator disable, a security disable, the firmware install state, the status the station reports for itself, and the connector statuses. The first matching rule wins:

1. Disabled by an operator or after a critical security event: **unavailable**.
2. Failed firmware install, a station-reported fault, or any faulted connector: **faulted**.
3. Firmware install in progress, or the station reports itself unavailable: **unavailable**.
4. Otherwise: **available**.

The station reports its own status on OCPP 1.6 connector 0, on OCPP 2.x EVSE 0, or through `NotifyEvent` with the `ChargingStation` component and the `AvailabilityState` variable. Connector 0 and EVSE 0 describe the station itself. They never appear as a connector or port.

A reboot (`BootNotification`) does not reset availability. A disable or a failed firmware install stays in place until it is cleared.

### Enable and Disable a Station

Operators with the `stations:write` permission see an **Enable Station** or **Disable Station** button in the station detail header. **Disable Station** is a red button, because it stops new charging at the station.

1. Open the station detail page.
2. Click **Disable Station**. A confirmation dialog explains the effect.
3. Confirm. The CSMS marks the station unavailable and sends OCPP `ChangeAvailability` (Inoperative) to the station.

Drivers cannot start charging at a disabled station until you enable it. Sessions in progress are not stopped.

The header shows **Enable Station** when the station is disabled or its last firmware install failed. Enabling sends `ChangeAvailability` (Operative) and clears a failed firmware install.

To take a whole site out of service for a planned window, use a [maintenance window](https://www.evtivity.com/docs/csms/maintenance) instead.

### Security Auto-Disable

When a station reports a critical security event, the CSMS disables the station and sends OCPP `ChangeAvailability` (Inoperative), as it does for an operator disable. The `security.autoDisableOnCritical` setting controls this and is on by default. The **History** tab records the change with the triggering event. Click **Enable Station** to put the station back in service.

### Effect on Drivers

When the whole station is unavailable (disabled, installing firmware, failed firmware install, or a station-reported fault), the driver portal shows "This station is unavailable right now. Try another station." and no connector can be selected. Portal and guest start requests return `409 STATION_UNAVAILABLE`. OCPI `START_SESSION` commands from roaming partners return `REJECTED`. A single faulted connector blocks only that connector.

### API

`PATCH /v1/stations/:id` accepts `availability` set to `available` or `unavailable`. The CSMS computes `faulted`, so the API rejects it with `400`. Station list and detail responses include `statusReason` and `reportedStatus`. Portal station and EVSE endpoints include `stationUnavailable`.

## Connector Status Model

Each connector reports one of 13 distinct status values across the two protocols. OCPP 1.6 sends fine-grained statuses directly via `StatusNotification`. OCPP 2.1 sends only five coarse `StatusNotification` values (Available, Occupied, Reserved, Unavailable, Faulted) and conveys finer-grained activity through `chargingState` on `TransactionEvent` (Charging, EVConnected, SuspendedEV, SuspendedEVSE, Idle), which the CSMS writes back into the same connector status field.

### OCPP 1.6 Statuses

All 9 values come directly from `StatusNotification`.

| Status | Description |
|---|---|
| available | No vehicle connected, ready for a session |
| preparing | Cable connected, vehicle identified, energy not yet flowing |
| charging | Actively delivering energy to the vehicle |
| suspended_ev | Charging paused by the vehicle (e.g., battery full) |
| suspended_evse | Charging paused by the station (e.g., load management) |
| finishing | Charging session ended, cable still connected. Cleared when the driver unplugs. |
| reserved | Held for a specific driver via ReserveNow |
| unavailable | Taken out of service |
| faulted | Hardware or software error |

### OCPP 2.1 Statuses

Five coarse values come from `StatusNotification`. Six fine-grained values come from `chargingState` enrichment on `TransactionEvent`.

| Status | Source | Description |
|---|---|---|
| available | StatusNotification | No vehicle connected, ready for a session |
| occupied | StatusNotification | Cable connected; the connector is in use. `chargingState` carries the actual activity (charging, idle, etc.). On its own, `occupied` does not mean energy is flowing. |
| reserved | StatusNotification | Held for a specific driver via ReserveNow |
| unavailable | StatusNotification | Taken out of service |
| faulted | StatusNotification | Hardware or software error |
| charging | chargingState=Charging | Actively delivering energy to the vehicle |
| ev_connected | chargingState=EVConnected | Vehicle connected, no energy flowing: before charging starts, or after it ends until the driver unplugs. |
| suspended_ev | chargingState=SuspendedEV | Charging paused by the vehicle (e.g., battery full) |
| suspended_evse | chargingState=SuspendedEVSE | Charging paused by the station (e.g., load management) |
| idle | chargingState=Idle | Transaction active, vehicle not drawing power |
| discharging | chargingState=Discharging | Vehicle-to-grid (V2G) discharge in progress. Not a standard OCPP 2.1 value: it shows only for a station that sends it. |

After a session stops, OCPP 2.1 connectors stay at `occupied` (with `chargingState=EVConnected`) until the driver unplugs. The OCPP 1.6 equivalent of that post-stop state is `finishing`.
