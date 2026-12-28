Generated from https://www.evtivity.com/docs/csms/reservation-settings. Do not edit.

# Reservation Settings

Turn reservations on or off for the network, a site or a station, and set their limits.

## Connector Pre-Block (Buffer)

`reservation.bufferMinutes` keeps the connector for the driver of a reservation from that many minutes before `startsAt`. Default `0` (off).

The driver of the reservation can start early in any way. The portal and the mobile app refuse other drivers and all guests before they plug in or pay: with `409 RESERVATION_BUFFER_ACTIVE` before `startsAt`, and with `403 CONNECTOR_RESERVED` from `startsAt` until the reservation ends.

An early start uses the reservation up. The session has no reservation fee for the minutes before `startsAt`, and no no-show fee is due. When the driver stops before `startsAt`, the reservation is over and the connector is free for others.

When two reservations follow each other, the first one decides until it ends. Its driver can start at any time in it, also during the buffer of the next reservation.

The station learns of the reservation only at `startsAt`, so the buffer does not stop these starts:

- Another driver who taps an RFID card or uses Autocharge at the station
- A remote start by an operator
- A start by a roaming partner
- A payment terminal

**Example** with `bufferMinutes = 15`: Driver A has a reservation at 3:00 PM. At 2:50 PM, Driver B scans the QR code and reads that the connector has an upcoming reservation. Driver A arrives at 2:52 PM and starts. The session uses the reservation. Driver A leaves at 2:58 PM, and Driver B can start.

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
| `reservation.bufferMinutes` | `0` | Minutes before `startsAt` in which only the driver of the reservation can start in the portal and the mobile app. Others get `RESERVATION_BUFFER_ACTIVE`. It does not stop RFID cards, Autocharge, operators, roaming partners and payment terminals. `0` turns it off. |
| `reservation.cancellationFeeCents` | `0` | Flat cancellation fee in cents, in the company tax basis, taxed at the tariff tax rate and charged to the driver's default payment method when they cancel inside the cancellation window. `0` disables the fee. |
| `reservation.cancellationWindowMinutes` | `0` | Window in minutes before `startsAt` during which a cancellation triggers the cancellation fee (see [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)). Outside the window the cancel is free. `0` disables the late-cancel fee. |
| `reservation.maxHours` | `3` | Maximum reservation duration in hours (`expiresAt - startsAt`). Create routes return `400 RESERVATION_TOO_LONG` when exceeded. Both UIs show the cap as a hint near the date pickers. `0` disables the cap. |

Cached reads: `getReservationSettings()` (60-second TTL).
