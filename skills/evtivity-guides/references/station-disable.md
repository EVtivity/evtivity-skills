Generated from https://www.evtivity.com/docs/csms/station-disable. Do not edit.

# Disable or Delete a Station

Take a station out of service, put it back, or block it for good.

## Before You Start

- You have the `stations:write` permission.
- The station exists and shows in the **Stations** list.

## Enable and Disable a Station

Operators with the `stations:write` permission see an **Enable Station** or **Disable Station** button in the station detail header. **Disable Station** is a red button, because it stops new charging at the station.

1. Open the station detail page.
2. Click **Disable Station**. A confirmation dialog explains the effect.
3. Confirm. The CSMS marks the station unavailable and sends OCPP `ChangeAvailability` (Inoperative) to the station.

![Station page with the station status and the Disable Station button in the header](https://www.evtivity.com/screenshots/csms/station-detail.png)

Drivers cannot start charging at a disabled station until you enable it. Sessions in progress are not stopped.

The header shows **Enable Station** when the station is disabled or its last firmware install failed. Enabling sends `ChangeAvailability` (Operative) and clears a failed firmware install.

To take a whole site out of service for a planned window, use a [maintenance window](https://www.evtivity.com/docs/csms/maintenance) instead.

## Security Auto-Disable

When a station reports a critical security event, the CSMS disables the station and sends OCPP `ChangeAvailability` (Inoperative), as it does for an operator disable. The `security.autoDisableOnCritical` setting controls this and is on by default. The **History** tab records the change with the triggering event. Click **Enable Station** to put the station back in service.

## Deleting a Station

Stations cannot be permanently deleted. The **Delete** button blocks the station instead of deleting it from the database and closes its OCPP connection. This preserves all historical data (sessions, meter values, logs). You can unblock it later to restore it to pending status. While a charging session is active at the station, **Delete** is refused with `409 STATION_HAS_ACTIVE_SESSION`: stop the session first (**EVSE & Connectors** tab, **Stop Active Session**).

Approve, Reject, Unblock and Delete need the `stations:write` permission. Without it, the station page shows the onboarding notice without the buttons.

## Next Steps

- [Station Status](https://www.evtivity.com/docs/csms/station-status) for what each status and reason means
- [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) to take a whole site out of service for a planned time
