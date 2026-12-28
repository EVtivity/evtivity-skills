Generated from https://www.evtivity.com/docs/csms/reservation-create. Do not edit.

# Create a Reservation

Reserve an EVSE for a driver, now or for a later time.

At the end the station holds the EVSE for the driver, now or from the start time.

## Before You Start

- You have the `reservations:write` permission.
- Reservations are on for the network, the site and the station. See [Reservation Settings](https://www.evtivity.com/docs/csms/reservation-settings).
- A driver you pick has a default payment method. A reservation without a driver needs none.

## Create a Reservation

1. Navigate to **Reservations** in the sidebar.
2. Click **Create Reservation**.
3. Select a station and EVSE. Without an EVSE, the reservation is for the whole station: the station keeps one EVSE free for the driver.
4. Select a driver (optional).
5. Set the start time and expiry time. The times count in the time zone of the site, which the form names.
6. Click **Create**.

![Create Reservation form with the station, EVSE, driver, start and expiry time](https://www.evtivity.com/screenshots/csms/reservations-create.png)

### Whole Station or One EVSE

A reservation of the whole station needs one free EVSE at the start. Example: a station has 2 EVSEs, and a car charges at EVSE 1. You can still reserve the station, and it keeps EVSE 2 free. You cannot reserve EVSE 1 for a start within the next 3 hours. When EVSE 1 is only reserved until 15:00 and no car is plugged in, you can reserve it again for any start from 15:00.

When the driver charges at another connector than the one the station kept free, the station frees that connector.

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

See [Fleets &rarr; Bulk Reservations](https://www.evtivity.com/docs/csms/fleet-bulk-reservations) for the full workflow.

## Next Steps

- [Cancel, Edit or Reassign a Reservation](https://www.evtivity.com/docs/csms/reservation-manage)
- [Reservation Page, Statuses and Errors](https://www.evtivity.com/docs/csms/reservation-page)
- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)
