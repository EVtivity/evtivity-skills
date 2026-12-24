Generated from https://www.evtivity.com/docs/simulator/operating-modes. Do not edit.

# Standby and Chaos Mode

What simulated stations do on their own in standby mode and in chaos mode.

The simulator runs in one of two modes. `CSS_MODE` sets it, and the default is `standby`. See [Simulator Configuration](https://www.evtivity.com/docs/simulator/configuration#environment-variables).

## Standby Mode

Stations connect to the OCPP server and idle. They respond to CSMS commands and station actions triggered via the API. No autonomous behavior.

Use standby mode for manual testing and development.

## Chaos Mode

The ChaosOrchestrator reads the enabled simulated stations from the database, then runs autonomously: every `CSS_ACTION_INTERVAL_MS` (default 1 s) it picks **one** random action that's valid for the current station and connector state. A random plug-in starts a session journey: start after 5 to 30 seconds, stop after 2 to 15 minutes, unplug after 10 to 60 seconds. About half of the ticks run the next due journey step. Realistic traffic emerges over many ticks because the state-aware filter keeps each pick consistent with the wire.

Action pool (defined in `packages/css/src/chaos-orchestrator.ts`):

| Action | When the filter allows it |
|---|---|
| `plugIn` | State=available, no cable |
| `authorize` | State=available, no cable |
| `startCharging` | State=available with a cable plugged in (connector in Preparing / Occupied / EVConnected / SuspendedEV / SuspendedEVSE) |
| `suspendCharging`, `resumeCharging`, `stopCharging` | State=charging |
| `unplug` | State=charging, connector plugged-but-not-charging, or Finishing |
| `injectFault` | State=available, charging, or Finishing |
| `clearFault` | State=faulted |
| `goOffline` | Most states |
| `comeOnline` | State=disconnected, unavailable |
| `sendStatusNotification` | State=available, unavailable |
| `sendBootNotification`, `sendHeartbeat`, `sendMeterValues`, `sendNotifyEvent`, `sendDataTransfer` | All states (notifications, do not mutate connector state) |

When a connector is in `Finishing`, the filter restricts the chaos pool to `{unplug, goOffline, injectFault}`, the only spec-plausible actions on a post-stop cable-still-connected connector. This prevents a brief `charging → preparing → finishing` UI flash that would otherwise happen if chaos picked `authorize` while the post-stop StatusNotification was still in flight.

A typical end-to-end session emerges as: an early tick picks `plugIn` → some later tick picks `authorize` → another tick picks `startCharging` → much later a tick picks `stopCharging` → eventually a tick picks `unplug`. The intervals between these are random, driven by the journey waits, `CSS_ACTION_INTERVAL_MS` and the state filter.

Use chaos mode for load testing and demos.

### Fleet Sessions

About 1 in 8 chaos sessions at a public station start with an RFID card of a fleet that bills on account. It is a fleet RFID card, or the RFID card of a fleet member who has not opted out. The demo fleets then get new sessions every day, and their dashboard and Sessions tab stay current. The session goes through the normal Authorize and transaction messages, so account billing, the cost ceiling and the credit limit apply as for a real RFID card.

Chaos never uses these RFID cards:

- An inactive, revoked, expired or prepaid RFID card
- An RFID card of an inactive or erased driver
- An RFID card its fleet cannot bill
- Any fleet RFID card while Fleets is off

Depot stations keep their own fleet's vehicles, and free vend sites get no fleet sessions. Chaos never drives conformance (OCTT) stations.

When the CSMS refuses a fleet's RFID card, for example at the fleet credit limit, chaos leaves that RFID card alone for 15 minutes. The wait doubles after each refusal in a row, up to 4 hours.

> **Warning:**
>
> Chaos mode and a large number of simulated stations need large database storage. Every OCPP message is a row in `ocpp_message_logs`, heartbeats included, and every meter reading is a row in `meter_values`. Every enabled simulated station stays connected and sends heartbeats, also in standby mode. On a test network of about 2,000 simulated stations the database reached 90 GB: 57 GB in `ocpp_message_logs` and 32 GB in `meter_values`. See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) to plan storage and lower the retention.

## Example

`CSS_ACTION_INTERVAL_MS` sets how much traffic chaos mode makes over all stations together:

- `1000` (the default): 60 s / 1 s = 60 ticks a minute. About half of them, 30, run a due journey step.
- `3000` (set by Docker Compose): 60 s / 3 s = 20 ticks a minute. About 10 run a due journey step.

## Next Steps

- [Automatic Simulation](https://www.evtivity.com/docs/simulator/automatic-simulation) to keep cars charging at one site only
- [Simulator Configuration](https://www.evtivity.com/docs/simulator/configuration) to set the mode and the interval
- [Data Retention](https://www.evtivity.com/docs/configuration/data-retention) to plan the storage
