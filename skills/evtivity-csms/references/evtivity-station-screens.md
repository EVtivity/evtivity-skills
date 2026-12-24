Generated from https://www.evtivity.com/docs/basics/evtivity-station-screens. Do not edit.

# How EVtivity Updates Station Screens

Which screen slots EVtivity manages, what triggers an update, and what OCPP 1.6 stations show.

EVtivity supports all four layers of [How Station Screens Work](https://www.evtivity.com/docs/basics/station-display-messages), but its first-class implementation is for OCPP 2.x. The pipeline keeps the screen accurate while a session runs, without operator intervention. It degrades cleanly to vendor extensions on 1.6 hardware.

## The Six Slots EVtivity Manages

Operators edit eight state templates in the dashboard, but only six MessageState slots ever live on the station. The three "no transaction" connector statuses - Available, Occupied without an active session, and Reserved - all share the `Idle` slot, and EVtivity rewrites that slot's contents as the connector status changes.

| Template      | Triggered by                                       | MessageState | Slot id          |
|---------------|----------------------------------------------------|--------------|------------------|
| `available`   | ConnectorStatus -> Available                       | Idle         | 9000 (rewritten) |
| `occupied`    | ConnectorStatus -> Occupied with no active session | Idle         | 9000 (rewritten) |
| `reserved`    | ConnectorStatus -> Reserved                        | Idle         | 9000 (rewritten) |
| `charging`    | chargingState -> Charging                          | Charging     | 9001             |
| `suspended`   | chargingState -> SuspendedEV / SuspendedEVSE       | Suspended    | 9002             |
| `discharging` | None yet: OCPP 2.1 has no discharging chargingState | Discharging  | 9003             |
| `faulted`     | ConnectorStatus -> Faulted                         | Faulted      | 9004             |
| `unavailable` | ConnectorStatus -> Unavailable                     | Unavailable  | 9005             |

Slots 9004 and 9005 are pushed at every boot and persist on the station. Slots 9001, 9002, and 9003 are pushed when a `TransactionEvent` arrives and cleared when the charging state changes or the transaction ends. On OCPP 2.0.1 stations, slots 9002 and 9003 use the `Charging` MessageState.

## The Refresh Pipeline

**How a Display Message Reaches the Station**

- Station: sends status and transaction events, shows the message
- OCPP Server: adds a refresh job, sends SetDisplayMessage
- Worker: renders the text, skips unchanged content

Connections:

- Station <-> OCPP Server
- OCPP Server <-> Worker

EVtivity reacts to two kinds of OCPP triggers. It renders a Handlebars template with live data before it pushes the result to the charger: cost so far, energy delivered, elapsed time, station name and more.

1. **Connector status change.** On every `StatusNotification` that changes the connector status, for OCPP 1.6 and 2.x stations, the OCPP server adds a refresh job to the worker's `station-messages` job queue. The worker re-renders the Idle, Faulted, and Unavailable slots and pushes a fresh `SetDisplayMessage` if the content changed.
2. **Transaction event.** On `TransactionEvent.Started`, `Updated`, and `Ended`, the OCPP server adds a transaction job to the same queue. The worker renders slot 9001/9002/9003 with current cost and energy.

Events for the same station or session within half a second become one job. The jobs wait in the queue while the worker is down.

A worker cron (`station-message-charging-refresh`) fires every 30 seconds and re-renders the current slot of every active session on an online OCPP 2.x station. The displayed cost and energy therefore keep climbing while the EV charges. The interval is configurable via `stationMessage.charging.refreshSeconds`. Suspended, Discharging, Idle, Faulted, and Unavailable slots are event-driven and dispatch immediately, with no cron involved.

These changes queue one re-render of the affected online stations a few seconds later, so the screens update without waiting for the next status change:

- A setting that shows on the screens: the station message settings, company name, support phone, currency, price display or tax basis.
- A state template.
- A site's display language.

Every push is hashed and compared against the last value stored for that slot. Identical content is skipped, so Available `<->` Occupied churn during a quiet day doesn't flood the station with redundant `SetDisplayMessage` calls.

A slot counts as pushed only when the station answers `Accepted`. On OCPP 1.6, a `DataTransfer` answer of `UnknownVendorId` or `UnknownMessageId` also counts, since the station will never take it. A refusal, an error, a timeout or a closed connection records nothing, so the next trigger sends the slot again. While the station stays connected, the CSMS retries a failed push after 30 seconds, 2 minutes and 10 minutes, then waits for the next trigger. At every boot the CSMS forgets what the station showed and sends every slot again.

## How EVtivity Handles OCPP 1.6

OCPP 1.6 has no `SetDisplayMessage`, so EVtivity falls back to vendor extensions where the hardware supports them.

- **`DataTransfer` fallback.** EVtivity sends `DataTransfer` with `vendorId='com.evtivity'`, `messageId='PricingDisplay'`, and a JSON payload containing the rendered text (`{"pricing": "..."}`) - for the shared Idle slot and for event messages (`messageId='OneShotMessage'`). It re-renders on connect and on every connector status change (Available, Occupied, Reserved), in the station's display language, and skips unchanged text. Slots 9001-9005 are skipped on 1.6 stations because there is no general way to address them. A station without this vendor extension answers `UnknownVendorId` and keeps its firmware screen.
- **Vendor-specific config keys.** Some vendors drive the screen through OCPP configuration keys (IoCharger, several Asian DC fast-charger OEMs). Operators target those keys with a Configuration Template under **Settings -> Station Configurations** and push it on demand. EVtivity ships no vendor screen templates. Operators write templates that name the right keys (`QR0`, `connCode0`, `welcomeText`, etc.).

In both cases you trade portability for vendor lock-in. In a mixed fleet, some stations run with whatever default the firmware ships with. Screen messaging on 1.6 will never be as live or as deterministic as on 2.x.

## Next Steps

- [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates) to change the texts, the language and the refresh interval
- [Display Messages](https://www.evtivity.com/docs/csms/display-messages) to send a message to one station
