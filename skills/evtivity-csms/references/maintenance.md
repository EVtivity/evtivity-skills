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

   From the Site Detail page Maintenance tab, click **Schedule Maintenance**. Choose **Now** for an immediate window or **Scheduled** with a future start time. Pick the end time. Under **Affected stations**, keep **All stations at this site** or select some. Under **Active sessions**, choose **Leave running** (the default) or **Stop gracefully**. This choice is final. **Custom display message** and **Reason** are optional. Drivers see both texts at the station, in the driver portal and in notices.

   The form shows the message with its values filled in, as the stations will show it. When the window stops active sessions or cancels reservations, the form says how many before you save. Then check **I understand and want to proceed**.

   ![Site Maintenance tab with an active window and the Maintenance Windows table](https://www.evtivity.com/screenshots/csms/site-maintenance.png)

2. **Worker Activates the Window**

   The `maintenance-scheduler` cron job runs every minute. When a scheduled event's start time arrives, the CSMS starts the window.

   When the CSMS was down for the whole window, it closes the window as **Cancelled** as soon as it runs again. It sends no command, cancels no reservation and stops no session. When it runs again before the end time, the window starts then.

3. **Stations Are Taken Offline**

   The system sends OCPP `ChangeAvailability(Inoperative)` to every affected station, pushes the rendered maintenance message to slot 9005 of the station display, and updates the dashboard. OCPP 1.6 stations get no maintenance message on the display. A station where nobody charges goes out of service at once.

4. **Overlapping Reservations Are Cancelled**

   Every reservation at an affected station that overlaps the maintenance window is cancelled with no fee. Drivers are notified by `reservation.CancelledForMaintenance`. For a scheduled window this happens when the window starts, not when you create it, change its times or add stations. An active window cancels them at once when you save a later end or add stations.

5. **Active Sessions Are Handled**

   If the policy is **Stop gracefully**, the system sends `RequestStopTransaction` for every active charging session on the affected stations and dispatches the `maintenance.SessionStopped` notification to each driver. With the **Leave running** policy, in-progress sessions continue uninterrupted.

   With both policies, the whole station is out of service once its last session has ended. Until then, an OCPP 2.1 station takes its idle EVSEs out at once. An OCPP 1.6 station can wait with all of them. The CSMS sends the change again within about a minute after the session. Example: a car charges at EVSE 1 of a station with 2 EVSEs when the window starts. EVSE 2 goes out of service at once, and EVSE 1 when the car has finished.

6. **Window Ends Automatically**

   When the end time passes, the CSMS sets the event to `completed`, sends `ChangeAvailability(Operative)` to every affected station except disabled ones, and clears the maintenance display slot. Cancel an event before the end time to terminate the window early. **End now** on the event ends an active window after you confirm **End Maintenance?**. When you end it while its stations still go out of service, it cancels no more reservations and stops no more sessions.

   A station that is offline at the end gets the command when it connects again, also days later. A station with a running session is available again after the session. A station that another active window covers stays out of service until that window ends.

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

Every active and scheduled event card on the Site Detail Maintenance tab has an **Edit** button that opens an inline form. If the window ends while you edit it, the form closes and a note says that your changes were not saved. This note stays until you close it or open a form. When only a part of an edit was saved, for example the times but not the stations, a message says so.

**Scheduled events** are fully editable: start time, end time, reason, custom display message, plus add and remove stations. The policy for active sessions cannot be changed after the event is created. If the event starts while you edit it, the form stays open and keeps your input.

**Active events** allow a narrower set of edits because the window is already in flight: end time, reason, and custom display message. The start time and scope are locked in. Adding or removing stations on an active event is still supported and runs the matching OCPP side effects on just the affected stations:

- **Adding a station** sends `ChangeAvailability(Inoperative)`, pushes the maintenance display, cancels any overlapping reservations on that station, and (when the policy is **Stop gracefully**) stops any active session on it.
- **Removing a station** sends `ChangeAvailability(Operative)` and clears the maintenance display on that station immediately. The rest of the event continues.

Add-station picks come from a fixed-height scrollable list with the same search box and status filter the create form uses, including Online/Offline, Charging, and reservation badges per station.

When the event was created with **All stations at this site** scope, the first add or remove saves the list of stations the site has at that moment. Stations you add to the site later do not join the window. Removing the last remaining station is refused; cancel the event from the same card instead.

You can change the start and the end of a scheduled event, and the end of an active one. A later end of an active event cancels the reservations in the added time as soon as you save.

The form says the number before you save, for example "3 reservations will be cancelled when the window starts." Check **I understand and want to proceed** to go on. A longer active window stops no session.

## OCPP Commands During Maintenance

Maintenance mode only affects new transactions. The OCPP WebSocket connection to every affected station stays open, and operators can continue to send any OCPP command: `UpdateFirmware`, `SetVariables` / `ChangeConfiguration`, `Reset`, `SendLocalList`, certificate management, log retrieval, and so on. Maintenance windows are commonly scheduled to run firmware updates.

## Reservation Blocking

A new reservation, by an operator or in the driver portal, is checked against maintenance windows before any other validation. Reserving any EVSE during a scheduled or active maintenance window returns `409 RESERVATION_DURING_MAINTENANCE`. The response body holds the conflicting event ID and window, so the UI can show the driver exactly when the site reopens.

The same check applies to fleet bulk reservations, the operator reservation reassign flow, and OCPI `START_SESSION` / `RESERVE_NOW` commands received from external eMSP partners. Partners receive a `REJECTED` command result when the target station is under maintenance.

## Portal Behavior

When a driver views a station that an active maintenance window covers, the portal shows a "Site under maintenance" banner and disables the start-charging buttons. The banner has the expected end time in the viewer's local timezone. The OCPI location transformer marks only the actually-affected stations as `INOPERATIVE`, so partner networks reflect per-station maintenance scope correctly when an event targets a subset of a site.

## Maintenance vs Station Disable

A maintenance window covers a site or a subset of its stations for a planned period and ends on its own. To take one station out of service with no end time, use **Disable Station** on the station detail page. A disabled station stays unavailable, including after a reboot, until an operator enables it. See [Enable and disable a station](https://www.evtivity.com/docs/csms/station-disable#enable-and-disable-a-station).

You can click **Enable Station** while a window covers the station. The CSMS stores it, and the station stays out of service until the window ends. After that, drivers can charge there again.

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
