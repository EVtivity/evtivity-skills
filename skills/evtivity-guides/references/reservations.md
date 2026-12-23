Generated from https://www.evtivity.com/docs/basics/reservations. Do not edit.

# How Reservations Work

How EV charger reservations work across the industry, what OCPP standardizes, and how EVtivity implements scheduled and immediate reservations.

This guide explains how a driver claims a charger ahead of time and what has to happen on the CSMS, the network, and the station for that claim to actually hold up when the driver arrives. It starts with the industry pattern that most networks share, then describes the EVtivity-specific implementation.

## Why Reservations Are Hard

Reservations look simple on the surface - the driver picks a charger and a time window, and nobody else can use it during that window. The actual implementation has to handle a stack of edge cases that don't exist in regular charging:

- The station might be offline when the reservation is created. The CSMS has to remember the intent and dispatch later.
- The driver might be late. There needs to be a definite expiry the station enforces, otherwise a no-show blocks the connector forever.
- Another driver might walk up before the reserving driver arrives. The station has to recognize the reserving driver's token (RFID or app session) and reject everyone else.
- The driver might cancel. The CSMS has to clear the hold on the station and (optionally) charge a cancellation fee.
- The session might still be running when the reservation window ends. Most networks let the in-progress session finish; the reservation just transitions to "used".
- Multiple OCPP versions are in play. 1.6 and 2.1 use the same commands with different fields for the same concept.

What follows is the design that emerged once these cases got hammered out over a few years of OCPI and operator-network experience.

## How EV Reservations Work in the Industry

Most production charging networks model a reservation with the same five primitives:

1. **A reservation record on the CSMS.** Stores who reserved what, when it starts, when it expires, and the current state. This is the source of truth.
2. **A `ReserveNow` command sent to the station.** Tells the station to lock the connector for a specific token holder until a specific time. OCPP 1.6 and 2.1 both define this command.
3. **A reservation ID** that the station echoes back when the driver later arrives and starts a transaction. The CSMS uses the ID to match the session to the reservation.
4. **Token-based access control on the station side.** The station only accepts authorization from the reserved token (RFID UID, ISO 15118 contract, or whatever the driver presented when reserving). All other tokens get rejected with a "reserved" error until the reservation expires.
5. **A scheduler that fires `ReserveNow` at the right time and `CancelReservation` when something changes.** The CSMS doesn't hold a thread for every future reservation; it queues them and dispatches when the start time arrives.

### The Lifecycle

**EV Charging Reservation Lifecycle**

- expired: the end time passed and the driver did not come
- scheduled: waits for the start time
- active: ReserveNow sent
- in_use: the driver charges
- used: the session ended
- cancelled: by the driver, an operator or the system

Connections:

- scheduled -> active
- active -> in_use
- in_use -> used
- scheduled -> expired
- active -> expired
- scheduled -> cancelled
- active -> cancelled

A reservation has one of these states. `used`, `cancelled` and `expired` are final:

| State        | Meaning                                                                                              |
|--------------|------------------------------------------------------------------------------------------------------|
| `scheduled`  | Created with a future start time. No `ReserveNow` sent yet. The CSMS waits.                          |
| `active`     | `starts_at` passed and `ReserveNow` was dispatched (or the reservation was created starting "now").  |
| `in_use`     | The reserved driver authorized at the station and a charging session is running.                    |
| `used` | The session linked to the reservation ended. |
| `cancelled` | The driver, an operator or the system cancelled before or during the window. `CancelReservation` is sent when the reservation was `active`. |
| `expired`    | `expires_at` passed without the driver showing up. The CSMS releases an `active` hold with `CancelReservation`.              |

Networks typically charge a no-show or cancellation fee when the reservation transitions to `cancelled` or `expired`. The fee is captured against the payment method the driver provided when they made the reservation.

### Where Networks Differ

The five primitives above are common, but the surface area around them varies. The big variables:

