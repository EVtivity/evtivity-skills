Generated from https://www.evtivity.com/docs/basics/reservations. Do not edit.

# How Reservations Work

How EV charger reservations work across the industry, what OCPP standardizes, and how EVtivity implements scheduled and immediate reservations.

This page explains how a driver claims a charger ahead of time. It shows what the CSMS, the network and the station must do so that the claim holds when the driver arrives. Most networks share the same pattern.

## Why Reservations Are Hard

Reservations look simple on the surface - the driver picks a charger and a time window, and nobody else can use it during that window. The actual implementation has to handle a stack of edge cases that don't exist in regular charging:

- The station might be offline when the reservation is created. The CSMS has to remember the intent and dispatch later.
- The driver might be late. There needs to be a definite expiry the station enforces, otherwise a no-show blocks the connector forever.
- Another driver might walk up before the reserving driver arrives. The station has to recognize the reserving driver's token (RFID or app session) and reject everyone else.
- The driver might cancel. The CSMS has to clear the hold on the station and (optionally) charge a cancellation fee.
- The session might still be running when the reservation window ends. Most networks let the in-progress session finish; the reservation just transitions to "used".
- Multiple OCPP versions are in play. 1.6 and 2.1 use the same commands with different fields for the same concept.

What follows is the design that emerged once these cases got hammered out over a few years of OCPI and operator-network experience.

## In This Section

- [How EVtivity Handles Reservations](https://www.evtivity.com/docs/basics/reservations-in-evtivity): How EVtivity stores a reservation, holds the station at the start time, and exposes both in the API.
- [How Reservations End](https://www.evtivity.com/docs/basics/how-reservations-end): What cancels, uses or expires a reservation, which reason EVtivity records, and when a fee applies.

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

- **Immediate vs. scheduled reservations.** Some networks only allow "reserve right now for the next 15 minutes" (immediate). Others support arbitrary future windows. Scheduled reservations need a [worker queue](https://www.evtivity.com/docs/basics/reservations-in-evtivity#the-scheduler). Immediate reservations can short-circuit straight to `active`.
- **No-show fees.** Capture a card pre-auth at reservation creation, then capture or void at expiry depending on whether the driver showed up. Some networks skip this for first-time guests.
- **Hardware support.** Older 1.6 stations sometimes ignore `ReserveNow` entirely or honor it inconsistently. Networks running mixed fleets either fall back to soft-reserve (CSMS-only intent, no station-level lock) or refuse to offer reservations on legacy hardware.
- **Token binding.** Strictest implementations bind the reservation to a single RFID UID. Looser ones accept any token belonging to the reserving driver. The looser variant is friendlier when drivers forget which card they used.
- **Roaming reservations.** OCPI 2.2.1 defines `RESERVE_NOW` and `CANCEL_RESERVATION` commands so an eMSP can reserve on a CPO's station the same way they can request a remote start. Networks that participate in roaming must accept these inbound commands and emit them outbound to peer CPOs.

## Next Steps

- [Reservations](https://www.evtivity.com/docs/csms/reservations) to create and manage reservations in the CSMS
- [Charging Session Lifecycle](https://www.evtivity.com/docs/basics/station-lifecycle) for what happens after the driver plugs in
