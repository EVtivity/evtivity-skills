Generated from https://www.evtivity.com/docs/csms/reservations. Do not edit.

# Reservations

Reserve connectors for drivers and manage reservation lifecycle.

## Overview

Reservations allow drivers or operators to reserve a specific EVSE at a station for a future time. The CSMS sends OCPP ReserveNow commands to stations and tracks the reservation through its lifecycle.

![Reservations list](https://www.evtivity.com/screenshots/csms/reservations-list.png)

## In This Section

- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees): Charge drivers for late cancellations, no-shows and holding a connector.

## Create a Reservation

1. Navigate to **Reservations** in the sidebar.
2. Click **Create Reservation**.
3. Select a station and EVSE.
4. Select a driver (optional).
5. Set the start time and expiry time.
6. Click **Create**.

![Create reservation](https://www.evtivity.com/screenshots/csms/reservations-create.png)

### Scheduled Reservations

If the start time is in the future, the reservation is created with a **scheduled** status. The CSMS does not send the OCPP ReserveNow command immediately. Instead, a background worker job fires at the scheduled start time, sends ReserveNow to the station, and updates the status to **active**. The expiry check also activates a scheduled reservation whose start time has passed, so a lost activation job does not leave it scheduled.

A scheduled reservation counts as held on the station only once the station accepts ReserveNow. If the station refuses it, the reservation is cancelled without a fee.

### Immediate Reservations

If the start time is now or in the past, the CSMS sends ReserveNow to the station and waits for the answer. The station must be online.

- The station accepts: the reservation is **active** and the station holds the EVSE.
- The station refuses: the reservation is cancelled as **Station rejected: occupied** or **Station rejected**, with no fee. The API answers `400 RESERVATION_REJECTED`.
- The station does not answer: the reservation is cancelled as **Station did not respond**, with no fee. The CSMS also sends CancelReservation, so a late acceptance does not keep the EVSE held. The API answers `504 RESERVATION_TIMEOUT`.

ReserveNow carries the token bound to the reservation. A new reservation binds the driver's most recently used active token, so the driver's RFID card starts on the held EVSE. A driver without a token is reserved under the driver ID, the same ID a portal start uses.

Two reservations created at the same moment for the same window cannot both succeed. The second one gets `409 RESERVATION_CONFLICT`.

## Batch Reservations

For reserving multiple stations at once on behalf of a fleet, use the **Bulk Reservations** tab on the fleet detail page. The same date controls and conflict checks apply, and each slot can be assigned to a different driver.

See [Fleets &rarr; Bulk Reservations](https://www.evtivity.com/docs/csms/fleets#bulk-reservations) for the full workflow.

## Reservation Detail

Click any reservation in the list to view its detail page.

![Reservation detail](https://www.evtivity.com/screenshots/csms/reservation-detail.png)

### Insight and Explain

The **AI Insights** tab lists the [AI insights](https://www.evtivity.com/docs/csms/ai-insights#reservation-insights) about the reservation. The light bulb button above the assistant button opens it and pulses while an insight is open. Reservation insights cover a station that refused or never confirmed the hold, a no-show, a station cancel that failed, a failed fee, and a station that faulted during the hold. **Explain** opens the AI assistant about this reservation. It shows for an expired reservation, a reservation cancelled for a station reason, and a reservation with a failed fee. The tab, the button, and **Explain** show only while reservations are turned on.

![Reservation insight](https://www.evtivity.com/screenshots/csms/reservation-insight.png)

### Tabs

The detail page has the following tabs:

- **Details** - station, EVSE, driver, token (linked to its detail page when bound), time range, current status, and the cancel action.
- **Session** - the linked charging session when one exists (status `in_use` or `used`).
- **History** - paginated `reservation_audit_log` with the action (see the table below), the actor name (operator or driver, linked to their detail page), and a field-by-field diff of `driverId`, `tokenId`, `evseId`, `expiresAt`, and `status`.
- **OCPP Logs** - the OCPP ReserveNow / CancelReservation commands the CSMS dispatched for this reservation, with their results. RFID card values in the commands show as `[redacted]` without `tokens:read`, and costs, prices, and display message text without `sessions:read`.
- **AI Insights** - the AI insights about the reservation, for users with the `aiInsights:read` permission while AI Insights are on.

## Audit Trail

Every reservation mutation writes to `reservation_audit_log`. The History tab on the detail page is the operator-facing view; the same data is exposed via `GET /v1/reservations/:id/audit`.

| Action | Triggered by |
|--------|--------------|
| `created` | Operator POST, portal POST, or fleet bulk POST |
| `activated` | The worker sent ReserveNow for a scheduled reservation at its start time |
| `updated` | Operator PATCH that changed `driverId`, `tokenId`, `evseId`, or `expiresAt`, operator reassign to a different station, or an edit the station did not answer, after which the CSMS sent the previous hold again |
| `cancelled` | Operator, driver, or system cancel - see the cancellation metadata section below |
| `station_rejected` | The station refused ReserveNow or did not answer. The reason names which |
| `station_cancel_failed` | The station refused CancelReservation, did not answer, or was offline. The reservation stays cancelled |
| `station_faulted` | The station went offline or a connector faulted during the hold. The reservation is cancelled without a fee |
| `expired` | Expiry cron (`expires_at` passed) or station-reported `ReservationStatusUpdate(Expired)`. The reason says whether it was a no-show |
| `used` | A linked charging session started (`active → in_use`) or ended (`in_use → used`) |
| `taken_by_other` | Another driver started a session on the held EVSE. The holder is notified and no no-show fee applies |
| `fee_charged` | A cancellation or no-show fee was charged |
| `fee_failed` | A fee charge failed: declined, no payment method, or a provider error |
| `session_failed` | A charging session linked to this reservation ended in `faulted` or `failed` state. Written from every fault path: stale-session sweep, `EVConnectTimeout` on start, payment-gate eager cleanup, and the `TransactionEvent.Ended` handler. The reservation status itself stays `in_use` - the audit row records that the attempt did not produce a billable session, with the fault reason in the notes column. |

Each audit row includes the actor (`operator`, `driver`, or `system`) with the linked user or driver, and a before/after diff for any of the mutable fields above.

## Cancel a Reservation

1. Open the reservation detail page.
2. Click **Cancel Reservation**.
3. In the confirmation dialog, optionally tick **Charge cancellation fee** (operator opt-in, defaults to off) and add a free-text note describing why you are cancelling.
4. Confirm the cancellation.

The CSMS saves the cancellation first. For an active reservation it then sends an OCPP CancelReservation command to the station and waits for the answer. A scheduled reservation never reached the station, so its cancellation is database-only. Either way, the cancel writes the actor and reason metadata described below.

When the station refuses the cancel, does not answer, or is offline, the reservation stays cancelled. The **History** tab records **Station cancel failed**, and the API response carries `warning: station_cancel_failed`. The station can still hold the EVSE until the reservation expires.

The API (`DELETE /v1/reservations/{id}`) answers `404 RESERVATION_NOT_FOUND` for an unknown reservation or one at a site you cannot access, and `400 RESERVATION_NOT_ACTIVE` when the reservation is not active or scheduled.

## Edit and Reassign

**Reassign Station** moves an active or scheduled reservation to another station. To change the EVSE on the same station, edit the reservation instead. Edit and reassign run the same checks as a create:

- The new window or station must not overlap another reservation (`409 RESERVATION_CONFLICT`).
- A cancelled, expired, or used reservation cannot be edited or reassigned (`RESERVATION_NOT_ACTIVE`).
- For an active reservation, the CSMS sends ReserveNow again with the new values. On an edit, a refusal or a missing answer keeps the previous values. On a reassign, the new station must accept first. The CSMS then moves the reservation and sends CancelReservation to the old station.
- A scheduled reservation moves in the database only. The worker sends ReserveNow at the start time.

## Cancellation Metadata

Every cancelled reservation carries four audit fields:

| Field | Description |
|-------|-------------|
| `cancelled_by` | Who killed it - `driver`, `operator`, or `system` |
| `cancel_reason` | Typed enum (see below) describing why |
| `cancel_note` | Optional operator free-text note (max 500 chars) |
| `cancellation_fee_cents` | Fee actually charged (`0` when waived, no payment method, or charge attempt failed) |

Cancel reasons, with the label the dashboard shows:

| Reason | Label | When it fires |
|--------|-------|---------------|
| `driver_initiated` | **Driver cancelled** | Driver cancelled from the portal |
| `operator_manual` | **Operator cancelled** | Operator cancelled from the dashboard |
| `expired_no_show` | **Expired (no-show)** | Reservation reached `expires_at` without being used |
| `station_rejected_occupied` | **Station rejected: occupied** | Station replied `Occupied` to ReserveNow |
| `station_rejected_other` | **Station rejected** | Station replied with another non-Accepted status, or the command could not be sent |
| `station_no_response` | **Station did not respond** | Station did not answer ReserveNow, or the station went offline before the command reached it |
| `station_offline_at_activation` | **Station offline at activation** | The worker tried to dispatch ReserveNow at `startsAt` but the station was offline |
| `evse_in_use_at_activation` | **EVSE in use at activation** | At `startsAt` the reserved EVSE was busy (another session or a plugged-in cable) |
| `station_faulted_at_activation` | **Station faulted at activation** | At `startsAt` every connector of the reserved EVSE was faulted or unavailable |
| `station_unavailable_during_hold` | **Station unavailable during the reservation** | The station went offline, or a connector reported Faulted, while the reservation was active |
| `system_cleanup` | **System cleanup** | Station-side `ReservationStatusUpdate(Removed)` arrived (operator pressed cancel on the station, fault, etc.) |

### Station Outage During a Reservation

When a station goes offline, or a connector reports Faulted, while a reservation is active, the CSMS cancels the reservation as `system` with **Station unavailable during the reservation**. No fee is charged. The CSMS sends CancelReservation to the station and notifies the driver that no fee applies. A reservation that is already in use keeps running.

### Where It Shows Up

- **Reservation detail page** displays the actor, reason, optional note, and fee whenever the reservation is in `cancelled` state.
- **Driver detail page** has a **Reservations** tab (hidden when `reservation.enabled` is off) listing the driver's reservations with the cancel-reason column populated.
- **API response** for `GET /v1/reservations/:id` and `GET /v1/drivers/:id/reservations` includes `cancelledBy`, `cancelReason`, `cancelNote`, `cancellationFeeCents` on every row.

## Reservation Statuses

| Status | Description |
|--------|-------------|
| scheduled | Future reservation, not yet sent to the station |
| active | Sent to the station with ReserveNow. The EVSE is held until `expiresAt` |
| in_use | The reserved driver's charging session is running |
| used | The session that used this reservation has ended |
| expired | Reservation expired without being used |
| cancelled | Cancelled by operator, driver, or system, including a station that rejected ReserveNow (see metadata above) |

## OCPP Flow

The reservation flow depends on the OCPP version. OCPP 1.6, 2.0.1 and 2.1 are fully supported by the CSMS, including the holding-fee accounting described below. OCPP 2.0.1 stations follow the OCPP 2.1 flow.

**OCPP 2.1**: The CSMS sends `ReserveNow` with `idToken`, `evseId`, and `expiryDateTime`. The station answers Accepted, Occupied, Faulted, Unavailable or Rejected.

**OCPP 1.6**: The CSMS sends `ReserveNow` with `idTag`, `connectorId`, `reservationId`, and `expiryDate`. The command translation layer in `command-translation.ts` handles version-specific field mapping.

The fee logic below operates on the CSMS-side `charging_sessions` and `tariffs` tables, not on OCPP wire fields. Both 1.6 and 2.1 stations flow through the same normalized `ocpp.TransactionEvent` projection, so the in-session holding fee, no-show fee, and cancellation fee all apply identically regardless of station protocol.

## Connector Pre-Block (Buffer)

`reservation.bufferMinutes` reserves the connector for the holder slightly before the official `startsAt`, so a walk-up driver cannot grab the connector right before the reservation begins. Default `0` (off).

When greater than zero, any portal driver-start or guest-start request on an EVSE whose next reservation has a `startsAt` within `[now, now + bufferMinutes]` is rejected with `409 RESERVATION_BUFFER_ACTIVE` and the message `This connector has an upcoming reservation and cannot start a new session`. The portal and guest checkout pages show the driver the translated message for this code.

Example with `bufferMinutes = 15`: Driver A holds a reservation starting at 3:00 PM. At 2:50 PM, Driver B taps the QR code at the same connector. The buffer check fires (10 minutes is inside the 15-minute window) and Driver B is rejected.

## Three-Level Enablement

Reservations can be turned off at three levels. The API checks all three on every create / reassign request (operator dashboard, portal driver, fleet bulk):

1. **Global** - `reservation.enabled` setting (Settings > Integrations & Features > Reservation).
2. **Site** - `sites.reservations_enabled` column (Site detail → Reservations toggle).
3. **Station** - `charging_stations.reservations_enabled` column (Station detail → Reservations toggle).

If any level is disabled, the create returns `403 RESERVATION_DISABLED` with a level-specific message. Existing active reservations continue to enforce their hold and expiry independently of the toggles - turning a level off only blocks new creates.

## System Settings

Settings > Integrations & Features > Reservation:

| Setting | Default | Effect |
|---------|---------|--------|
| `reservation.enabled` | `true` | System-wide kill switch. When `false`, no new reservations can be created (`403 RESERVATION_DISABLED`). Existing reservations keep their hold and expiry. |
| `reservation.bufferMinutes` | `0` | Pre-block window in minutes before `startsAt`. New driver / guest sessions on the EVSE are rejected with `RESERVATION_BUFFER_ACTIVE` while the reservation is approaching. `0` disables the pre-block. |
| `reservation.cancellationFeeCents` | `0` | Flat cancellation fee in cents, in the company tax basis, taxed at the tariff tax rate and charged to the driver's default payment method when they cancel inside the cancellation window. `0` disables the fee. |
| `reservation.cancellationWindowMinutes` | `0` | Window in minutes before `startsAt` during which a cancellation triggers the fee above. Outside the window the cancel is free. `0` disables the late-cancel fee. |
| `reservation.maxHours` | `3` | Maximum reservation duration in hours (`expiresAt - startsAt`). Create routes return `400 RESERVATION_TOO_LONG` when exceeded. Both UIs show the cap as a hint near the date pickers. `0` disables the cap. |

Cached reads: `getReservationSettings()` (60-second TTL).

## Time Window Validation

The API rejects reservations with malformed time windows:

| Code | Condition |
|------|-----------|
| `RESERVATION_WINDOW_TOO_SHORT` | The window is less than 60 seconds (`expiresAt - startsAt`) |
| `RESERVATION_EXPIRES_TOO_SOON` | `expiresAt` is less than 60 seconds in the future |
| `RESERVATION_STARTS_IN_PAST` | `startsAt` is more than 60 seconds in the past |
| `RESERVATION_TOO_LONG` | The window exceeds `reservation.maxHours` |
| `RESERVATION_CONFLICT` | The window overlaps an existing active or scheduled reservation on the same connector |

## Other Create Errors

| Code | Condition |
|---|---|
| `400 STATION_OFFLINE` | The reservation starts now and the station is offline |
| `400 DRIVER_NOT_FOUND` | The driver does not exist |
| `400 PAYMENT_METHOD_REQUIRED` | The driver has no default payment method |
| `400 VALIDATION_ERROR` | A field is not valid, or the token does not belong to the driver |
| `404 STATION_NOT_FOUND` | The station does not exist or is not at one of your sites |
| `404 EVSE_NOT_FOUND` | The station has no such EVSE in service |
| `409 EVSE_IN_USE` | The reservation starts within the next 3 hours and a connector of the EVSE is not available |
| `409 STATION_UNAVAILABLE` | The station is out of service |
| `409 RESERVATION_DURING_MAINTENANCE` | The window overlaps a planned maintenance event |
| `502 RESERVATION_REJECTED` | The command could not be sent to the station |
| `500 RESERVATION_CREATE_FAILED` | The CSMS could not store the reservation |