- **Immediate vs. scheduled reservations.** Some networks only allow "reserve right now for the next 15 minutes" (immediate). Others support arbitrary future windows. Scheduled reservations need the worker queue described below; immediate reservations can short-circuit straight to `active`.
- **No-show fees.** Capture a card pre-auth at reservation creation, then capture or void at expiry depending on whether the driver showed up. Some networks skip this for first-time guests.
- **Hardware support.** Older 1.6 stations sometimes ignore `ReserveNow` entirely or honor it inconsistently. Networks running mixed fleets either fall back to soft-reserve (CSMS-only intent, no station-level lock) or refuse to offer reservations on legacy hardware.
- **Token binding.** Strictest implementations bind the reservation to a single RFID UID. Looser ones accept any token belonging to the reserving driver. The looser variant is friendlier when drivers forget which card they used.
- **Roaming reservations.** OCPI 2.2.1 defines `RESERVE_NOW` and `CANCEL_RESERVATION` commands so an eMSP can reserve on a CPO's station the same way they can request a remote start. Networks that participate in roaming must accept these inbound commands and emit them outbound to peer CPOs.

## How EVtivity Implements Reservations

EVtivity uses the industry-standard model above, with a few specific design choices that make scheduled reservations work cleanly in a multi-pod deployment.

### Storage Model

Reservations live in `reservations` with the OCPP-style integer `reservation_id` plus the EVtivity nanoid PK. Status is the enum described above (`scheduled` -> `active` -> `in_use`/`used`/`cancelled`/`expired`). Every reservation references the station, the optional EVSE, the optional driver, the time window, and the optional `session_id` once the driver actually arrives and starts charging.

`scheduled` was added specifically so the CSMS can hold a reservation that hasn't been pushed to the station yet without confusing UI code or operators reviewing the list.

### Endpoints

Operators manage reservations from the dashboard, drivers manage their own from the portal. Both flows hit the same routes under different prefixes:

- `GET /v1/reservations` - paginated list, filterable by status, station and site, with a search over station and driver name.
- `POST /v1/reservations` - create one. Body specifies station, optional EVSE, optional driver, `startsAt`, `expiresAt`. A future `startsAt` skips the OCPP dispatch and inserts the row in `scheduled`.
- `DELETE /v1/reservations/:id` - cancel. Sends `CancelReservation` to the station only when the row is `active` (scheduled rows never reached the station).
- Driver portal mirrors above under `/v1/portal/reservations`. The driver can only see and cancel their own.

### Bulk Reservations

Fleet operators sometimes want to reserve a row of stations for a yard or a delivery hub. EVtivity exposes a bulk reservation endpoint on a Fleet that accepts a list of up to 100 `(stationId, evseId, driverId)` slots and the same `startsAt` / `expiresAt` window. Each slot is processed independently - failures in one slot don't roll back the others - and the bulk row stays alive carrying whichever slots succeeded. The response lists each rejected slot with its reason.

### The Scheduler

A `scheduled` reservation can't just live in the database hoping the API process notices when its start time arrives. It needs a durable scheduler that survives pod restarts and fires once per reservation across a horizontally scaled cluster.

EVtivity uses BullMQ on the existing Redis instance. When the API creates a reservation with a future `startsAt`, it publishes to the `reservation_schedule` channel. A worker subscribes, creates a delayed BullMQ job, and at `startsAt` the job fires `handleReservationActivate()` which:

1. Re-reads the reservation row to make sure it's still `scheduled` (it may have been cancelled in the meantime).
2. Checks the station and the EVSE. An offline station cancels the reservation (`station_offline_at_activation`). A busy or faulted EVSE cancels it (`evse_in_use_at_activation` or `station_faulted_at_activation`), unless the reserved driver is already charging there, which moves it to `in_use`.
3. Updates the row to `active`, then sends `ReserveNow` to the station via the standard `ocpp_commands` pubsub bridge with version-specific command translation. The worker does not wait for the station's answer. If the send fails, the row goes back to `scheduled` and the job retries.

