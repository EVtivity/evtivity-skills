Generated from https://www.evtivity.com/docs/csms/fleet-bulk-reservations. Do not edit.

# Bulk Reservations

Reserve connectors at several stations for a fleet in one step.

At the end the connectors you picked are held for the fleet.

Create and manage batch reservations for fleet vehicles across multiple stations in one go.

The tab shows to operators with `reservations:read`. Creating and cancelling bulk reservations needs `reservations:write`. Fleet users do not see the tab.

## Before You Start

- You have the `reservations:write` permission.
- The fleet exists, and reservations are on for the sites and stations. See [Reservation Settings](https://www.evtivity.com/docs/csms/reservation-settings).

## Create a Bulk Reservation

1. Open the **Bulk Reservations** tab on the fleet detail page.
2. Click **New Bulk Reservation**.
3. Set a name (optional), starts-at, and expires-at. The form names the time zone of the times. It is the time zone of the site while all chosen stations share one, else your own.
4. For each station you want to reserve, add a slot:
   - Search for a station (search-as-you-type).
   - Pick a connector from the dropdown that appears once a station is chosen. A station without connectors shows **No Connectors**.
   - Optionally assign a driver (search-as-you-type).
5. Click **Add Station** to add more slots, up to 100 per bulk reservation. A station can be in several slots, one connector each: a connector already chosen in another slot is not offered again.
6. Click **Create**.

The name does not need to be unique: two bulk reservations of a fleet can have the same name.

## Validation

The same date checks as for a single reservation apply:

- The start cannot be in the past.
- The end must be at least 60 seconds in the future.
- The window must be at least 60 seconds wide.
- The duration cannot exceed the system-wide `reservation.maxHours` cap when set.

## Result

Each slot is processed independently. The result toast reports the count of confirmed and failed slots. When a slot fails, the **Bulk Reservation Result** dialog lists each slot that was not reserved with its station and reason. A failed slot does not roll back the others. The bulk reservation keeps the slots that succeeded. A slot rejected at create is not stored.

## Status

| Status | Meaning |
|---|---|
| scheduled | Every live slot waits for its start |
| active | At least one slot is on its station or in use, and no slot was lost |
| partial | A slot is still live, and another slot was cancelled or expired |
| completed | Every slot ended, and at least one was used |
| expired | Every slot ended, none was used, and at least one expired |
| cancelled | Every slot was cancelled, or an operator cancelled the bulk reservation |

A slot whose own times were changed later shows its times under the bulk reservation.

The status follows the slots. `completed`, `expired` and `cancelled` are final: a later slot change does not move the bulk reservation.

## Cancellation

Click the trash icon on any row to cancel all slots in that bulk reservation. This sends `CancelReservation` to every station holding an active slot and marks the bulk reservation as `cancelled`. When some slots cannot be cancelled, the status shows `partial`. Slots already used by an in-progress charging session are unaffected.

![Fleet bulk reservations](https://www.evtivity.com/screenshots/csms/fleet-reservations-tab.png)

## Next Steps

- [Cancel, Edit or Reassign a Reservation](https://www.evtivity.com/docs/csms/reservation-manage)
- [Reservation Page, Statuses and Errors](https://www.evtivity.com/docs/csms/reservation-page)
- [Fleet Page](https://www.evtivity.com/docs/csms/fleet-page)
