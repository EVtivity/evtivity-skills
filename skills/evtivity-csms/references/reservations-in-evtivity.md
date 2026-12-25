Generated from https://www.evtivity.com/docs/basics/reservations-in-evtivity. Do not edit.

# How EVtivity Handles Reservations

How EVtivity stores a reservation, holds the station at the start time, and exposes both in the API.

EVtivity uses the industry-standard model of [How Reservations Work](https://www.evtivity.com/docs/basics/reservations). A few specific design choices make scheduled reservations work cleanly in a multi-pod deployment.

## Storage Model

Reservations live in `reservations` with the OCPP-style integer `reservation_id` plus the EVtivity nanoid PK. Status is the enum described above (`scheduled` -> `active` -> `in_use`/`used`/`cancelled`/`expired`). Every reservation references the station, the optional EVSE, the optional driver, the time window, and the optional `session_id` once the driver actually arrives and starts charging.

`scheduled` was added specifically so the CSMS can hold a reservation that hasn't been pushed to the station yet without confusing UI code or operators reviewing the list.

## Endpoints

Operators manage reservations from the dashboard, drivers manage their own from the portal. Both flows hit the same routes under different prefixes:

- `GET /v1/reservations` - paginated list, filterable by status, station and site, with a search over station and driver name.
- `POST /v1/reservations` - create one. Body specifies station, optional EVSE, optional driver, `startsAt`, `expiresAt`. A future `startsAt` skips the OCPP dispatch and inserts the row in `scheduled`. Without an EVSE, the reservation is for the whole station, which needs one free EVSE.
- `PATCH /v1/reservations/:id` - edit. A `scheduled` reservation can get another `startsAt`, and the scheduler moves its activation. An `active` one keeps its start (`409 RESERVATION_START_FIXED`), because `ReserveNow` has no start time.
- `DELETE /v1/reservations/:id` - cancel. Sends `CancelReservation` to the station only when the row is `active` (scheduled rows never reached the station).
- Driver portal mirrors above under `/v1/portal/reservations`. The driver can only see and cancel their own.

## Bulk Reservations

Fleet operators sometimes want to reserve a row of stations for a yard or a delivery hub. EVtivity exposes a bulk reservation endpoint on a Fleet that accepts a list of up to 100 `(stationId, evseId, driverId)` slots and the same `startsAt` / `expiresAt` window. Each slot is processed independently - failures in one slot don't roll back the others - and the bulk row stays alive carrying whichever slots succeeded. The response lists each rejected slot with its reason.

## The Scheduler

A `scheduled` reservation can't just live in the database hoping the API process notices when its start time arrives. It needs a durable scheduler that survives pod restarts and fires once per reservation across a horizontally scaled cluster.

EVtivity uses BullMQ on the existing Redis instance. When the API creates a reservation with a future `startsAt`, it publishes to the `reservation_schedule` channel. A worker subscribes, creates a delayed BullMQ job, and at `startsAt` the job fires `handleReservationActivate()` which:

1. Re-reads the reservation row to make sure it's still `scheduled` (it may have been cancelled in the meantime). When its start was moved to a later time, the job waits for the new start.
2. Checks the station and the EVSE. An offline station cancels the reservation (`station_offline_at_activation`). A busy or faulted EVSE cancels it (`evse_in_use_at_activation` or `station_faulted_at_activation`), unless the reserved driver is already charging there, which moves it to `in_use`.
3. Updates the row to `active`, then sends `ReserveNow` to the station via the standard `ocpp_commands` pubsub bridge with version-specific command translation. The worker does not wait for the station's answer. If the send fails, the row goes back to `scheduled` and the job retries.

The pubsub message that schedules the job is not durable, so the expiry check also activates any `scheduled` reservation whose start time has passed, with the same job id. A duplicate activation does nothing.

A reservation counts as held only once the station accepts `ReserveNow`: the OCPP server records the acceptance on the row. If the station answers with anything other than `Accepted`, the OCPP server cancels the reservation (`station_rejected_occupied` or `station_rejected_other`, no fee) and the driver gets a `reservation.Cancelled` notification.

An immediate reservation (start time now) sends `ReserveNow` from the API and waits for the answer. A refusal cancels it as above. No answer cancels it with `station_no_response` and sends a best-effort `CancelReservation`, so a late `Accepted` does not keep the EVSE held. Either way, no fee applies. The portal waits too and shows the driver the error.

`ReserveNow` carries the token bound to the reservation (`idToken` and its type in 2.1, `idTag` in 1.6), by default the driver's most recently used active token. A driver without a token is reserved under the driver id as a `Central` token, the id the portal remote start sends. The overlap check and the insert of a new reservation run under a per-station lock, so two concurrent creates for one window cannot both succeed.

## Roaming

EVtivity does not support reservations by roaming partners. Its OCPI commands receiver answers `RESERVE_NOW` and `CANCEL_RESERVATION` with `REJECTED`, and it sends neither command to partners.

## Next Steps

- [How Reservations End](https://www.evtivity.com/docs/basics/how-reservations-end) for the cancel reasons and the fees
- [Reservations](https://www.evtivity.com/docs/csms/reservations) to create and manage reservations in the CSMS