The pubsub message that schedules the job is not durable, so the expiry check also activates any `scheduled` reservation whose start time has passed, with the same job id. A duplicate activation does nothing.

A reservation counts as held only once the station accepts `ReserveNow`: the OCPP server records the acceptance on the row. If the station answers with anything other than `Accepted`, the OCPP server cancels the reservation (`station_rejected_occupied` or `station_rejected_other`, no fee) and the driver gets a `reservation.Cancelled` notification.

An immediate reservation (start time now) sends `ReserveNow` from the API and waits for the answer. A refusal cancels it as above. No answer cancels it with `station_no_response` and sends a best-effort `CancelReservation`, so a late `Accepted` does not keep the EVSE held. Either way, no fee applies. The portal waits too and shows the driver the error.

`ReserveNow` carries the token bound to the reservation (`idToken` and its type in 2.1, `idTag` in 1.6), by default the driver's most recently used active token. A driver without a token is reserved under the driver id as a `Central` token, the id the portal remote start sends. The overlap check and the insert of a new reservation run under a per-station lock, so two concurrent creates for one window cannot both succeed.

### Cancellation and Expiry

These paths take a reservation out of `active`:

- **Driver or operator cancel.** API receives `DELETE`, sets `cancelled` first, then, if the row was `active`, sends `CancelReservation` to the station and waits for the answer. Scheduled rows skip the OCPP step. When the station refuses, does not answer, or is offline, the row stays cancelled, the audit log records `station_cancel_failed`, and the response carries `warning: station_cancel_failed`.
- **Session start during the window.** When `TransactionEvent.Started` arrives with the matching `reservationId`, or the holder (the reservation's driver or token) starts on the station inside the window without one, the projection updates the reservation to `in_use` and links the resulting `session_id`. When the session ends, the reservation moves to `used`. A start by another driver never uses the reservation: the audit log records `taken_by_other`, the holder is notified, and no no-show fee applies.
- **Station outage.** A station that goes offline, or a connector that reports Faulted, during an `active` hold cancels it as `system` with `station_unavailable_during_hold`. No fee is charged, `CancelReservation` goes to the station, and the driver is notified.
- **No-show.** The worker's `reservation-expiry-check` job runs every minute. It marks `active` and `scheduled` reservations whose `expires_at` has passed as `expired`, and sends `CancelReservation` to the station for the ones that were `active`. A `reservation.Expired` notification is dispatched if the reservation had a driver attached and email/SMS was enabled.

#### Cancel Actor and Reason

Every cancel - regardless of which path triggered it - writes four audit columns on the row: `cancelled_by` (`driver` / `operator` / `system`), `cancel_reason` (typed enum), `cancel_note` (operator free-text), and `cancellation_fee_cents` (the amount actually captured, `0` when waived).

The reason enum is the source of truth for "why did this row die":

| Reason | Path |
|--------|------|
| `driver_initiated` | Portal `DELETE /v1/portal/reservations/:id` |
| `operator_manual` | Operator dashboard `DELETE /v1/reservations/:id` |
| `station_rejected_occupied` | Station replied `Occupied` to ReserveNow |
| `station_rejected_other` | Station replied with another non-Accepted status, or the command could not be sent |
| `station_no_response` | Station did not answer ReserveNow, or the command could not be sent |
| `station_offline_at_activation` | Worker tried to dispatch ReserveNow at `startsAt` but the station was offline |
| `evse_in_use_at_activation` | At `startsAt` the reserved EVSE was busy (another session or a plugged-in cable) |
| `station_faulted_at_activation` | At `startsAt` every connector of the reserved EVSE was faulted or unavailable |
| `station_unavailable_during_hold` | Station went offline or faulted during an active hold |
| `system_cleanup` | Station-initiated `ReservationStatusUpdate(Removed)`, a fleet slot that could not be dispatched, or a deleted driver account |

The operator dashboard shows each reason by its label, for example **Station did not respond** and **Station unavailable during the reservation**.

All cancel paths route through a single helper (`packages/services/src/reservation-cancel.ts`) so the metadata is consistent and concurrency-safe. The helper performs a conditional UPDATE filtered on `status IN ('active','scheduled')`, so two concurrent cancels are safe: only one wins; the loser sees `cancelled: false` and skips the fee dispatch. The Stripe charge runs only after a successful UPDATE.

System paths (every `station_*`, `evse_*` and `system_cleanup` reason above) hard-block the fee: even if a caller passes `chargeFee: true`, the helper short-circuits to `wantsFee = chargeFee && actor !== 'system'`. Operator-initiated cancels are opt-in (the dashboard cancel dialog has a checkbox), so a typical operator action does not bill the driver.

### Fees

Reservation creation **requires** a default payment method on a driver-attached reservation but does **not** place a Stripe hold at that point - it only verifies the card exists. There is no PaymentIntent until a fee actually fires.

- **No-Show Fee** is charged by the `reservation-expiry-check` cron job (runs every minute) when an `active` reservation reaches `expires_at`, the station confirmed the hold, no session is linked, no other driver took the EVSE, and the station had no outage during the hold. The expiry marks the fee `due` in the same update that expires the row, then charges it as a fresh off-session payment against the saved payment method, sized as `holdingMinutes * reservationFeePerMinute`. The fee is charged once: the key `no-show-fee-<id>` and a unique index stop a second charge, the cron settles a `due` fee that a crash left behind, and reconciliation resumes a fee record that never reached the payment provider. A station-reported expiry gets the same check.
- **Cancellation fee** fires from the cancel endpoint only when (1) the actor is `driver` or `operator` (system paths always waive), (2) the operator opted in via `chargeCancellationFee: true` in the request body when the actor is `operator` (drivers always opt in), (3) `cancellationFeeCents > 0` and `cancellationWindowMinutes > 0`, (4) the reservation has a driver attached, and (5) the cancellation lands inside the window.

Both fees are stand-alone charges, not captures of a prior pre-auth. The operator enters them in the company tax basis (excluding or including tax, Settings > Company Info > **Tariff prices are entered**), and each fee is taxed once at the tax rate of the station's tariff for the driver. The fee terms are fixed when the reservation is created: the holding fee per minute, the cancellation fee, the tax rate, and the tax basis. A later change to the tariff or the settings does not change the fee of an existing reservation. The portal shows the cancellation fee with tax included, for example "€5.95 incl. 19% tax". It shows the no-show fee of the chosen window the same way, before the driver reserves and on an open reservation.

Each fee gets a payment record with its tax rate, counts in revenue, and is invoiced on the driver's aggregated invoice. The session cost on `used` is billed through the regular charging-session payment flow with its own pre-auth and capture.

The cancellation-fee write order is deliberately "audit conservative": the conditional UPDATE writes `cancellation_fee_cents = 0`, then a second UPDATE writes the actual amount only after Stripe confirms. A process crash between charge and the second UPDATE leaves the row showing `0` while Stripe holds the money - recoverable via the daily Stripe reconciliation cron, which detects the drift. The opposite write order would leak a row claiming a fee that was never collected. When Stripe throws (declined card, etc.), the API response includes `feeChargeFailed: true` so the caller can surface the reconciliation hint to the user; the cancel itself still succeeds.

### Roaming

EVtivity does not support reservations by roaming partners. Its OCPI commands receiver answers `RESERVE_NOW` and `CANCEL_RESERVATION` with `REJECTED`, and it sends neither command to partners.

## Related

- [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging) - power-shaping siblings of reservations; both use OCPP commands but for different purposes.
- [Charging Session Lifecycle](https://www.evtivity.com/docs/basics/station-lifecycle) - what happens after the reserved driver actually plugs in.
- [Notifications](https://www.evtivity.com/docs/csms/notifications) - templates for `reservation.Created`, `reservation.Cancelled`, `reservation.Expiring`, `reservation.Expired`, `reservation.CancelledForMaintenance`, `reservation.StationFaulted`, `reservation.TakenByOther`.
