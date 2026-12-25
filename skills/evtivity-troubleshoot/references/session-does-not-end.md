Generated from https://www.evtivity.com/docs/troubleshooting/session-does-not-end. Do not edit.

# A Charging Session Does Not End

The car is gone, but the session is still active and blocks the EVSE.

## Before You Start

- You have the permission `sessions:write`.
- The station is online. An offline station has its own entry at the end of this page.

## Symptom

A charging session shows as **active** in the dashboard but has clearly ended in the real world:

- The driver unplugged hours ago, but the session is still running.
- Energy stopped accumulating, the connector is back to **Available**, but the session is still listed as active.
- A new driver tries to start on the same EVSE and gets `409 EVSE_IN_USE` even though the connector is empty.
- A test or simulator session never received a proper stop and is still listed as active.

## Why It Happens

A charging session is normally closed in the CSMS when one of these arrives from the station:

- `TransactionEvent` with `eventType: Ended` (OCPP 2.1)
- `StopTransaction` (OCPP 1.6)
- The result of an operator-initiated `RequestStopTransaction`

If the station never sends one of these, the session record stays `active` until the CSMS ends it: when a new transaction starts on the EVSE, when the station boots and reports the connector Available, or after 24 hours without an update from an offline or silent station. In the first two cases, the session is billed until the last thing the station reported about it. After 24 hours without an update, the session becomes faulted, is not billed, and its hold is released. Common causes:

- Firmware bug or network drop right at session end so the stop event was never delivered.
- Station crashed or lost power without flushing its buffered events.
- A simulator or test fixture was killed before it sent the stop event.
- The station was rebooted while a session was still active.

The active session record blocks new starts on the same EVSE - the `EVSE_IN_USE` guard refuses a second start until the first session is closed.

## Fix

1. Open the station and select the **EVSE & Connectors** tab.
2. Click the red **Stop Active Session** icon (square in a circle) on the EVSE row.
3. Confirm the prompt. The CSMS dispatches an OCPP `RequestStopTransaction` to the station for that transaction.

![EVSE & Connectors tab of a station with the refresh and stop icons on each EVSE row](https://www.evtivity.com/screenshots/csms/station-connectors-tab.png)

When the station acknowledges, it sends back the missing end event and the session is closed normally. Final cost, energy, and duration are computed the same way as a driver-initiated stop.

The button is enabled while the station is online. If the EVSE has no active session, it reports that there is nothing to stop.

## If It Doesn't Work

- **Station offline.** The button is disabled while the station is offline. Bring the station online, or open the session and click **End Session**. The CSMS then ends and bills it at its last metered energy, without the station.
- **Station rejected the stop.** Some firmware refuses `RequestStopTransaction` if it has already cleared its own transaction state. When the station answers `Rejected` with reason `TxNotFound`, the CSMS ends the session the normal way (completed at its last metered energy, with final cost and receipt). Any other rejection leaves the session active, and the dashboard still shows **Stop request sent**: check the station's OCPP message log for the reply. Power-cycle the station; on reconnect it usually emits a fresh `StatusNotification` and the missing end event.
- **No active session on this EVSE.** The button reports `No active session on this EVSE`. The session you're seeing might belong to a different EVSE on the same station - check the Sessions tab and locate the EVSE the session was started on.

## Stops the CSMS Sends Itself

The CSMS stops a session on its own when it must not go on, for example because the payment failed. If the station refuses this stop, the CSMS sends it again after 2, 5 and 10 seconds. While the station keeps reporting the session, the CSMS repeats the stop once a minute. A station that refuses every stop charges on without a payment. Block it or switch it off, and contact its manufacturer.

## Next Steps

- [A Connector Shows the Wrong Status](https://www.evtivity.com/docs/troubleshooting/connector-status-stuck), even though no session is active
- [A Session Was Not Billed](https://www.evtivity.com/docs/troubleshooting/session-not-billed) because the CSMS could not end it
- [Sessions](https://www.evtivity.com/docs/csms/sessions): the statuses and the session detail page
