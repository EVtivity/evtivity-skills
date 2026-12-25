Generated from https://www.evtivity.com/docs/csms/dashboard-figures. Do not edit.

# Dashboard Figures and Charts

What each stat card and chart on the Dashboard shows and how it is worked out.

This page lists the stat cards and charts of the Live, Historical and Trend modes, and how each figure is counted.

## Stat Cards

In Live mode, the stat cards sit in three rows:

1. **Station network**: **Total Stations**, **Charging Units**, **Total Ports**, **Online**, **Uptime**, **Faults** and **Active Sessions**. On wide screens, all seven cards fit in one row.
2. **Charging activity and connectivity**: **Total Sessions**, **Energy Delivered**, **CO₂ Avoided**, **OCPP Connections**, **Ping Latency** and **Ping Success Rate**.
3. **Financials**: the money cards described below.

**Total Stations** and **Online** count accepted stations. Pending and blocked stations (see [Onboarding Status](https://www.evtivity.com/docs/csms/station-status#onboarding-status)) show as a small note under **Total Stations**. **Faults** counts the stations with a fault. Click it to list them. **Uptime** is described [below](#uptime). The ping cards show only to users with access to all sites, so the second row has 6 cards for them and 4 cards for other users.

**Charging Units** shows when a station of your sites has [units](https://www.evtivity.com/docs/csms/station-units). Without units, the dashboard shows no such card, and the first row has 6 cards. It counts the physical chargers of the accepted stations. A station without [units](https://www.evtivity.com/docs/csms/station-units) counts as one. A station with units counts each unit that has an EVSE in service, plus one when it has EVSEs in service without a unit. For example, one station with 8 boxes of 2 EVSEs shows **Total Stations** 1, **Charging Units** 8 and **Total Ports** 16.

Historical and Trend modes group their cards the same way:

- Historical: **Total Stations**, **Online**, **Uptime** and **Active Sessions** in the first row. **Total Sessions**, **Day Sessions** and **Day Energy** in the second row. With the payments permission, **Total Revenue (incl. tax)**, **Day Revenue**, **Revenue/Session**, **Total Transactions** and **Day Transactions** in the third row.
- Trend: one row of **Total Stations**, **Online**, **Uptime**, **Total Sessions**, **Day Sessions** and **Day Energy**, then **Day Revenue** and **Revenue/Session** with the payments permission.

Every card in a Dashboard row has the height of the tallest card in that row, so the titles, values and notes line up.

**Financials**: **Total Revenue (incl. tax)** and **Today's Revenue (incl. tax)**, transaction count, **Revenue/Session**, **Total Revenue (excl. tax)**, **Total Tax Collected**, total electricity cost, and **Total Profit**, each with a today value. This row shows only to users with the payments permission. A [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager) does not see it. It gets its own revenue cards in the [Finance](https://www.evtivity.com/docs/csms/dashboard-fleet-finance#finance) block. On a phone, the financial cards scroll sideways, one group at a time. Electricity cost and profit are populated from the per-site electricity rate periods configured on each site's Electricity Rates tab. See [Sites](https://www.evtivity.com/docs/csms/sites) for how to configure rate periods.

In Live mode, two more cards can join the financial row: **Billed on Account** and **Unpaid Account Sessions**. They show while at least one account session at your sites waits for its fleet invoice to be paid. **Unpaid Account Sessions** counts these sessions and **Billed on Account** adds up their cost with tax. The amount counts as revenue once the invoice is paid.

When some ended sessions have nobody to bill, **Uncollected** and **Uncollected Sessions** join the row too. See [Uncollected](#uncollected).

A line under the row names the currencies the figures leave out, for example "These figures count amounts in EUR only. Left out: USD (12 sessions)." It shows only when sessions were billed in another currency.

### Uptime

The **Uptime** card covers the last 30 days. It averages the ports of each station first, then the stations:

- A port is down while at least one of its connectors is faulted or unavailable and none of them works. A port with one broken and one working connector still counts as up.
- A fault the station reports for itself as a whole takes all its ports down.
- A port counts from the day of its first status or session, never from before.
- The card shows a dash when no status is recorded.

Example: station A has 2 ports, and one is down for 72 of the 720 hours of 30 days. Its uptime is (90% + 100%) / 2 = 95%. Station B had no outage. The card shows (95% + 100%) / 2 = 97.5%.

### Card States

Every card and chart shows a loading state while its data loads. It shows an error with a **Retry** button when the data fails to load, and an empty state when there is no data. A card never shows a zero or 100% for data that did not load.

### Revenue

Revenue counts what sessions and fees cost, in the company currency:

- The final cost of ended sessions, minus refunds. Money a known driver still owes, for example after a declined credit card, is included.
- A session billed to a fleet counts on the day its invoice is paid.
- Reservation cancellation and no-show fees charged, minus refunds.
- Active sessions are not counted. Their running cost is an estimate until the session ends.

Revenue includes tax. Every session stores its net amount and tax with its cost, per tariff segment and tax rate, so **Total Revenue (excl. tax)** reads the stored split instead of recomputing it. A partly refunded session and each reservation fee are split at their own tax rate. **Total Tax Collected** is the tax that revenue contains. Tax is owed to the tax authority, so profit is computed from revenue excluding tax:

```
profit = revenue (excl. tax) - electricity cost
```

Profit can be negative. Today's values count sessions started today and fees charged today. Sessions billed in an earlier company currency are left out of revenue totals. A refund or credit note lowers the day of its session, so an earlier month can still change.

**Revenue/Session** divides the revenue of billed sessions by the number of billed sessions. Reservation fees are left out. Live and historical mode use the same definition.

Profit counts only sessions with an electricity cost. To find the sessions it leaves out, select **Missing** in the electricity cost filter of the [sessions list](https://www.evtivity.com/docs/csms/sessions#session-list). See [Electricity Rates](https://www.evtivity.com/docs/csms/site-electricity-rates) and [Recalculate Electricity Cost](https://www.evtivity.com/docs/csms/site-electricity-rates#recalculate-electricity-cost). Profit also leaves out the electricity cost of unpaid account (fleet) sessions until their invoice is paid. The electricity cost counts the same sessions as the revenue, on the same date: a paid account session counts on its invoice payment date.

### Uncollected

**Uncollected** is the cost of ended sessions that nobody can be billed for: no driver, no fleet account, no guest payment and no roaming partner. An example is a session a station started for an unknown RFID card. The amount includes tax. It is not part of revenue, tax or profit.

- Click the link on the card to open these sessions in the sessions list, under the status **Uncollected**.
- The figure exists only while a payment provider is chosen in **Settings** > **Payment**. Without one, you bill outside EVtivity, and every session with a cost counts as revenue.
- Money a known driver still owes is not uncollected. It stays in revenue.

Example: the ended sessions of a day cost 119.00 with 19% tax. One of them cost 11.90, and a station started it for an unknown RFID card. Revenue is 107.10, tax 17.10, and **Uncollected** 11.90.

## Charts

The dashboard includes these chart panels:

- **Station Status** - Connector status distribution across your network (available, occupied, charging, faulted, etc.)
- **Top Utilization by Site** - Per-site utilization over a date range, measured per charging port in service. It never exceeds 100%.
- **Energy Delivered** - Energy delivered over time
- **Sessions per Day** - Session count over time
- **Revenue Per Day** - Revenue over time, by the same definition as the revenue cards (payments permission)
- **Payment Breakdown** - Payment status distribution (captured, pending, failed, refunded) (payments permission)
- **Peak Usage (Hour x Day)** - Heatmap showing sessions by hour and day of week
- **Site Layout** - A 3D view of one site, its stations and their surroundings, above the Site Map. The surroundings are a parking lot, an office or retail site, a curbside street, a depot or a custom site (see [Site Layout](https://www.evtivity.com/docs/csms/dashboard-cards#site-layout))
- **Site Map** - Geographic map of your site locations

These charts are hidden by default, like the [Security Events](https://www.evtivity.com/docs/csms/dashboard-cards#security-events) card and the [Local Controller, SIM and worker charts](https://www.evtivity.com/docs/csms/dashboard-optional-charts). Show them in [customize mode](https://www.evtivity.com/docs/csms/dashboard-customize):

- **Locations by City** - Accepted stations per city of your sites, most stations first. The tooltip shows the number of sites. Cities are matched without case or extra spaces. Sites without a city are grouped as **Unknown City**, and the cities past the top 20 as **Other Cities**.
- **EVSEs by Connector Type** - EVSEs in service per connector type at your accepted stations. An EVSE with connectors of two types counts under each type. The tooltip also shows the number of connectors.
- **Plug & Charge** - Sessions started with a Plug & Charge contract at your sites and their energy, per day over a date range. Users with access to all sites who can read drivers (`drivers:read`) also see the number of active contracts, which is company-wide. See [Enable Plug and Charge](https://www.evtivity.com/docs/csms/plug-and-charge#enable-plug-and-charge).
- **Free Vend** - [Free vend](https://www.evtivity.com/docs/csms/free-vend) sessions at your sites and their energy, per day over a date range, with the number of your sites that have free vend turned on.

![Locations by City, EVSEs by Connector Type, Plug & Charge and Free Vend charts](https://www.evtivity.com/screenshots/csms/dashboard-new-charts.png)

![Top Utilization by Site chart](https://www.evtivity.com/screenshots/csms/dashboard-utilization.png)

### Chart Date Ranges

Chart date ranges are whole calendar days in the system timezone. **This Month** covers the first of the month up to today, **Last Month** the whole month before. Days without data show as zero.

These charts have date pickers: energy, sessions, revenue, peak usage, utilization, Plug & Charge and free vend. Two days in the wrong order stay in the fields with a message, and the chart does not load them.

The API mirrors the rule on its side. It answers these requests with `400 VALIDATION_ERROR` instead of silently returning the data of the last 7 days:

- a zero or negative day count
- an invalid custom `from` or `to` date
- `from > to`
- a range longer than 90 days
- a `from` date in the future
