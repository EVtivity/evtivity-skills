Generated from https://www.evtivity.com/docs/csms/sessions. Do not edit.

# Sessions

Monitor charging sessions, review transaction details, and track energy delivery and costs.

Sessions represent individual charging transactions between a driver and a station. The CSMS tracks the full lifecycle from start to completion, including real-time meter values, cost calculations, idle detection, and payment processing.

![Sessions page with the filters and the station, driver and vehicle of each session](https://www.evtivity.com/screenshots/csms/sessions-list.png)

## In This Section

- [Session Page](https://www.evtivity.com/docs/csms/session-page): Every tab of the session page, the parts of the cost, and the actions you can take.
- [How Idle Time Is Detected](https://www.evtivity.com/docs/csms/session-idle-time): When a connected car counts as idle, and which signals the CSMS uses to detect it.
- [Sessions Lost When a Station Reboots](https://www.evtivity.com/docs/csms/session-station-reboot): How the CSMS ends and bills a session that a station lost in a reboot.
- [Bill a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/session-manual-billing): Bill a faulted session by hand, and know when to collect the money outside the platform.

## Session List

The sessions list shows all charging sessions with filters for site, station, status, and electricity cost. You can search by session ID, transaction ID, station ID, site name, driver name (first, last or full name) or email, or vehicle ID. Each row displays the charging point on one line (site, station, unit, EVSE, and connector type, such as `Parkhaus Lindenhof / EM4-MASTER-01 / Box 3 / EVSE 5 / CCS2`), driver, status, energy delivered, duration, and cost.

Free vend sessions show a "Free Vend" label in the driver column instead of a driver name.

The search runs as you type, after a short pause, and matches any part of the text, `%` and `_` included. Screen readers announce the number of results. The list keeps its filters and search in the page address, so a copied link, a reload, or the back button opens the same view.

A session belongs to the site where it happened, even after its station moves to another site. Site-restricted users of the new site do not see the sessions from before the move.

Select **Manual Billing** in the status filter to list the sessions that wait for billing outside the platform. See [Billing a Session the CSMS Could Not End](https://www.evtivity.com/docs/csms/session-manual-billing).

Select **Missing** in the electricity cost filter to list the billed sessions that delivered energy but have no electricity cost, so profit leaves them out. A notice above the table reads **These sessions have no electricity cost and are left out of profit.** With a site selected, **Recalculate electricity cost** fills their cost from the site's current rates. See [Recalculate Electricity Cost](https://www.evtivity.com/docs/csms/site-electricity-rates#recalculate-electricity-cost).

## Session Statuses

| Status | Badge | Description |
|--------|-------|-------------|
| active | Success (green) | Charging in progress |
| active (idle) | Warning (yellow) | Transaction active but no energy flowing |
| completed | Secondary (gray) | Session finished normally |
| failed | Destructive (red) | Session ended with an error |
| faulted | Destructive (red) | Session ended by a failure the system detected during charging |
| invalid | - | Session record marked as not valid |

## Session Lifecycle

Sessions follow the OCPP `TransactionEvent` flow:

1. **Started** - The station sends a `TransactionEvent` with `eventType: Started`. The CSMS creates the session record.
2. **Updated** - Periodic `TransactionEvent` messages with `eventType: Updated` deliver meter values (energy, power, SoC). The CSMS updates the session in real time.
3. **Ended** - A final `TransactionEvent` with `eventType: Ended` closes the session. The CSMS calculates the final cost and marks the session complete.

## Real-Time Updates

The CSMS streams session updates to the frontend via Server-Sent Events (SSE). When a `TransactionEvent` arrives from a station, the update propagates to every connected browser session viewing that station or session. No polling required.

## Reporting an Issue

To open a support case about a session, click **Create Case** on the Support Cases page and add the session under **Sessions**. Drivers report an issue from the session in the portal. See [Support Cases](https://www.evtivity.com/docs/csms/support-cases) for details.

## Next Steps

- [Session Page](https://www.evtivity.com/docs/csms/session-page)
- [Support Cases](https://www.evtivity.com/docs/csms/support-cases)
- [Reports](https://www.evtivity.com/docs/csms/reports)
