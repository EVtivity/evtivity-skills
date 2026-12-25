Generated from https://www.evtivity.com/docs/troubleshooting/connector-status-stuck. Do not edit.

# A Connector Shows the Wrong Status

The status of a connector in the dashboard does not match the station.

## Before You Start

- You can open the station in the CSMS dashboard (permission `stations:read`).
- The station is online. An offline station has its own entry at the end of this page.

## Symptom

The **EVSE & Connectors** tab on a station shows a status that doesn't match physical reality:

- A connector still shows **Charging** several minutes after the driver pressed Stop.
- A connector shows **Occupied** or **EVConnected** long after the cable was unplugged.
- After a CSMS restart, every station's connector status looks frozen at whatever it was at restart time.

## Why It Happens

The connector badge on the dashboard reads `connectors.status` in the database. That field is only written when the station sends one of:

- `StatusNotification` (the canonical path)
- `TransactionEvent` with a `chargingState` value (OCPP 2.1 enrichment)

Some stations never send a follow-up `StatusNotification` after a state change. The badge then stays at whatever it was last set to until the next status report arrives. This is common:

- with some firmware after a remote stop
- after a network blip
- on certain OCPP 2.1 stations that bundle the post-stop state into `TransactionEvent` only

## Fix

1. Open the station and select the **EVSE & Connectors** tab.
2. Click the **Refresh connector status** icon (circular arrow) on the EVSE card.

The button dispatches an OCPP `TriggerMessage` to the station, waits up to ~10 seconds for the station to report back, and refreshes the dashboard with the latest value.

![EVSE & Connectors tab of a station with a refresh icon on each EVSE card](https://www.evtivity.com/screenshots/csms/station-connectors-tab.png)

The CSMS picks the right `requestedMessage` based on protocol and whether a transaction is active, because OCPP 2.1 splits the state across two channels:

- **OCPP 1.6** - always `TriggerMessage(StatusNotification)`. 1.6 statuses are already fine-grained (`Charging`, `Preparing`, `Finishing`, `SuspendedEV`, `SuspendedEVSE`), so a single StatusNotification gives the accurate state.
- **OCPP 2.1, active session** - `TriggerMessage(TransactionEvent)`. The 2.1 `StatusNotification` only carries the coarse connector-level value (`Occupied`); the fine-grained `chargingState` (`Charging`, `EVConnected`, `SuspendedEV`, etc.) lives on `TransactionEvent`. Triggering a fresh `TransactionEvent` returns the current `chargingState`, which the projection writes to `connectors.status`.
- **OCPP 2.1, no active session** - `TriggerMessage(StatusNotification)`. There's no transaction to refresh, so the connector-level value is all the station has.

The result lands in the same projection path as a spontaneous status update, so the dashboard refreshes the same way it would if the station had reported on its own.

## Two Drivers Cannot Start on the Same Connector

The CSMS enforces a server-side guard: starting a session is refused with `409 EVSE_IN_USE` whenever an active session already exists on that EVSE, regardless of what the connector badge currently says. So even if the badge is wrong for a while, a second driver attempting to start will still be rejected.

## If It Doesn't Work

- **Station offline.** The button is disabled when the station isn't connected. Get the station back online first; the badge will refresh automatically once it sends its first status report after reconnect.
- **Station rejected the trigger** (rare). The dashboard shows an error. Some firmware answers `NotImplemented` to `TriggerMessage`: no error shows and the badge keeps the cached value.
- **Status truly hasn't changed yet** - the station's actual state is what the badge says. Check the OCPP message log on the station detail page for recent inbound `StatusNotification` and `TransactionEvent` entries.

## Next Steps

- [A Charging Session Does Not End](https://www.evtivity.com/docs/troubleshooting/session-does-not-end), and new starts get `409 EVSE_IN_USE`
- [A Station Does Not Connect](https://www.evtivity.com/docs/troubleshooting/station-does-not-connect) and stays offline
