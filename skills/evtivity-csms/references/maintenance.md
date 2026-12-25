Generated from https://www.evtivity.com/docs/csms/maintenance. Do not edit.

# Maintenance Mode

Schedule per-site maintenance windows that mark stations unavailable, stop sessions gracefully, and cancel overlapping reservations.

Maintenance mode lets an operator take a whole site (or a subset of stations) offline for a planned window. The system pushes OCPP `ChangeAvailability(Inoperative)` to each affected station, swaps the station display to a maintenance message, cancels any reservations that fall inside the window, and optionally stops in-progress sessions.

Use it for planned electrical work, firmware rollouts, software upgrades, network changes, or any other event where the site cannot serve drivers.

## Before You Start

- You have the `maintenance:write` permission. `maintenance:read` is enough to look.
- The site and its stations exist in the CSMS.
- Drivers of affected reservations get a notice, so pick a time with few reservations.

## How It Works

1. **Create an Event**

   From the Site Detail page Maintenance tab, click **Schedule Maintenance**. Choose **Now** for an immediate window or **Scheduled** with a future start time. Pick the end time. Under **Affected stations**, keep **All stations at this site** or select some. Under **Active sessions**, choose **Leave running** (the default) or **Stop gracefully**. You cannot change this choice later. **Custom display message** and **Reason** are optional. Drivers see both texts at the station, in the driver portal and in notices.

   Before you save, the form says how many active sessions will be stopped or keep running, and how many reservations will be cancelled. When sessions will be stopped or reservations cancelled, check **I understand and want to proceed**.

   ![Site Maintenance tab with an active window and the Maintenance Windows table](https://www.evtivity.com/screenshots/csms/site-maintenance.png)

2. **Worker Activates the Window**

   The `maintenance-scheduler` cron job runs every minute. When a scheduled event's start time arrives, the CSMS starts the window.

3. **Stations Are Taken Offline**

   The system sends OCPP `ChangeAvailability(Inoperative)` to every affected station, pushes the rendered maintenance message to slot 9005 of the station display, and updates the dashboard. OCPP 1.6 stations get no maintenance message on the display.

4. **Overlapping Reservations Are Cancelled**

   Every reservation at an affected station that overlaps the maintenance window is cancelled with no fee. Drivers are notified by `reservation.CancelledForMaintenance`.

5. **Active Sessions Are Handled**

   If the policy is **Stop gracefully**, the system sends `RequestStopTransaction` for every active charging session on the affected stations and dispatches the `maintenance.SessionStopped` notification to each driver. With the **Leave running** policy, in-progress sessions continue uninterrupted.

6. **Window Ends Automatically**

   When the end time passes, the CSMS sets the event to `completed`, sends `ChangeAvailability(Operative)` to every affected station except disabled ones, and clears the maintenance display slot. Cancel an event manually before the end time to terminate the window early. **End now** on the event ends an active window.

## Maintenance Badges

While a site has an active window, a Maintenance badge appears next to the site name on the Site Detail page. It also appears next to every covered station in station lists. Anyone browsing the dashboard sees at a glance which hardware is intentionally out of service.

## Permissions

`maintenance:read` lets an operator view the Site Detail Maintenance tab. The audit log needs `audit:read`. `maintenance:write` lets them create, edit, and cancel events.

Both permissions are bundled into the **admin** and **operator** default roles. Viewers get read-only access.

## Notifications

Two driver event types are enabled by default:

- `reservation.CancelledForMaintenance` - one email/SMS per driver whose reservation was cancelled. Variables: `maintenanceEventId`, `plannedStartAt`, `plannedEndAt`, `reason`.
- `maintenance.SessionStopped` - one email/SMS per driver whose session was stopped under the graceful-stop policy. Variables: `sessionId`, `maintenanceEventId`, `plannedEndAt`, `reason`.

You can disable either event type from **Notifications > Driver Events**.

## Editing an Event

![Editing an active maintenance window](https://www.evtivity.com/screenshots/csms/site-maintenance-edit.png)

Every active and scheduled event card on the Site Detail Maintenance tab has an **Edit** button that opens an inline form.

**Scheduled events** are fully editable: start time, end time, reason, custom display message, plus add and remove stations. The policy for active sessions cannot be changed after the event is created.

**Active events** allow a narrower set of edits because the window is already in flight: end time, reason, and custom display message. The start time and overall scope are locked in. Adding or removing stations on an active event is still supported and runs the matching OCPP side effects on just the affected stations:

- **Adding a station** sends `ChangeAvailability(Inoperative)`, pushes the maintenance display, cancels any overlapping reservations on that station, and (when the policy is **Stop gracefully**) stops any active session on it.
- **Removing a station** sends `ChangeAvailability(Operative)` and clears the maintenance display on that station immediately. The rest of the event continues.

Add-station picks come from a fixed-height scrollable list with the same search box and status filter the create form uses, including Online/Offline, Charging, and reservation badges per station.

When the event was created with **All stations at this site** scope, the first add or remove saves the list of stations the site has at that moment. Stations you add to the site later do not join the window. Removing the last remaining station is refused; cancel the event from the same card instead.

You can change the window of a scheduled event (start time, end time, or both). Reservations that now fall inside the new window are cancelled immediately, not at activation, and their drivers are notified. The `reservation.CancelledForMaintenance` notification fires at edit time so drivers can re-book before they show up to a closed site.

## OCPP Commands During Maintenance

Maintenance mode only affects new transactions. The OCPP WebSocket connection to every affected station stays open, and operators can continue to send any OCPP command: `UpdateFirmware`, `SetVariables` / `ChangeConfiguration`, `Reset`, `SendLocalList`, certificate management, log retrieval, and so on. Maintenance windows are commonly scheduled specifically to run firmware updates.

## Reservation Blocking

A new reservation, by an operator or in the driver portal, is checked against maintenance windows before any other validation. Reserving any EVSE during a scheduled or active maintenance window returns `409 RESERVATION_DURING_MAINTENANCE`. The response body holds the conflicting event ID and window, so the UI can show the driver exactly when the site reopens.

The same check applies to fleet bulk reservations, the operator reservation reassign flow, and OCPI `START_SESSION` / `RESERVE_NOW` commands received from external eMSP partners. Partners receive a `REJECTED` command result when the target station is under maintenance.

## Portal Behavior

When a driver views a station that an active maintenance window covers, the portal shows a "Site under maintenance" banner and disables the start-charging buttons. The banner has the expected end time in the viewer's local timezone. The OCPI location transformer marks only the actually-affected stations as `INOPERATIVE`, so partner networks reflect per-station maintenance scope correctly when an event targets a subset of a site.

## Maintenance vs Station Disable

A maintenance window covers a site or a subset of its stations for a planned period and ends on its own. To take one station out of service with no end time, use **Disable Station** on the station detail page. A disabled station stays unavailable, including after a reboot, until an operator enables it. See [Enable and disable a station](https://www.evtivity.com/docs/csms/station-disable#enable-and-disable-a-station).

## Settings

| Key | Default | Description |
| --- | --- | --- |
| `maintenance.defaultMessageTemplate` | `This site is temporarily unavailable for maintenance. {{reason}}` | Handlebars template rendered on station displays during a window. Variables: `companyName`, `siteName`, `endTime`, `durationMinutes`, `reason`. Only variables, comments, and `{{#if}}` / `{{#unless}}` blocks on one variable are allowed, here and in an event's custom message. |

Edit the default message in **Default Message** on the **Maintenance Message** card, Settings > Integrations & Features > Messages. See [Messages](https://www.evtivity.com/docs/csms/settings-station-messages).

## Audit Trail

Every transition writes a row to `maintenance_event_audit_log`. Actions: `created`, `updated`, `started`, `ended`, `cancelled`, `sessions_stopped`, `reservations_cancelled`. The global `/audit` page lists maintenance entries alongside every other entity type.

## Next Steps

- [Follow a Maintenance Window](https://www.evtivity.com/docs/csms/maintenance-rollout) to check that every station went out of service and came back
- [Disable, Block or Delete a Station](https://www.evtivity.com/docs/csms/station-disable) to take one station out of service with no end time
- [Firmware Updates](https://www.evtivity.com/docs/csms/firmware-updates) to update stations during a window
