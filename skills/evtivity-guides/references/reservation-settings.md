Generated from https://www.evtivity.com/docs/csms/reservation-settings. Do not edit.

# Reservation Settings

Turn reservations on or off for the network, a site or a station, and set their limits.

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
| `reservation.cancellationWindowMinutes` | `0` | Window in minutes before `startsAt` during which a cancellation triggers the cancellation fee (see [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)). Outside the window the cancel is free. `0` disables the late-cancel fee. |
| `reservation.maxHours` | `3` | Maximum reservation duration in hours (`expiresAt - startsAt`). Create routes return `400 RESERVATION_TOO_LONG` when exceeded. Both UIs show the cap as a hint near the date pickers. `0` disables the cap. |

Cached reads: `getReservationSettings()` (60-second TTL).
