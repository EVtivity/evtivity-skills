Generated from https://www.evtivity.com/docs/csms/reservation-page. Do not edit.

# Reservation Page, Statuses and Errors

The tabs of the reservation page, every status, cancel reason, audit action and error code.

## Reservation Detail

Click any reservation in the list to view its detail page.

![Details tab of a used reservation with its station, connector, times and driver](https://www.evtivity.com/screenshots/csms/reservation-detail.png)

### Insight and Explain

The **AI Insights** tab lists the [AI insights](https://www.evtivity.com/docs/csms/ai-insights-reservations) about the reservation. The light bulb button above the assistant button opens it and pulses while an insight is open. Reservation insights cover a station that refused or never confirmed the hold, a no-show, a station cancel that failed, a failed fee, and a station that faulted during the hold. **Explain** opens the AI assistant about this reservation. It shows for an expired reservation, a reservation cancelled for a station reason, and a reservation with a failed fee. The tab, the button, and **Explain** show only while reservations are turned on.

![AI Insights tab of a reservation with two open insights](https://www.evtivity.com/screenshots/csms/reservation-insight.png)

### Tabs

The detail page has the following tabs:

- **Details** - station, EVSE, driver, token (linked to its detail page when bound), time range, current status, and the cancel action.
- **Session** - the linked charging session when one exists (status `in_use` or `used`).
- **History** - paginated `reservation_audit_log` with the action (see [Audit Trail](#audit-trail)) and the actor name (operator or driver, linked to their detail page). It shows a field-by-field diff of `driverId`, `tokenId`, `evseId`, `startsAt`, `expiresAt`, and `status`.
- **OCPP Logs** - the OCPP ReserveNow / CancelReservation commands the CSMS dispatched for this reservation, with their results. RFID card values in the commands show as `[redacted]` without `tokens:read`, and costs, prices, and display message text without `sessions:read`.
- **AI Insights** - the AI insights about the reservation, for users with the `aiInsights:read` permission while AI Insights are on.

## Audit Trail

Every reservation mutation writes to `reservation_audit_log`. The History tab on the detail page is the operator-facing view; the same data is exposed via `GET /v1/reservations/:id/audit`.

| Action | Triggered by |
|--------|--------------|
| `created` | Operator POST, portal POST, or fleet bulk POST |
| `activated` | The worker sent ReserveNow for a scheduled reservation at its start time |
| `updated` | Operator PATCH that changed `driverId`, `tokenId`, `evseId`, `startsAt`, or `expiresAt`, operator reassign to a different station, or an edit the station did not answer, after which the CSMS sent the previous hold again |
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

## Cancellation Metadata

Every cancelled reservation carries these audit fields:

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
| `409 RESERVATION_START_FIXED` | An edit moves the start of a reservation the station already holds |
| `409 EVSE_IN_USE` | The reservation starts within the next 3 hours and a car is plugged in at the EVSE |
| `409 EVSE_ALREADY_RESERVED` | The reservation starts within the next 3 hours, before the end of a reservation that holds the EVSE now |
| `409 EVSE_OUT_OF_SERVICE` | The reservation starts within the next 3 hours and a connector of the EVSE is out of service, for example with a fault |
| `409 STATION_NO_FREE_CONNECTOR` | A reservation of the whole station starts within the next 3 hours and no EVSE is free |
| `409 STATION_UNAVAILABLE` | The station is out of service |
| `409 RESERVATION_DURING_MAINTENANCE` | The window overlaps a planned maintenance event |
| `502 RESERVATION_REJECTED` | The command could not be sent to the station |
| `500 RESERVATION_CREATE_FAILED` | The CSMS could not store the reservation |
