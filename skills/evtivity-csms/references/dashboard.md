Generated from https://www.evtivity.com/docs/csms/dashboard. Do not edit.

# Dashboard

Monitor your charging network with real-time stats, historical snapshots, and trend analysis.

## Overview

The Dashboard is the main landing page of the CSMS. It provides a comprehensive view of your charging network across three display modes: Live, Historical, and Trend. What you see depends on your role and your permissions. The rows you see follow your permissions:

- The financial row, the **Revenue Per Day** chart and the **Payment Breakdown** chart need the payments permission (`payments:read`).
- The **Active Sessions** table needs the sessions permission (`sessions:read`).
- The **Finance** cards show to a Finance Manager only: the invoices permission (`invoices:read`), access to all sites and no dashboard permission (`dashboard:read`). See [Finance](https://www.evtivity.com/docs/csms/dashboard-fleet-finance#finance).
- The OCPP ping cards need access to all sites.
- The worker charts need the logs permission (`logs:read`) and access to all sites. See [Worker Jobs and Cron Jobs](https://www.evtivity.com/docs/csms/dashboard-optional-charts#worker-jobs-and-cron-jobs).

![Live Dashboard with its stat cards and charts](https://www.evtivity.com/screenshots/csms/dashboard.png)

## In This Section

- [Customize the Live Dashboard](https://www.evtivity.com/docs/csms/dashboard-customize): Move and hide the panels of your Live dashboard, and go back to the default layout.
- [Dashboard Figures and Charts](https://www.evtivity.com/docs/csms/dashboard-figures): What each stat card and chart on the Dashboard shows and how it is worked out.
- [Dashboard Cards](https://www.evtivity.com/docs/csms/dashboard-cards): What the insight, security event, load management and site layout cards show, and who sees them.
- [Local Controller, SIM and Worker Charts](https://www.evtivity.com/docs/csms/dashboard-optional-charts): The Dashboard charts for Local Controllers, SIMs and worker jobs, which are hidden by default.
- [Fleet and Finance Dashboards](https://www.evtivity.com/docs/csms/dashboard-fleet-finance): What a fleet user and a Finance Manager see on the Live dashboard.

## Display Modes

Use the mode toggle at the top of the dashboard to switch between views.

### Live Mode

Live mode shows real-time data from your charging network. Stat cards display current values with day-over-day trend arrows that compare the last two snapshot days, normally yesterday and the day before. This avoids comparing an incomplete current day against a full previous day.

Trend arrows use color coding:

| Arrow Color | Meaning |
|-------------|---------|
| Green | Positive change (or negative for metrics where lower is better, like latency) |
| Red | Negative change (or positive for metrics where lower is better) |
| Gray | No change |

Hover (or tap on mobile) a trend arrow to see the exact percentage and the two dates it compares (e.g., "+2.5% (3/12 vs 3/11)").

Trend arrows are suppressed when either of the two days has no snapshot data. On the first 1-2 days after a fresh deployment, the earlier snapshot does not exist yet. The cards then render without arrows instead of showing a misleading +100% vs an empty baseline.

Live updates refresh the numbers as stations and sessions change. Today's numbers are live. All-time totals can take up to a minute to reflect a change to an older record, for example a refund on an old session.

### Historical Mode

Historical mode displays snapshot data for a selected date or date range. Use the date picker to choose a specific day or a range. The picker's earliest selectable date is the oldest snapshot date on record, so you cannot pick a date before the first snapshot. Snapshots are collected daily by a background worker job and stored per site.

When you select a date range, each value is the daily average. Percentages like uptime use weighted averages based on station count.

When a date has no snapshot, the dashboard shows "No snapshot data for this date" over the live cards. Snapshots are populated by a nightly background worker. Each run also fills any missing day of the last week, so a missed run leaves no gap. A brand-new deployment will not have a snapshot for yesterday until the worker has run at least once.

### Trend Mode

Trend mode shows 14-day sparkline charts for each metric. Each stat card displays a mini chart and the percentage change over the 14-day period.

## Active Sessions

Users with the sessions permission see the **Active Sessions** table with real-time updates.

## CO₂ Avoided

When carbon regions are configured on your sites, the dashboard displays a CO₂ Avoided stat card showing the total carbon offset from EV charging sessions.

## Data Filtering

All dashboard data is filtered by your site access permissions. If you have access to specific sites only, the dashboard shows data for those sites. Users with full site access see network-wide aggregations.

## Next Steps

- [Customize the Live Dashboard](https://www.evtivity.com/docs/csms/dashboard-customize)
- [Dashboard Figures and Charts](https://www.evtivity.com/docs/csms/dashboard-figures)
- [Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights)
