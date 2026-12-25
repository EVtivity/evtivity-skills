Generated from https://www.evtivity.com/docs/portal/activity. Do not edit.

# Activity

View charging history with cost, energy, and distance metrics by month.

## Overview

The Activity tab is the third item in the portal's bottom navigation (Home, Charge, Activity, Reserve while reservations are on, Account). It shows your charging history organized by month with summary metrics and a session list.

![Activity page with the monthly bar chart, the CO₂ card and the sessions](https://www.evtivity.com/screenshots/portal/activity.png)

## Page Layout

The page is organized top to bottom:

### Month Selector

Left and right arrows with an uppercase month label (for example, JANUARY 2026). Tap the arrows to move between months. You cannot move past the current month.

### Metric Toggle

Three segments above the bar chart: **Cost**, **Energy**, and **Distance**. Tap a segment to switch the chart to that metric.

- **Cost** - total charging cost for the selected month, tax included, formatted as currency. Reservation charges of the month are part of the total, and refunds are taken off
- **Energy** - total energy consumed in kWh
- **Distance** - estimated miles or km driven, calculated from energy using your vehicle's efficiency (mi/kWh)

If you have not added a vehicle, the Distance metric uses a default efficiency of 3.5 mi/kWh. See [Vehicles](https://www.evtivity.com/docs/portal/vehicles) for details on how miles are calculated.

### Bar Chart

A bar chart of six months for the selected metric, with the total of the selected month above it. Tap a bar to select that month.

### CO₂ Card

A card with the CO₂ you avoided in the selected month by charging an EV instead of using gasoline.

### Monthly Statement Banner

A card above the session list linking to the itemized statement page for the selected month.

### Session List

Each row in the session list shows:

- **Status dot** - color-coded by session status
- **Location** - the site name, or the station when it has no site name, and the city
- **Distance** - estimated miles or km driven
- **Duration** - how long the session lasted. A running session shows **Charging**, **Idle** or **Paused by the Charger** instead.
- **Fleet** - "Billed to" your fleet and the billing state, when your fleet pays the session
- **Cost** - total session cost, or the cost so far of a running session, followed by "incl. tax" when the session's tariff has tax
- **Refunded** or **Payment failed** - when money was paid back, with the amount, or when a payment did not go through

Tap any session row to view the full session detail page.

### Reservation Charges

When the month has reservation fees or cancellation fees charged outside a session, they are listed under **Reservation Charges** with their amount. A charge can read **Being charged** or **Could not be charged**, and a refund shows beside the amount.

## Session Status Dots

The colored dot on each session row indicates its status:

| Color  | Status    |
|--------|-----------|
| Green  | Active    |
| Gray   | Completed |
| Red    | Failed    |
| Amber | Faulted / Invalid |

## Monthly Statement

The Monthly Statement provides an itemized breakdown of all sessions for the selected month. Access it from the statement card on the Activity page.

The statement table includes the following columns:

- **Date** - session date and time
- **Location** - site name where the session occurred
- **Energy** - kWh delivered during the session
- **Duration** - how long the session lasted
- **Est. Miles** or **km** - estimated distance driven (based on vehicle efficiency and your **Distance Unit**)
- **Cost** - total cost of the session. The column reads **Cost (incl. tax)** when a session cost includes tax.

Reservation charges of the month have rows of their own. A totals row at the bottom sums energy, distance and cost for the month, reservation charges included and refunds taken off. **Example**: sessions of $48.00, reservation charges of $5.00 and a refund of $8.00 give 48.00 + 5.00 - 8.00 = $45.00.

## Notes

- Activity data is only available for authenticated drivers. Guest sessions do not appear here.
- Distance calculations depend on your vehicle efficiency setting. See [Vehicles](https://www.evtivity.com/docs/portal/vehicles).
- Sessions are grouped by the month in which they started, in your timezone.
- The session detail of a faulted or failed session at no cost shows **Not Charged**.
- The Activity page loads the sessions of the selected month each time you open it or change the month.
