Generated from https://www.evtivity.com/docs/csms/dashboard. Do not edit.

# Dashboard

Monitor your charging network with real-time stats, historical snapshots, and trend analysis.

## Overview

The Dashboard is the main landing page of the CSMS. It provides a comprehensive view of your charging network across three display modes: Live, Historical, and Trend. Every user sees the same dashboard. The rows you see follow your permissions:

- The financial row, the **Revenue History** chart and the **Payment Breakdown** chart need the payments permission (`payments:read`).
- The **Active Sessions** table needs the sessions permission (`sessions:read`).
- The **Finance** cards show to a Finance Manager only: the invoices permission (`invoices:read`), access to all sites and no dashboard permission (`dashboard:read`). See [Finance](#finance).
- The OCPP ping cards need access to all sites.
- The worker charts need the logs permission (`logs:read`) and access to all sites. See [Worker Jobs and Cron Jobs](#worker-jobs-and-cron-jobs).

![Dashboard](https://www.evtivity.com/screenshots/csms/dashboard.png)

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

Trend arrows are suppressed when either of the two days has no snapshot data. On the first 1-2 days after a fresh deployment, the earlier snapshot does not exist yet, so the cards render without arrows instead of showing a misleading +100% vs an empty baseline. The snapshot endpoint surfaces a `hasData` flag the frontend uses to make this decision.

Live updates refresh the numbers as stations and sessions change. Today's numbers are live. All-time totals can take up to a minute to reflect a change to an older record, for example a refund on an old session.

### Customize the Live Dashboard

Each user can arrange the panels of the Live dashboard: the charts, lists and tables, **Active Insights**, **Load Management**, **Site Layout**, for a fleet user the fleet charts and, for a Finance Manager, the finance charts and tables. The stat cards stay in their fixed order and cannot be moved or hidden. This covers the charging stat rows, the financial row, the fleet cards and the **Finance** stat rows and revenue cards. The layout is saved on the server for your account, so it follows you to every browser.

1. In Live mode, click the **Customize** button (the sliders icon next to the mode toggle). Every panel shows a hide button. On a computer or tablet, every panel also shows a drag handle. On a phone, it shows up and down arrow buttons instead.
2. Move a panel:
   - Drag it by its handle. With the keyboard, press Space or Enter on the handle, move it with the arrow keys, and press Space or Enter to drop it (Escape cancels).
   - On a phone, tap its up or down arrow to move it one place.
3. Click the hide button of a panel to hide it. Hidden panels are listed under **Hidden** in the bar above the dashboard. Click one there to show it again. It moves to the top of the panels, right under the bar, so you see it at once.
4. Click the button again (now a check icon, **Done**) to leave customize mode.

**Reset Layout** in the customize bar removes your saved layout after a confirmation, and the Live dashboard returns to the default panel order with the default panels. When your layout cannot be saved, the dashboard shows an error and keeps the previous layout.

The layout only orders and hides panels. It never shows a panel your permissions do not allow, and such panels are not offered in the **Hidden** list. Historical and Trend modes keep the default order and show all their charts, whatever you hide in Live mode.

![Dashboard in customize mode](https://www.evtivity.com/screenshots/csms/dashboard-customize.png)

### Historical Mode

Historical mode displays snapshot data for a selected date or date range. Use the date picker to choose a specific day or a range. The picker's earliest selectable date is the oldest snapshot date on record, so you can't pick pre-history dates that would only render a `No Data` overlay. Snapshots are collected daily by a background worker job and stored per site.

When you select a date range, values are aggregated across days. Percentages like uptime use weighted averages based on station count.

The snapshot endpoint returns a `hasData` flag the dashboard uses to decide whether to show the snapshot stat cards or fall back to the live cards under a No Data overlay. Snapshots are populated by a nightly background worker. Each run also fills any missing day of the last week, so a missed run leaves no gap. A brand-new deployment will not have a snapshot for yesterday until the worker has run at least once.

### Trend Mode

Trend mode shows 14-day sparkline charts for each metric. Each stat card displays a mini chart and the percentage change over the 14-day period.

## Stat Cards

In Live mode, the stat cards sit in three rows:

1. **Station network**: **Total Stations**, **Charging Units**, **Total Ports**, **Online**, **Uptime**, **Faults** and **Active Sessions**. On wide screens, all seven cards fit in one row.
2. **Charging activity and connectivity**: **Total Sessions**, **Energy Delivered**, **CO₂ Avoided**, **OCPP Connections**, **Ping Latency** and **Ping Success Rate**.
3. **Financials**: the money cards described below.

**Total Stations** and **Online** count accepted stations. Pending and blocked stations (see [Onboarding Status](https://www.evtivity.com/docs/csms/stations#onboarding-status)) show as a small note under **Total Stations**. **Uptime** is the uptime percentage over the last 30 days. The ping cards show only to users with access to all sites, so the second row has 6 cards for them and 4 cards for other users.

**Charging Units** shows when a station of your sites has [units](https://www.evtivity.com/docs/csms/stations#units). Without units, the dashboard shows no such card, and the first row has 6 cards. It counts the physical chargers of the accepted stations. A station without [units](https://www.evtivity.com/docs/csms/stations#units) counts as one. A station with units counts each unit that has an EVSE in service, plus one when it has EVSEs in service without a unit. For example, one station with 8 boxes of 2 EVSEs shows **Total Stations** 1, **Charging Units** 8 and **Total Ports** 16.

Historical and Trend modes group their cards the same way:

- Historical: **Total Stations**, **Online**, **Uptime** and **Active Sessions** in the first row. **Total Sessions**, **Day Sessions** and **Day Energy** in the second row. With the payments permission, **Total Revenue (incl. tax)**, **Day Revenue**, **Revenue/Session**, **Total Transactions** and **Day Transactions** in the third row.
- Trend: one row of **Total Stations**, **Online**, **Uptime**, **Total Sessions**, **Day Sessions** and **Day Energy**, then **Day Revenue** and **Revenue/Session** with the payments permission.

Every card in a Dashboard row has the height of the tallest card in that row, so the titles, values and notes line up.

**Financials**: **Total Revenue (incl. tax)** and **Today's Revenue (incl. tax)**, transaction count, **Revenue/Session**, **Total Revenue (excl. tax)**, **Total Tax Collected**, total electricity cost, and **Total Profit**, each with a today value. This row shows only to users with the payments permission. A [Finance Manager](https://www.evtivity.com/docs/csms/users#finance-manager) does not see it. It gets its own revenue cards in the [Finance](#finance) block. On a phone, the financial cards scroll sideways, one group at a time. Electricity cost and profit are populated from the per-site electricity rate periods configured on each site's Electricity Rates tab. See [Sites](https://www.evtivity.com/docs/csms/sites) for how to configure rate periods.

### Card States

Every card and chart shows a loading state while its data loads, an error with a **Retry** button when the data fails to load, or an empty state when there is no data. A card never shows a zero or 100% for data that did not load.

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

Profit counts only sessions with an electricity cost. To find the sessions it leaves out, select **Missing** in the electricity cost filter of the [sessions list](https://www.evtivity.com/docs/csms/sessions#session-list). See [Electricity Rates](https://www.evtivity.com/docs/csms/sites#electricity-rates) and [Recalculate Electricity Cost](https://www.evtivity.com/docs/csms/sites#recalculate-electricity-cost). Profit also leaves out the electricity cost of unpaid account (fleet) sessions until their invoice is paid. The electricity cost counts the same sessions as the revenue, on the same date: a paid account session counts on its invoice payment date.

## Active Insights

The **Active Insights** card shows below the stat cards, full width. It shows the open and pending [automatic insights](https://www.evtivity.com/docs/csms/ai-insights) of your sites as cards in a row that scrolls sideways: three in view on wide screens, two on medium screens, and one on phones. Dots below the row show the scroll position. Click a dot to scroll to it. Site incidents come first. Click a card to open the insight, or **View All** to open the AI Insights list.

![Active Insights card](https://www.evtivity.com/screenshots/csms/ai-insights-dashboard.png)

The card needs the `aiInsights:read` permission and shows only while AI Insights are on, with **No open insights** when none are open. When AI Insights are off, the dashboard shows no insights, even ones that are still open. See [Active Insights Card](https://www.evtivity.com/docs/csms/ai-insights#active-insights-card).

## Charts

The dashboard includes these chart panels:

- **Station Status** - Connector status distribution across your network (available, occupied, charging, faulted, etc.)
- **Utilization** - Per-site utilization over a date range, measured per charging port in service. It never exceeds 100%.
- **Energy History** - Energy delivered over time
- **Session History** - Session count over time
- **Revenue History** - Revenue over time, by the same definition as the revenue cards (payments permission)
- **Payment Breakdown** - Payment status distribution (captured, pending, failed, refunded) (payments permission)
- **Peak Usage** - Heatmap showing sessions by hour and day of week
- **Site Layout** - A 3D view of one site, its stations and their surroundings (a parking lot, an office or retail site, or a curbside street), above the Site Map (see [Site Layout](#site-layout))
- **Site Map** - Geographic map of your site locations

Four more charts are hidden by default. Show them in [customize mode](#customize-the-live-dashboard):

- **Locations by City** - Accepted stations per city of your sites, most stations first. The tooltip shows the number of sites. Cities are matched without case or extra spaces. Sites without a city are grouped as **Unknown City**, and the cities past the top 20 as **Other Cities**.
- **EVSEs by Connector Type** - EVSEs in service per connector type at your accepted stations. An EVSE with connectors of two types counts under each type. The tooltip also shows the number of connectors.
- **Plug & Charge** - Sessions started with a Plug & Charge contract at your sites and their energy, per day over a date range. Users with access to all sites who can read drivers (`drivers:read`) also see the number of active contracts, which is company-wide. See [Enable Plug and Charge](https://www.evtivity.com/docs/csms/certificates#enable-plug-and-charge).
- **Free Vend** - [Free vend](https://www.evtivity.com/docs/csms/free-vend) sessions at your sites and their energy, per day over a date range, with the number of your sites that have free vend turned on.

![Locations by City, EVSEs by Connector Type, Plug & Charge and Free Vend charts](https://www.evtivity.com/screenshots/csms/dashboard-new-charts.png)

![Top Utilization by Site chart](https://www.evtivity.com/screenshots/csms/dashboard-utilization.png)

### Chart Date Ranges

Chart date ranges are whole calendar days in the system timezone. Days without data show as zero.

The chart date pickers (energy, sessions, revenue, peak usage, utilization, Plug & Charge, free vend) constrain the **start** input to `max = end` and the **end** input to `min = start`, so the UI cannot produce an inverted range. The API mirrors the rule on its side: a zero or negative day count, an invalid custom `from` or `to` date, `from > to`, a range longer than 90 days, or a `from` date in the future gets a `400 VALIDATION_ERROR` instead of silently receiving last-7-days data.

## Security Events

The **Security Events** card shows the security events your stations reported (OCPP security event notifications) by severity and by station. It is hidden by default: add it in [customize mode](#customize-the-live-dashboard) with **Customize**, and it shows full width, right after the Station Status chart. The donut counts the events of each severity: critical, high, medium, low and info. The table lists the stations with events, the worst severity first, then the stations with the most events. Rows of stations with a critical event are red. Click a station to open its [Security](https://www.evtivity.com/docs/csms/stations#security) tab.

Pick the range: **Last 24 Hours**, **Last 7 Days** (the default) or **Last 30 Days**. With access to more than one site you can pick a site. The **Severity** filter narrows only the station table: the donut always shows every severity. The table shows 20 stations a page, with **Prev** and **Next** below it when there are more. The donut counts every event in the range on every page.

The card needs the `securityEvents:read` permission, which operators have by default and viewers do not. A station's events count from the time the CSMS received them, and a site-restricted user sees a station's events only from the time it stands at one of their sites.

## Load Management

The **Load Management** card shows, for every site of yours with load management on, whether the station limits are in force, what load management waits for and what needs action. It uses the [station limit status](https://www.evtivity.com/docs/csms/load-management#station-limit-status) and its three colors: green for a limit in force, yellow for waiting with nothing wrong yet, red for needs action.

![Load Management card](https://www.evtivity.com/screenshots/csms/dashboard-load-management.png)

- **Verdict**: a line in the color of the worst state. Red names how many sites need attention, with the red and yellow station counts. Yellow names how many stations are waiting. Green reads "All sites run within their limits".
- **Totals**: the stations by color as three counts (**Green**, **Yellow**, **Red**) with a bar, the number of load-managed stations and sites, and the total draw of the total capacity. Click a count to show only the sites with stations of that color. Click it again to show all sites.
- **Sites, Worst First**: a slider of site cards, the sites over capacity or with red stations first. Each card has a top edge in its color, the site name linked to its **Load Management** tab, a label (**N Red**, **N Waiting**, **Over Capacity** or **All in Force**), the draw of the capacity with the percent free and a power bar, one square per station in its color, and up to 3 issues, each with the station linked to its pane and its state. Move through the cards with the arrow buttons, a swipe or the left and right arrow keys.
- **Needs Action**: a table of the red stations, most severe first: **Station** (linked to its pane), **Site**, **Problem** (the first sentence of its state) and **Open Station**, 10 rows a page.

The card reads the status that each load management cycle stores after it sends its limits, so it can lag the **Load Management** tab by one cycle, about 10 seconds. A site not checked yet says so. It needs the `loadManagement:read` permission. It shows by default while one of your sites has load management on. Otherwise it is hidden, and you can show it in [customize mode](#customize-the-live-dashboard).

## Site Layout

The **Site Layout** card shows the 3D [layout](https://www.evtivity.com/docs/csms/sites#layout) of one site, read only, above the Site Map. It opens on a view in front of the chargers, at about eye height. Drag to look around, scroll or pinch to zoom toward the pointer, double-click or double-tap a charger to glide in to it, and click **Reset View** to return to the front view. **Full Screen** fills the screen with the view, with its labels, popups, summary chip and station list; press Escape or click **Exit Full Screen** to return (on an iPhone the view fills the browser window instead). Click a station for its details, with **Open Station**. The card has no editing: click **Open Site Layout** to change the layout on the site's Layout tab.

![Site Layout card](https://www.evtivity.com/screenshots/csms/dashboard-site-layout.png)

The card updates live, like the Layout tab. It shows the same live power on the load management links and panel bars, the blinking status lights of faulted stations, the AI insight markers, the summary chip, the station list and the driver avatars over charging cars with their session details (see [Layout](https://www.evtivity.com/docs/csms/sites#layout)). Day replay is on the Layout tab only.

Pick the site in the list at the top of the card. Your choice is saved with your dashboard layout and follows you to every browser. Until you pick one, the card shows the first of your sites that has stations. When the site you picked is deleted or you lose access to it, the card shows that site instead and says so. The list shows only the sites you can access.

The card needs the `sites:read` permission. Like the other panels, you can move or hide it in [customize mode](#customize-the-live-dashboard). The 3D view renders only while the card is on screen and the browser tab shows. When the browser cannot show 3D (WebGL is not available), the card shows a note and the **Open Site Layout** link.

## Local Controllers

While **Enable Local Controllers** is on (see [Turn On Local Controllers](https://www.evtivity.com/docs/csms/local-controllers#turn-on-local-controllers)), three Local Controller charts are available. They are hidden by default: show them in [customize mode](#customize-the-live-dashboard). While the setting is off, the charts are not shown or offered, and a layout that holds them keeps their place for when it is on again. Each chart needs the `stations:read` permission and shows the controllers of your sites only.

- **Local Controller Status**: two bars. **Controllers** counts your controllers online and offline. **Member Stations** counts their members online, **Offline Through Controller** (the member is offline because its controller is offline) and **Offline** (the member is offline while its controller is online).
- **Local Controller Held Messages and Link Drops**: per controller, the transaction messages it holds now after the CSMS refused them repeatedly (see [held messages](https://www.evtivity.com/docs/csms/local-controller-offline)), and how often its link to the CSMS dropped in the chosen date range. CSMS restarts are not counted. Link drops come from the connection log, which keeps 90 days by default.
- **Local Controller Budget**: per controller that runs a [delegated panel](https://www.evtivity.com/docs/csms/local-controller-power-sharing), the zone budget it last reported in kW beside what its members draw now. A budget that is older than 60 seconds while the controller is online, not bounded, or for an older zone configuration shows as unconfirmed in the tooltip.

Example: a depot controller with 12 members reports a budget of 138 kW (200 A x 230 V x 3 phases) while its members draw 96 kW, so the bars show 138 and 96.

## SIMs

While a SIM provider is on (Hologram or 1NCE, see [SIM Providers](https://www.evtivity.com/docs/integrations/sim-providers)), four SIM charts are available. They are hidden by default: show them in [customize mode](#customize-the-live-dashboard). While both providers are off, the charts are not shown or offered, and a layout that holds them keeps their place for when a provider is on again. **Read Signal from Stations** alone does not show them. Each chart needs the `sims:read` permission. A user with access to some sites only sees the SIMs attached to stations of those sites, with the data from while they were attached there.

The charts show only what a **Refresh** on a station's [Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) tab or on a [SIM](https://www.evtivity.com/docs/csms/sims) page stored. They never call the provider.

- **SIMs by State**: one bar per provider state of each SIM's last Refresh: **Active**, **Suspended**, **Pending**, **Inactive** and **Other** (test or unknown). **Not Fetched** counts SIMs without a stored status, and **Deactivated in CSMS** counts SIMs deactivated in the CSMS, whatever the provider reports.
- **SIMs Near Their Data Limit**: the 10 active SIMs that use the largest share of the data limit their provider reports. A bar is red at the limit, amber from 80 percent and blue below. The line under the title counts the SIMs at and near the limit.
- **SIM Data Used**: the cellular data of the stored SIM sessions in the chosen date range, per day, by the day each session ended.
- **SIM Alerts**: the stored SIM alerts in the chosen date range, by kind: **Data Limit Reached**, **Data Warning**, **Moved to Another Device**, **Device Model Changed** and **First Device**.

Example: a SIM with a 1 GB limit that used 850 MB at its last Refresh shows an amber bar at 85 percent.

## Worker Jobs and Cron Jobs

The worker runs the background jobs and the scheduled (cron) jobs of the CSMS. Four charts show its work. They are hidden by default: show them in [customize mode](#customize-the-live-dashboard). They show and are offered only to users with the dashboard permission (`dashboard:read`), the logs permission (`logs:read`) and access to all sites, because the jobs cover the whole company.

- **Worker Jobs by Queue**: one bar per queue for the jobs started in the last 24 hours, split into **Completed**, **Failed**, **Running** and **Unfinished**. A job is unfinished when it started 30 minutes ago or more and never finished: the worker stopped in the middle of it, or it still runs. The line under the title counts the jobs, the failed jobs and the unfinished jobs.
- **Worker Job Throughput**: the jobs started in each hour of the last 24 hours, completed and failed, in your time zone.
- **Worker Job Duration**: the **Average** and **Longest** duration in seconds of the jobs that finished in the last 24 hours, per queue.
- **Cron Jobs**: a full-width table of every scheduled job with the columns **Cron Job**, **Status**, **Last Run**, **Duration** and **Schedule**. A failed run shows its error under the name. A cron job that never ran shows **Not Run Yet**. The duration shows only beside **Completed**. The line under the title counts the cron jobs, the failed ones and the overdue ones.

A cron job is **Overdue** when no run started within 10 minutes of its due time. The badge stays until the next run starts. Example: a cron job that runs every 15 minutes last ran at 10:00. Its next due time is 10:15, so from 10:25 it shows **Overdue**.

**View Worker Logs** opens the **Workers** tab of the **Logs** page. The charts reload every 60 seconds.

The number of jobs waiting in each queue is not on the Dashboard. It shows in Grafana only. See [Monitoring](https://www.evtivity.com/docs/deployment/docker-compose#monitoring).

## Fleets

While **Enable Fleet** is on (see [Fleet](https://www.evtivity.com/docs/csms/settings#fleet)), a [fleet user](https://www.evtivity.com/docs/csms/users#fleet-users) sees the fleet cards on its Live dashboard. The fleet search in the **Fleets** section header picks one of its fleets. Clear it to see all of them. The date range next to it applies to every fleet card and chart. On a phone, the search and the date range stack under the heading.

| Card | Shows |
| --- | --- |
| Fleet Sessions | Sessions billed to the fleets that started in the date range. |
| Fleet Energy | Energy delivered by those sessions. |
| Fleet Cost | Cost of those sessions in the company currency. Needs `payments:read`. |
| Credit Limit Used | For all fleets, the fleet closest to its credit limit: what it owes now (unbilled, invoiced and running sessions) as a share of its limit, with the fleet named under the value. With one fleet picked, that fleet's own share. Needs `payments:read`. |

A fleet user sees the sessions billed to its fleets, at every site.

Other users get no fleet cards, no fleet search and no fleet charts, even with the `fleets:read` permission. This includes admins, operators and the Finance Manager. They use the [Fleets](https://www.evtivity.com/docs/csms/fleets) pages, and a fleet chart in a layout saved earlier does not show. A fleet user sees four fleet charts by default, for the fleet and date range picked above the cards: **Fleet Energy per Day**, **Fleet Sessions per Day**, **Fleet Cost per Day** (with `payments:read`) and **Latest Fleet Invoices** (the newest fleet invoices and credit notes, with `payments:read` and `invoices:read`). Like the other panels, they can be moved or hidden in [customize mode](#customize-the-live-dashboard). While **Enable Fleet** is off, no fleet card or chart shows.

A fleet user with `sessions:read` also sees the **Charging Sessions** card: the newest sessions billed to its fleets, 20 a page, for the fleet picked above the cards. Costs show only with `payments:read`. Click a session to see its details.

## Finance

The **Finance** block shows in Live mode to a [Finance Manager](https://www.evtivity.com/docs/csms/users#finance-manager): a user with the `invoices:read` permission and access to all sites who has no `dashboard:read` permission. Admins and operators do not see it and cannot add its panels with **Customize**. They use the [Invoices](https://www.evtivity.com/docs/csms/invoices) and [Payments](https://www.evtivity.com/docs/csms/payments) pages. Fleet users do not see it.

- The **Finance** section header holds its own date range for the stat cards.
- With `payments:read`, seven revenue cards sit above the **Invoiced** card, in rows that wrap to the screen: revenue with and without tax, revenue per session, transactions, tax collected, electricity cost and profit, all totals for the date range.
- The stat cards show invoiced and received money for the date range, and the outstanding and overdue amounts. Each card is one link: click anywhere on it to open the matching filtered list of invoices or payments. A small arrow in its corner marks the link.
- The **Revenue by Month**, **Outstanding by Age**, **Overdue Invoices** and **Payments to Assign** panels show by default. Like the other panels, you can move or hide them in [customize mode](#customize-the-live-dashboard).

A Finance Manager sees this block and no charging cards or charts. It never sees the financial row of admins and operators. No figure shows twice: the revenue cards count session revenue, and the other **Finance** cards count invoices and payments. See [Finance Cards on the Dashboard](https://www.evtivity.com/docs/csms/finance#finance-cards-on-the-dashboard) for each card.

## Active Sessions

Users with the sessions permission see the **Active Sessions** table with real-time updates.

## CO₂ Avoided

When carbon regions are configured on your sites, the dashboard displays a CO₂ Avoided stat card showing the total carbon offset from EV charging sessions.

## Data Filtering

All dashboard data is filtered by your site access permissions. If you have access to specific sites only, the dashboard shows data for those sites. Users with full site access see network-wide aggregations.
