Generated from https://www.evtivity.com/docs/csms/sites. Do not edit.

# Sites

Create and manage physical locations where charging stations are deployed.

## Overview

A site represents a physical location (parking garage, office building, retail center) where one or more charging stations are installed. Sites hold address information, coordinates, hours of operation, and configuration for features like free vend, load management, carbon tracking, pricing, and electricity cost.

![Sites list](https://www.evtivity.com/screenshots/csms/sites-list.png)

The search matches any part of a site's ID, name, address, city, state, postal code or country, or the **Location** the list shows (for example `Springs, NY`). It runs as you type, after a short pause, and stays in the page address, so a reload or a shared link keeps it.

## In This Section

- [Site Layout](https://www.evtivity.com/docs/csms/site-layout): See where the stations of a site stand, in 3D and 2D, for each site type.
- [Use the Live Layout](https://www.evtivity.com/docs/csms/site-layout-live): Move around the layout, read station states and details, and replay a past day.
- [Equipment in the Layout](https://www.evtivity.com/docs/csms/site-layout-equipment): What the chargers, signs, vehicles and power equipment in the 3D layout show.
- [Edit the Layout](https://www.evtivity.com/docs/csms/site-layout-edit): Move stations and set the spots, rows and bays of a site.

## Create a Site

1. Navigate to **Sites** in the sidebar.
2. Click **Create Site**.
3. Enter the name (required) and the address.
   Pick the **Site Type**: **Parking Lot** (the default), **Office or Retail**, **Curbside**, **Depot** or **Custom**. It decides how the [layout](https://www.evtivity.com/docs/csms/site-layout) shows the site. For a Parking Lot, also pick the **Station Placement**: **Islands** (the default) or **Lot Edge**.
4. Optionally add coordinates (latitude/longitude) for map display, contact information, and hours of operation.
   The **Country** field takes an ISO 3166-1 code (for example `US` or `DE`) or an English country name (for example `Germany`). It also sets the default **Continuous Load (%)** of the site's panels and circuits for [load management](https://www.evtivity.com/docs/csms/load-management-sharing#capacity-and-continuous-load).
5. Click **Create**.

![Create site](https://www.evtivity.com/screenshots/csms/sites-create.png)

## Import and Export

**Export CSV** downloads the sites that match the current search and filters, with their stations, EVSEs, and connectors. **Download Template** downloads an example file. **Import CSV** creates sites by name and, from rows with a station ID, creates stations with their EVSEs and connectors. Turn on **Update existing records** to change sites and stations that already exist. Rows with a station ID need the `stations:write` permission as well as `sites:write`.

The last column, **stationUsesUnits**, holds `true` or `false` for each station row: the station's **This station has multiple physical units** checkbox. On import, an empty cell leaves an existing station unchanged and a new station unchecked. A row is refused, and changes nothing of its station, when it sets `true` while **Enable Station Units** is off, sets `false` for a station that has units, or changes a model or serial number the station reported at its boot. The other rows still import.

## Site Detail

Click any site in the list to open the detail page. The site detail page has the following tabs.

![Site detail](https://www.evtivity.com/screenshots/csms/site-detail.png)

### Details

Edit the site's name, address, coordinates, contact information, hours of operation and **Site Type**. Hours of operation is a free-form text field displayed in the driver portal's location detail page.

**Station Display Language** sets the language of the station screens at this site. **Company default** follows the display language under Settings > Integrations & Features > Messages. A change updates the screens of the site's online stations. See [Station display messages](https://www.evtivity.com/docs/basics/station-display-messages).

Contact information has a **Make contact info public** toggle. When off (the default) the contact name, email, and phone are visible only to operators and never to drivers. When on, the same three fields appear on the driver portal's charger and location detail pages, and the operator name is published to OCPI roaming partners. The toggle change is captured in the site audit log so a later compliance query can find when each site started or stopped publishing contact details.

The Details tab also shows a read-only summary of the layout, for example **Parking Lot, 2 x 10 spots, 2 transformers**, **Office or Retail, 12 stations on the wall**, **Curbside, 4 + 6 stations**, **Depot, 6 bus bays, 3 truck lanes** or **Custom, stations placed freely**. A Parking Lot with Lot Edge adds **stations along the lot edge**. It links to the **Layout** tab. Changing the site type moves stations outside the new layout to the nearest free position; a station with no free position left stands off the lot. You need `sites:write` to change the site type.

To remove an address, coordinate, or contact detail, empty the field and save. A removed contact email or phone no longer appears to drivers. Changes to the name, address, coordinates, timezone, hours, or public contact reach roaming partners right away.

**Delete** asks for confirmation. A site with stations cannot be deleted. This includes stations deleted from the site, which keep their site for their history: move them to another site first. A site whose payment configuration has payments cannot be deleted either.

The **AI Insights** row shows whether [automatic AI insights](https://www.evtivity.com/docs/csms/ai-insights) watch the site: **In Scope**, **Off** with the reason, or **Suppressed** with **Until** and the end date or **Until resumed**, who suppressed them and why. **Off** means the site is outside the AI insights scope, or system-initiated AI is off: the reason names which, with a link to the **AI Insights Scope** card in [Settings](https://www.evtivity.com/docs/csms/settings-ai#automatic-insights). **Suppress** shows only for a site in the scope. Users with the `sites:write` permission click **Suppress**, enter a reason and an optional end date, and confirm. While the site is suppressed:

- Every station of the site counts as suppressed, also stations added to the site later.
- The site gets no site-level insight: no site incident, site summary, or tariff anomaly.
- When you suppress, the open insights of the site and its stations are dismissed and their waiting actions expire.

When the end date passes, insights resume on their own. **Resume** brings each station back to its own state: in scope, or still suppressed when the station has its own suppression (see [Stations](https://www.evtivity.com/docs/csms/stations#details)). An active maintenance event still suppresses the stations it covers, or every station of the site when it names no stations. The sites list filters by **AI Insights** (**All**, **In Scope**, **Suppressed**) and marks suppressed sites with the **AI Insights Suppressed** badge.

Only operators suppress or resume insights. The AI assistant cannot. The API is `POST /v1/sites/:id/ai-insights/suppress` with a `reason` and an optional `until`, `POST /v1/sites/:id/ai-insights/resume`, and `GET /v1/sites?aiInsights=in_scope` or `suppressed` to filter the list.

![Site with suppressed AI insights](https://www.evtivity.com/screenshots/csms/site-ai-insights-suppressed.png)

![Sites list filtered to suppressed AI insights](https://www.evtivity.com/screenshots/csms/sites-ai-insights-filter.png)

### Metrics

Site performance metrics including total stations, uptime percentage, utilization, total sessions, and energy delivered, plus **Total Revenue (incl. tax)**, **Revenue (excl. tax)**, **Tax Collected**, electricity cost, and **Profit** (revenue excluding tax minus electricity cost). Revenue follows the [dashboard definition](https://www.evtivity.com/docs/csms/dashboard): final costs of ended sessions and reservation fees charged at the site, minus refunds.

![Site metrics tab](https://www.evtivity.com/screenshots/csms/site-metrics-tab.png)

### Sessions

Paginated list of all charging sessions across stations at this site. Filterable by station and status. The tab shows to users with `sessions:read`.

![Site sessions tab](https://www.evtivity.com/screenshots/csms/site-sessions-tab.png)

### Stations

List of all charging stations at this site with their online/offline status, station status, connector counts, and model information. Hover a status badge to see the reason a station is unavailable or faulted.

![Site stations tab](https://www.evtivity.com/screenshots/csms/site-stations-tab.png)

### Layout

See the site and its stations in 3D and 2D. See [Site Layout](https://www.evtivity.com/docs/csms/site-layout).

### Load Management

Configure site-level power limits for dynamic load distribution. Add transformers, panels and circuits with their ratings, and add unmanaged loads. The site limit comes from the transformers, or from the top-level panels. The system distributes available power to active sessions based on the allocation strategy (**Equal Share**, **Priority Based** or **Departure Aware**). See [Load Management](https://www.evtivity.com/docs/csms/load-management) for details.

![Site load management tab](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

### Fleet Readiness

On a Depot, the **Fleet Readiness** tab lists the departures of the fleet vehicles from 2 hours ago to 48 hours ahead, the stations their vehicles charge at, the readiness of each departure and the charging plan of the next 24 hours. It shows with the `loadManagement:read` permission. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

![Fleet Readiness tab](https://www.evtivity.com/screenshots/csms/site-fleet-readiness-tab.png)

### QR Codes

Generate and download QR codes for all stations and EVSEs at this site. QR codes link to the driver portal charging flow. With guest charging on, each code shows its link with a copy button.

![Site QR codes tab](https://www.evtivity.com/screenshots/csms/site-qr-codes-tab.png)

### Pricing

Assign a pricing group to the site. All stations at this site inherit the assigned pricing unless they have a station-level or driver-level pricing override. See [Pricing](https://www.evtivity.com/docs/csms/pricing) for the priority system.

![Site pricing tab](https://www.evtivity.com/screenshots/csms/site-pricing-tab.png)

### Electricity Rates

Record your wholesale cost of electricity for this site so the dashboard can report electricity cost and profit alongside revenue. Add one or more rate periods. Each period has a name, a rate per kWh in the company currency, and an optional time restriction.

Restriction types:

- **Always (flat rate)** - a flat rate that applies whenever no more specific period matches. Use a single Always period for a simple flat rate.
- **Time of day** - applies during a daily time window. Windows that cross midnight (for example 22:00 to 06:00) are supported.
- **Day and time** - applies during a time window on the selected days of the week.
- **Date range** - a seasonal rate that applies between two calendar dates (MM-DD). Ranges that wrap the year end (for example 11-01 to 03-31) are supported.

When a session ends, the system resolves the period that matches the session end time in the site's timezone and stores the electricity cost (energy delivered multiplied by the rate). More specific periods win: date range, then day and time, then time of day, then the Always default. The cost is computed once at session end, at the period of the end time, for the whole session. A session that ended without a cost keeps none until you recalculate it (see below). If no period matches or the lookup fails, the session still completes normally with no electricity cost recorded.

Electricity cost and profit (revenue excluding tax minus electricity cost) appear on the dashboard financial cards and the site and station Metrics tabs.

Profit counts only sessions with an electricity cost. A session that delivered energy gets no electricity cost when the site has no rate period, when no period matches its end time (the site has only restricted periods and no Always default), or when its station has no site. Its revenue stays in revenue but is left out of profit, and the Metrics tabs and the revenue report show how many sessions were left out. The site page warns when the site has no rate period or no default period. Add an Always period to every site so each session gets a cost.

#### Recalculate Electricity Cost

Sessions that ended before a site had rates, or outside every period before you added an Always period, keep no electricity cost. To fill them, click **Recalculate electricity cost** on the Electricity Rates tab and confirm. The same action is on the sessions list filtered to sessions without an electricity cost.

- Each billed session of the site that delivered energy and has no electricity cost gets one from the site's current rate periods, at the period in force when that session ended in the site's timezone, the same way as at session end.
- Existing costs never change. Sessions billed in another currency and sessions of other sites are left alone. Running it again changes nothing.
- Sessions whose end time matches no period keep no cost. The message shown after the run says how many remain.
- Each run that adds costs is recorded in the site's **History** tab with the number of sessions without a cost before and after.
- The action needs permission to edit sites.

![Site without electricity rates](https://www.evtivity.com/screenshots/csms/site-electricity-notice.png)

![Site electricity rates tab](https://www.evtivity.com/screenshots/csms/site-electricity-rates-tab.png)

### Reservations

Available when reservations are enabled in settings. View and manage reservations across all stations at this site.

The **Reservations** switch at the top of the tab allows or blocks new reservations at every station of the site. Turning it off keeps existing reservations. You need `sites:write` to change it.

![Site reservations tab](https://www.evtivity.com/screenshots/csms/site-reservations-tab.png)

### AI Usage

The **AI Usage** tab holds the site's **AI Usage** card:

- **Used** and **Budget**: the site's AI tokens this month against its monthly budget, with the percentage used. When the company currency is USD, the card also shows the cost.
- **Monthly token budget**: leave it empty to use the default site budget from **Settings > AI > Usage and Limits**. 0 means no limit.

![Site AI tab](https://www.evtivity.com/screenshots/csms/site-ai-tab.png)

The tab shows to users with the `aiUsage:read` permission, and to users with access to every site, `sites:write` and `settings.ai:write`. The token figures need `aiUsage:read`. Only users with access to every site, `sites:write` and `settings.ai:write` can change the budget. For everyone else the field is read-only. Whether [automatic insights](https://www.evtivity.com/docs/csms/ai-insights) analyze the site is set in the **AI Insights Scope** card of **Settings > AI > Automatic Insights** (see [Settings](https://www.evtivity.com/docs/csms/settings-ai#automatic-insights)). Users without access to every site see **Only users with access to every site can change this.** See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage#site-budget).

### AI Insights

The **AI Insights** tab lists every [automatic insight](https://www.evtivity.com/docs/csms/ai-insights#ai-insights-tab) of the site, newest first, with its status: site incidents, site summaries, and the insights about its stations, sessions, and reservations. Click a row to open the insight. The tab shows to users with the `aiInsights:read` permission while AI Insights are on. The light bulb button above the assistant button opens this tab.

### Free Vend

Toggle free vend mode to allow charging without driver identification or payment. When enabled:

- The authorize handler accepts any token immediately, skipping validation.
- Sessions skip driver resolution and payment processing.
- OCPP configuration templates are auto-created and pushed to online stations to enable plug-and-charge behavior.

Stations that support OCPP 2.1 receive `AuthCtrlr.Enabled=false` and `TxCtrlr.TxStartPoint=EVConnected`. OCPP 1.6 stations receive best-effort configuration keys. You can edit the generated config templates to add vendor-specific keys.

Turning free vend off pushes authorization back to the online stations. The **Authorization Restore Templates** card links the templates, which hold the values the stations reported when free vend was turned on. See [Free Vend](https://www.evtivity.com/docs/csms/free-vend).

Turning free vend on or off asks for confirmation first.

![Site free vend tab](https://www.evtivity.com/screenshots/csms/site-free-vend-tab.png)

### Autocharge

The **Autocharge** tab turns Autocharge on or off for this site's stations. **Use Company Setting** follows **Settings** > **Integrations & Features** > **Autocharge**; **On** and **Off** override it for this site. You need `sites:write`. See [Autocharge](https://www.evtivity.com/docs/csms/autocharge).

![Site Autocharge tab](https://www.evtivity.com/screenshots/csms/site-autocharge-tab.png)

### Data Plan

The **Data Plan** tab sets the data plan of the site's stations: **Not Set**, **Wi-Fi or Wired** or **Cellular**. A station uses, in this order, a plan set on the station, **Cellular** when a SIM attachment is confirmed on it, the site's plan, and **Wi-Fi or Wired**. So the site's plan reaches the stations that have neither their own plan nor a confirmed SIM.

Choose a plan and click **Save**. The confirmation names how many stations change plan. Online stations get the new plan's settings at once, offline stations at their next boot. The change is recorded in the site's **History**. You need `sites:write`, and a user with access to some sites changes only those sites. See [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-stations#pick-the-cellular-plan) and [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults).

![Site Data Plan tab](https://www.evtivity.com/screenshots/csms/site-data-plan-tab.png)

### Carbon Region

The **Carbon Region** tab assigns the grid region (EPA eGRID subregion or Ember country-level) used for CO₂ tracking on completed sessions. Regions are grouped by country, and the selected region shows its carbon intensity. **No carbon region assigned** leaves new sessions at the site without a CO₂ value. You need `sites:write`. See [Reports](https://www.evtivity.com/docs/csms/reports).

![Site Carbon Region tab](https://www.evtivity.com/screenshots/csms/site-carbon-region-tab.png)

### Maintenance

Schedule maintenance windows for the site. During an active window, affected stations are set Inoperative via OCPP, station displays show a maintenance message, overlapping reservations are cancelled, and in-progress sessions can be gracefully stopped. See [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) for details.

The tab shows to users with `maintenance:read`. Creating, editing and cancelling events needs `maintenance:write`.

![Site maintenance tab](https://www.evtivity.com/screenshots/csms/site-maintenance.png)

### History

Per-site audit trail. Every operator-initiated change to the site is recorded with the actor, the before/after state, and a timestamp.

The tab shows to users with `audit:read`.

![Site history tab](https://www.evtivity.com/screenshots/csms/site-history-tab.png)
