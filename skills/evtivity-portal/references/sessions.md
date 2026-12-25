Generated from https://www.evtivity.com/docs/portal/sessions. Do not edit.

# Sessions and Receipts

View your monthly charging dashboard, session history, monthly statements, and session detail receipts.

## Overview

The Activity tab is the central hub for your charging history. It shows a monthly dashboard with cost, energy, and distance metrics, a list of your sessions, and monthly statements.

## Activity Page

Open the Portal and tap the **Activity** tab in the bottom navigation.

![Activity page with the monthly bar chart, the CO₂ card and the sessions](https://www.evtivity.com/screenshots/portal/activity.png)

### Monthly Dashboard

The top of the page displays a bar chart of six months with your selected metric.

1. Use the left and right arrows to navigate between months. Months follow your timezone setting.
2. Tap the metric toggle to switch between **Cost**, **Energy**, and **Distance**.

| Metric   | Unit  | Source |
|----------|-------|--------|
| Cost     | Company currency | Sum of session final costs and reservation charges for the month, less refunds, tax included |
| Energy   | kWh   | Sum of energy delivered across all sessions |
| Distance | miles or km | Estimated from energy and your vehicle's efficiency rating |

Distance estimation uses the efficiency value from your most recently added vehicle. If no vehicle is registered, a default of 3.5 mi/kWh is used. You can add vehicles in the **Account** page.

### Carbon Impact

Below the bar chart, a card shows the CO₂ you avoided this month by charging an EV instead of using gasoline. This value is calculated based on the regional carbon intensity assigned to each station's site.

### Monthly Statement Banner

A card above the session list links to a detailed monthly statement for the displayed month.

## Session List

Below the dashboard, your sessions for the selected month are listed with:

- Status dot (green for active, gray for completed, red for failed, amber for faulted or invalid)
- The site name and the city
- Estimated distance driven, in miles or km
- Session duration
- Total cost, followed by "incl. tax" when the session's tariff has tax
- **Refunded** with the amount when money was paid back, or **Payment failed** when a payment did not go through

Tap a session to open the session detail page.

Tap **View All** on the home page to open **Charging Sessions**, the list of all your sessions. A session billed to your fleet also shows the fleet and the billing state there. When your fleet invoices you, the line reads "Billed to you via" and the fleet name, then the state.

![Charging Sessions page with the list of all sessions](https://www.evtivity.com/screenshots/portal/sessions.png)

## Monthly Statement

1. Tap the monthly statement banner on the Activity page, or navigate to it directly.
2. The statement shows an itemized table with columns for date, location, energy, duration, estimated miles, and cost. The cost column reads **Cost (incl. tax)** when a session cost includes tax.
3. Reservation charges of the month have rows of their own, and a refund shows below the cost of its session. A footer row shows totals for the month, less refunds. Sessions your fleet pays on account show "Billed to" and the fleet name in the cost column and are left out of the total. Sessions billed in an earlier currency are left out of the total too, and a note below the table counts them.
4. When a session of the month has CO₂ data, a CO₂ avoided column appears.

While your operator has fleet management turned off, sessions show no fleet name and no Fleet Billing card. In the monthly statement, a session billed to your fleet shows "Billed on account" in the cost column.

## Session Detail Receipt

Tap any session in the list to view the full receipt.

The session detail page shows:

- **Status badge** - Charging, Idle, Paused by the Charger, Completed, Faulted, Failed, Invalid
- **Duration** - Total charging time in hours and minutes
- **Energy delivered** - Total energy in kWh
- **Total cost** - Final cost in the session currency. While the session is active, the row shows the estimated cost. Faulted and failed sessions show their final cost, and a faulted or failed session at no cost shows **Not Charged**. See Cost and tax below.
- **Parts of the cost** - After the session, one row each for energy, charging time, start fee, idle fee and reservation fee, tax included. Only the parts that were billed show, and a session billed for energy alone has no such rows.
- **Stop reason** - Why the session ended, in a sentence, for example "Your car ended charging." or "The charger lost power. Your car may not be fully charged."
- **Idle fee note** - While the car stands without charging at a price with an idle fee, the time at which the fee starts, or since when it counts
- **Refunded** - What was paid back of the session
- **CO₂ avoided** - Carbon savings in kg (when available)
- **Station details** - the charging point on one line (site, station, unit, EVSE, and connector type) and the site address
- **Start and end timestamps**
- **Report Issue button** - Opens a new support case pre-filled with the session details (see [Support Cases](https://www.evtivity.com/docs/portal/support-cases)), shown while the operator has Support turned on
- **Fleet Billing** - For a session billed to your fleet: the fleet and the state (Not invoiced yet, Invoiced to the fleet, or Paid by the fleet). The fleet invoice goes to the fleet, not to you.
- **Fleet Billing** for a session your fleet invoices to you - "Billed to you via", the fleet name and the state (Not invoiced yet, Invoiced to you, or Paid). Once the session is on an invoice, the **Invoice** row links to it. See [Invoices](https://www.evtivity.com/docs/portal/invoices).

![Session detail with fleet billing](https://www.evtivity.com/screenshots/portal/session-detail-account-billing.png)

### Cost and Tax

Session costs always include tax. When the tariff has tax, the cost row reads **Total cost (incl. tax)** (or **Estimated cost (incl. tax)** while charging) and the page also shows the tax, as your **Show prices** choice in [Personal Info](https://www.evtivity.com/docs/portal/personal-info#show-prices) sets:

| Show prices | Rows |
|-------------|------|
| Including tax (gross) | **Total cost (incl. tax)**, then **Tax included (19%)** with the tax the total contains |
| Excluding tax (net) | **Net amount (before tax)**, **Tax (19%)**, then **Total cost (incl. tax)** |

The tax comes from the tariff as billed. A session billed across tariffs with different tax rates shows the tax without a percentage. A session without tax shows only **Total cost**.

## Data Formatting

| Data | Format | Example |
|------|--------|---------|
| Cost | Session currency, formatted for your language | $12.50, 12,50 € |
| Energy | 2 decimals + kWh | 45.23 kWh |
| Duration | Hours and minutes | 3h 45m |
| Distance | Whole number + Miles or km | 158 Miles |
| Timestamps | Date and time in your language and timezone | Jan 15, 2026, 2:30 PM |

Missing values display as `n/a`.

## Notes

- The session list of a month pages at the list page size the operator sets (10 rows by default).
- Distance calculations depend on having a vehicle registered with a known efficiency rating.
- Session costs are stored in cents and shown in the currency the session was billed in.
