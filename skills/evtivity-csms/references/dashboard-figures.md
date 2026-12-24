Generated from https://www.evtivity.com/docs/csms/dashboard-figures. Do not edit.

# Dashboard Figures and Charts

What each stat card and chart on the Dashboard shows and how it is worked out.

This page lists the stat cards and charts of the Live, Historical and Trend modes, and how each figure is counted.

## Stat Cards

In Live mode, the stat cards sit in three rows:

1. **Station network**: **Total Stations**, **Charging Units**, **Total Ports**, **Online**, **Uptime**, **Faults** and **Active Sessions**. On wide screens, all seven cards fit in one row.
2. **Charging activity and connectivity**: **Total Sessions**, **Energy Delivered**, **CO₂ Avoided**, **OCPP Connections**, **Ping Latency** and **Ping Success Rate**.
3. **Financials**: the money cards described below.

**Total Stations** and **Online** count accepted stations. Pending and blocked stations (see [Onboarding Status](https://www.evtivity.com/docs/csms/station-status#onboarding-status)) show as a small note under **Total Stations**. **Uptime** is the uptime percentage over the last 30 days. The ping cards show only to users with access to all sites, so the second row has 6 cards for them and 4 cards for other users.

**Charging Units** shows when a station of your sites has [units](https://www.evtivity.com/docs/csms/station-units). Without units, the dashboard shows no such card, and the first row has 6 cards. It counts the physical chargers of the accepted stations. A station without [units](https://www.evtivity.com/docs/csms/station-units) counts as one. A station with units counts each unit that has an EVSE in service, plus one when it has EVSEs in service without a unit. For example, one station with 8 boxes of 2 EVSEs shows **Total Stations** 1, **Charging Units** 8 and **Total Ports** 16.

Historical and Trend modes group their cards the same way:

- Historical: **Total Stations**, **Online**, **Uptime** and **Active Sessions** in the first row. **Total Sessions**, **Day Sessions** and **Day Energy** in the second row. With the payments permission, **Total Revenue (incl. tax)**, **Day Revenue**, **Revenue/Session**, **Total Transactions** and **Day Transactions** in the third row.
- Trend: one row of **Total Stations**, **Online**, **Uptime**, **Total Sessions**, **Day Sessions** and **Day Energy**, then **Day Revenue** and **Revenue/Session** with the payments permission.

Every card in a Dashboard row has the height of the tallest card in that row, so the titles, values and notes line up.

**Financials**: **Total Revenue (incl. tax)** and **Today's Revenue (incl. tax)**, transaction count, **Revenue/Session**, **Total Revenue (excl. tax)**, **Total Tax Collected**, total electricity cost, and **Total Profit**, each with a today value. This row shows only to users with the payments permission. A [Finance Manager](https://www.evtivity.com/docs/csms/finance-manager) does not see it. It gets its own revenue cards in the [Finance](https://www.evtivity.com/docs/csms/dashboard-fleet-finance#finance) block. On a phone, the financial cards scroll sideways, one group at a time. Electricity cost and profit are populated from the per-site electricity rate periods configured on each site's Electricity Rates tab. See [Sites](https://www.evtivity.com/docs/csms/sites) for how to configure rate periods.

In Live mode, two more cards can join the financial row: **Billed on Account** and **Unpaid Account Sessions**. They show while at least one account session at your sites waits for its fleet invoice to be paid. **Unpaid Account Sessions** counts these sessions and **Billed on Account** adds up their cost with tax. The amount counts as revenue once the invoice is paid.

### Card States

Every card and chart shows a loading state while its data loads. It shows an error with a **Retry** button when the data fails to load, and an empty state when there is no data. A card never shows a zero or 100% for data that did not load.

### Revenue

Revenue counts money actually charged, in the company currency:

- The final cost of ended sessions, minus refunds.
- Reservation cancellation and no-show fees charged, minus refunds.
- Active sessions are not counted. Their running cost is an estimate until the session ends.

Revenue includes tax. Every session stores its net amount and tax with its cost, per tariff segment and tax rate, so **Total Revenue (excl. tax)** reads the stored split instead of recomputing it. A partly refunded session and each reservation fee are split at their own tax rate. **Total Tax Collected** is the tax that revenue contains. Tax is owed to the tax authority, so profit is computed from revenue excluding tax:

```
profit = revenue (excl. tax) - electricity cost
```

Profit can be negative. Today's values count sessions started today and fees charged today. Sessions billed in an earlier company currency are left out of revenue totals.

**Revenue/Session** divides the revenue of billed sessions by the number of billed sessions. Reservation fees are left out. Live and historical mode use the same definition.

Profit counts only sessions with an electricity cost. To find the sessions it leaves out, select **Missing** in the electricity cost filter of the [sessions list](https://www.evtivity.com/docs/csms/sessions#session-list). See [Electricity Rates](https://www.evtivity.com/docs/csms/site-electricity-rates) and [Recalculate Electricity Cost](https://www.evtivity.com/docs/csms/site-electricity-rates#recalculate-electricity-cost). Profit also leaves out the electricity cost of unpaid account (fleet) sessions until their invoice is paid. The electricity cost counts the same sessions as the revenue, on the same date: a paid account session counts on its invoice payment date.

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

Chart date ranges are whole calendar days in the system timezone. Days without data show as zero.

These charts have date pickers: energy, sessions, revenue, peak usage, utilization, Plug & Charge and free vend. The pickers constrain the **start** input to `max = end` and the **end** input to `min = start`, so the UI cannot produce an inverted range.

The API mirrors the rule on its side. It answers these requests with `400 VALIDATION_ERROR` instead of silently returning the data of the last 7 days:

- a zero or negative day count
- an invalid custom `from` or `to` date
- `from > to`
- a range longer than 90 days
- a `from` date in the future
