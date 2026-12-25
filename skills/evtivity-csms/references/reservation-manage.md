Generated from https://www.evtivity.com/docs/csms/reservation-manage. Do not edit.

# Cancel, Edit or Reassign a Reservation

Cancel a reservation, change its time or EVSE, or move it to another station.

At the end the reservation is cancelled, or it holds the new time, EVSE or station.

## Before You Start

- You have the `reservations:write` permission.
- The reservation is active or scheduled.

## Cancel a Reservation

1. Open the reservation detail page.
2. Click **Cancel Reservation**.
3. In the confirmation dialog, optionally add a free-text note describing why you are cancelling.

   When a cancellation fee and a cancellation window are set, the dialog also shows **Charge cancellation fee**. It is off by default. Tick it to charge the driver.

4. Confirm the cancellation.

![Cancel Reservation dialog with the field for the reason](https://www.evtivity.com/screenshots/csms/reservation-cancel.png)

The CSMS saves the cancellation first. For an active reservation it then sends an OCPP CancelReservation command to the station and waits for the answer. A scheduled reservation never reached the station, so its cancellation is database-only. Either way, the cancel writes the actor and reason metadata described below.

When the station refuses the cancel, does not answer, or is offline, the reservation stays cancelled. The **History** tab records **Station cancel failed**, and the API response carries `warning: station_cancel_failed`. The station can still hold the EVSE until the reservation expires.

A reservation in use cannot be cancelled. When a driver starts charging at the same moment as you cancel, only one of the two happens. When the driver was first, the cancel answers `RESERVATION_NOT_ACTIVE` and no fee is charged.

The API (`DELETE /v1/reservations/{id}`) answers `404 RESERVATION_NOT_FOUND` for an unknown reservation or one at a site you cannot access, and `400 RESERVATION_NOT_ACTIVE` when the reservation is not active or scheduled.

## Move the Start

You can move the start of a **scheduled** reservation, earlier or later:

1. Open the reservation and click **Edit**.
2. Change **Starts At**, and **Expires At** when needed. The times count in the time zone of the site, which the form names.
3. Click **Save**.

The driver gets a notice with the new times. Example: a reservation runs from 14:00 to 15:00. You change it to 16:00 to 17:00 before 14:00. The station then reserves the EVSE at 16:00.

The start of an **active** reservation is fixed, and the form shows it as text. A station reserves the EVSE from the moment it accepts, because OCPP has no start time for a reservation. The API answers `409 RESERVATION_START_FIXED`. To move it, cancel the reservation and create another one.

## Edit and Reassign

**Reassign Station** moves an active or scheduled reservation to another station. To change the EVSE on the same station, edit the reservation instead. Edit and reassign run the same checks as a create:

- The new window or station must not overlap another reservation (`409 RESERVATION_CONFLICT`).
- A new start or a longer window must not overlap a planned maintenance event.
- When two people edit a reservation at the same moment, both changes are kept, unless they change the same field.
- A cancelled, expired, or used reservation cannot be edited or reassigned (`RESERVATION_NOT_ACTIVE`).
- For an active reservation, the CSMS sends ReserveNow again with the new values. On an edit, a refusal or a missing answer keeps the previous values. On a reassign, the new station must accept first. The CSMS then moves the reservation and sends CancelReservation to the old station.
- A scheduled reservation moves in the database only. The worker sends ReserveNow at the start time.

## Next Steps

- [Reservation Page, Statuses and Errors](https://www.evtivity.com/docs/csms/reservation-page)
- [Reservation Fees](https://www.evtivity.com/docs/csms/reservation-fees)
- [Create a Reservation](https://www.evtivity.com/docs/csms/reservation-create)
