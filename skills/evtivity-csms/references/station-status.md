Generated from https://www.evtivity.com/docs/csms/station-status. Do not edit.

# Station Status

What the onboarding status and the station status mean, and how to approve or block a station.

A station has two statuses. The onboarding status says whether you let it join your network. The station status says whether drivers can charge there now.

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
- To block a station of any other status, click **Block Station** on its **Details** tab and confirm. See [Block a Station](https://www.evtivity.com/docs/csms/station-disable#block-a-station).
- To unblock a blocked station, click **Unblock**. This sets the status back to pending. The station can reconnect but still requires approval before it can start charging sessions.

## Station Status

The station list, the station detail page, the site **Stations** and **Layout** tabs, and the fleet **Stations** tab show one status per station. Station-level conditions come first. Otherwise the status summarizes the connectors in this order: charging, EV connected, reserved, faulted, unknown, available, unavailable. **Charging** shows only while a connector charges or a session runs at a connector with a vehicle on it. A vehicle that is plugged in without charging shows **EV Connected**. **Available** shows while at least one EVSE is free, also when another one is out of service.

Hover the status badge to see why a station is unavailable or faulted. The **Status** row on the **Details** tab shows the same reason.

| Reason | Status | Cause |
|--------|--------|-------|
| Disabled by an operator | unavailable | An operator clicked **Disable Station** |
| Disabled after a critical security event | unavailable | The station sent a critical `SecurityEventNotification` |
| Firmware install failed | faulted | The last firmware install failed |
| The station reports a fault | faulted | The station reported `Faulted` for itself |
| A connector reports a fault | faulted | At least one connector is faulted, and no other connector is in use or reserved |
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

### Effect on Drivers

When the whole station is unavailable (disabled, installing firmware, failed firmware install, or a station-reported fault), the driver portal shows "This station is unavailable right now. Try another station." and no connector can be selected. Portal and guest start requests return `409 STATION_UNAVAILABLE`. OCPI `START_SESSION` commands from roaming partners return `REJECTED`. A single faulted connector blocks only that connector.

### API

`PATCH /v1/stations/:id` accepts `availability` set to `available` or `unavailable`. The CSMS computes `faulted`, so the API rejects it with `400`. Station list and detail responses include `statusReason` and `reportedStatus`. Portal station and EVSE endpoints include `stationUnavailable`.

## Next Steps

- [Disable, Block or Delete a Station](https://www.evtivity.com/docs/csms/station-disable) to take it out of service or put it back
- [Approve or Reject a Station](https://www.evtivity.com/docs/setup/station-approval) to set the policy for new stations
- [Connector Status](https://www.evtivity.com/docs/csms/connector-status) for every connector status
