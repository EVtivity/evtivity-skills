Generated from https://www.evtivity.com/docs/csms/station-disable. Do not edit.

# Disable, Block or Delete a Station

Take a station out of service, block it from the CSMS, or delete one that never connected.

## Before You Start

- You have the `stations:write` permission.
- The station exists and shows in the **Stations** list.

| You want to | Use |
|---|---|
| Stop new charging for a while, and keep the station connected | **Disable Station** |
| Keep a station out of your network, for example after you removed it from a site | **Block Station** |
| Remove a station you created by mistake | **Delete** |

## Enable and Disable a Station

Operators with the `stations:write` permission see an **Enable Station** or **Disable Station** button in the station detail header. **Disable Station** is a red button, because it stops new charging at the station.

1. Open the station detail page.
2. Click **Disable Station**. A confirmation dialog explains the effect.
3. Confirm. The CSMS marks the station unavailable and sends OCPP `ChangeAvailability` (Inoperative) to the station.

![Station page with the station status and the Disable Station button in the header](https://www.evtivity.com/screenshots/csms/station-detail.png)

Drivers cannot start charging at a disabled station until you enable it. Sessions in progress are not stopped.

The header shows **Enable Station** when the station is disabled or its last firmware install failed. Enabling sends `ChangeAvailability` (Operative) and clears a failed firmware install. While a maintenance window covers the station, the CSMS stores the change, and the station stays out of service until the window ends. The question before it says so.

To take a whole site out of service for a planned window, use a [maintenance window](https://www.evtivity.com/docs/csms/maintenance) instead.

## Security Auto-Disable

When a station reports a critical security event, the CSMS disables the station and sends OCPP `ChangeAvailability` (Inoperative), as it does for an operator disable. The `security.autoDisableOnCritical` setting controls this and is on by default. The **History** tab records the change with the triggering event. Click **Enable Station** to put the station back in service.

## Block a Station

1. Open the station and select the **Details** tab.
2. Click **Block Station** and confirm.

The CSMS closes the OCPP connection and refuses every connection of the station until you unblock it. Its sessions, invoices, meter values and logs stay. Drivers cannot charge there, and roaming partners get its EVSEs as removed. An open firmware campaign counts the station as failed.

While a charging session is active at the station, blocking is refused with `409 STATION_HAS_ACTIVE_SESSION`. Stop the session first: **EVSE & Connectors** tab, **Stop Active Session**.

To put the station back, click **Unblock** on its page. It then waits for approval again. The stations list marks blocked and pending stations with a badge.

## Delete a Station

**Delete** shows on the **Details** tab only for a station that never connected and has no records. Records are sessions, reservations, logs, support cases and similar entries. Deleting removes the station with its EVSEs and settings, and cannot be undone.

Every other station keeps its history, so you block it instead. Through the API, `DELETE /v1/stations/:id/permanent` answers `409 STATION_HAS_RECORDS` for such a station. It answers `409 STATION_IN_LOCAL_CONTROLLER` for a member of a Local Controller: remove the station there first.

Approve, Reject, Unblock, Block Station and Delete need the `stations:write` permission. Without it, the station page shows the onboarding notice without the buttons.

## Next Steps

- [Station Status](https://www.evtivity.com/docs/csms/station-status) for what each status and reason means
- [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) to take a whole site out of service for a planned time
