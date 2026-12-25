# Reservations

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

Pages: `references/reservation-create.md`, `references/reservation-manage.md`, `references/reservations-in-evtivity.md`, `references/how-reservations-end.md`.

## Dashboard

- Reservations > Create Reservation: station, EVSE, driver, start and expiry. A future start is `scheduled` and sent at start time. Otherwise ReserveNow goes out now.
- Enablement is global (`reservation.enabled`), per site and per station. Any off returns `403 RESERVATION_DISABLED` (`references/reservation-settings.md`). A driver reservation needs a default card (`400 PAYMENT_METHOD_REQUIRED`).
- Window errors: `RESERVATION_WINDOW_TOO_SHORT`, `RESERVATION_EXPIRES_TOO_SOON`, `RESERVATION_STARTS_IN_PAST`, `RESERVATION_TOO_LONG` (`reservation.maxHours`, default 3), `RESERVATION_CONFLICT` (`references/reservation-page.md`).
- Operator cancels charge a fee only with **Charge cancellation fee** ticked, inside the window (`../evtivity-billing/references/reservation-fees.md`).

## API

1. Reservations must be on at all three levels: `reservation.enabled`, the site toggle, the station toggle (`PATCH /v1/stations/{id}` with `reservationsEnabled`). Any level off answers 403 `RESERVATION_DISABLED` (`references/reservation-settings.md`).
2. Create (`reservations:write`):

   ```bash
   curl -s "$EVTIVITY_API/v1/reservations" "${auth[@]}" \
     -d '{"stationId":"sta_...","evseId":1,"driverId":"<driver id>","startsAt":"2026-10-07T15:00:00Z","expiresAt":"2026-10-07T16:00:00Z"}'
   ```

   A future `startsAt` creates a `scheduled` row and a worker job sends ReserveNow at the start. A driver-attached reservation needs a default card (400 `PAYMENT_METHOD_REQUIRED`).
3. Window errors (`references/reservation-page.md`): `RESERVATION_WINDOW_TOO_SHORT`, `RESERVATION_EXPIRES_TOO_SOON`, `RESERVATION_STARTS_IN_PAST`, `RESERVATION_TOO_LONG`, `RESERVATION_CONFLICT`, `RESERVATION_DURING_MAINTENANCE`.
4. Confirm: `GET /v1/reservations/{id}` shows `active` after the station accepts. `GET /v1/reservations/{id}/commands` shows the ReserveNow result.
5. Cancel: `DELETE /v1/reservations/{id}` with optional `{"chargeCancellationFee":true,"reason":"..."}`. Confirm before charging a fee. A failed charge returns `feeChargeFailed: true` and the cancel still succeeds.
6. Move the start of a `scheduled` reservation: **Edit** on its page. The start of an `active` one is fixed (409 `RESERVATION_START_FIXED`).
7. Move to another station: `POST /v1/reservations/{id}/reassign` with `newStationOcppId` and optional `newEvseId`.
