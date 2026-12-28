Generated from https://www.evtivity.com/docs/basics/how-reservations-end. Do not edit.

# How Reservations End

What cancels, uses or expires a reservation, which reason EVtivity records, and when a fee applies.

This page shows how a reservation ends, the reason EVtivity records, and when the driver pays a fee.

## Cancellation and Expiry

These paths take a reservation out of `active`:

- **Driver or operator cancel.** API receives `DELETE`, sets `cancelled` first, then, if the row was `active`, sends `CancelReservation` to the station and waits for the answer. Scheduled rows skip the OCPP step. When the station refuses, does not answer, or is offline, the row stays cancelled, the audit log records `station_cancel_failed`, and the response carries `warning: station_cancel_failed`.
- **Session start during the window.** Two starts move the reservation to `in_use` and link the resulting `session_id`:
  - `TransactionEvent.Started` arrives with the matching `reservationId`.
  - The holder (the reservation's driver or token) starts on the station inside the window without a `reservationId`.

  When the driver charges at another EVSE than the one the station kept free, `CancelReservation` frees that EVSE. When the session ends, the reservation moves to `used`. A start by another driver never uses the reservation: the audit log records `taken_by_other`, the holder is notified, and no no-show fee applies.
- **Station outage.** A station that goes offline, or a connector that reports Faulted, during an `active` hold cancels it as `system` with `station_unavailable_during_hold`. No fee is charged, `CancelReservation` goes to the station, and the driver is notified.
- **No-show.** The worker's `reservation-expiry-check` job runs every minute. It marks `active` and `scheduled` reservations whose `expires_at` has passed as `expired`, and sends `CancelReservation` to the station for the ones that were `active`. A `reservation.Expired` notification is dispatched if the reservation had a driver attached and email/SMS was enabled. With a due no-show fee, it waits until the fee is settled and names it.

### Cancel Actor and Reason

Every cancel - regardless of which path triggered it - writes four audit columns on the row: `cancelled_by` (`driver` / `operator` / `system`), `cancel_reason` (typed enum), `cancel_note` (operator free-text), and `cancellation_fee_cents` (the amount actually captured, `0` when waived).

The reasons:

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

The driver reads the reason in plain words, on the reservation and in the notice. For example, a car was already plugged in at the port when the reservation started, or the station did not confirm it. The portal API returns it as `cancelCause`.

All cancel paths route through a single helper (`packages/services/src/reservation-cancel.ts`) so the metadata is consistent and concurrency-safe. The helper performs a conditional UPDATE filtered on `status IN ('active','scheduled')`, so two concurrent cancels are safe: only one wins; the loser sees `cancelled: false` and skips the fee dispatch. The Stripe charge runs only after a successful UPDATE.

System paths (every `station_*`, `evse_*` and `system_cleanup` reason above) hard-block the fee: even if a caller passes `chargeFee: true`, the helper short-circuits to `wantsFee = chargeFee && actor !== 'system'`. Operator-initiated cancels are opt-in (the dashboard cancel dialog has a checkbox), so a typical operator action does not bill the driver.

## Fees

Reservation creation **requires** a default payment method on a driver-attached reservation but does **not** place a Stripe hold at that point - it only verifies that a credit card is saved. There is no PaymentIntent until a fee fires.

**No-Show Fee.** The `reservation-expiry-check` cron job (runs every minute) charges it when an `active` reservation reaches `expires_at` and all of these are true:

- The station confirmed the hold.
- No start became a session or [waives the fee](https://www.evtivity.com/docs/csms/reservation-no-show-fee).
- No other driver took the EVSE.
- The station had no outage during the hold.

The expiry marks the fee `due` in the same update that expires the row. It then charges the fee as a fresh off-session payment against the saved payment method, sized as `holdingMinutes * reservationFeePerMinute`. A station-reported expiry gets the same check.

The fee is charged once. The key `no-show-fee-<id>` and a unique index stop a second charge. The cron settles a `due` fee that a crash left behind. A charge without an answer from the payment provider stays `due` until it has one.

**Cancellation fee.** The cancel endpoint charges it only when all of these are true:

1. The actor is `driver` or `operator`. System paths always waive it.
2. When the actor is `operator`, the operator opted in with `chargeCancellationFee: true` in the request body. Drivers always opt in.
3. `cancellationFeeCents > 0` and `cancellationWindowMinutes > 0`.
4. The reservation has a driver attached.
5. The cancellation lands inside the window.

Both fees are stand-alone charges, not captures of a prior pre-auth. The operator enters them in the company tax basis: excluding or including tax, set under Settings > Company Info > **Tariff prices are entered**. Each fee is taxed once, at the tax rate of the station's tariff for the driver. The fee terms are fixed when the reservation is created: the holding fee per minute, the cancellation fee, the tax rate, and the tax basis. A later change to the tariff or the settings does not change the fee of an existing reservation. The portal shows the cancellation fee with tax included, for example "€5.95 incl. 19% tax". It shows the reservation fee per minute and the most the driver pays for the chosen window the same way, before the driver reserves.

Each fee gets a payment record with its tax rate, counts in revenue, and is invoiced on the driver's aggregated invoice. The session cost on `used` is billed through the regular charging-session payment flow with its own pre-auth and capture. It includes the reservation fee, at the terms fixed when the reservation was created.

The cancellation-fee write order is deliberately "audit conservative": the conditional UPDATE writes `cancellation_fee_cents = 0`, then a second UPDATE writes the actual amount only after Stripe confirms. A process crash between charge and the second UPDATE leaves the row showing `0` while Stripe holds the money - recoverable via the daily Stripe reconciliation cron, which detects the drift. The opposite write order would leak a row claiming a fee that was never collected. When Stripe throws (declined card, etc.), the API response includes `feeChargeFailed: true` so the caller can surface the reconciliation hint to the user; the cancel itself still succeeds.

## Next Steps

- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees) to set the reservation fees
- [Notifications](https://www.evtivity.com/docs/csms/notifications) for the templates for `reservation.Created`, `reservation.Cancelled`, `reservation.Expiring`, `reservation.Expired`, `reservation.CancelledForMaintenance`, `reservation.StationFaulted` and `reservation.TakenByOther`
