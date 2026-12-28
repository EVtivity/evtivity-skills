Generated from https://www.evtivity.com/docs/csms/site-page. Do not edit.

# Site Page

Every tab of the site page, what it shows and which permission it needs.

Click any site in the list to open the detail page. The site detail page has the following tabs.

![Details tab of a site with its tabs and address](https://www.evtivity.com/screenshots/csms/site-detail.png)

**Times.** Every tab shows and takes times in the time zone of the site. The same holds for the pages and list rows of its stations, sessions and reservations. When the clock of the site differs from yours at that moment, the time names its zone, for example `6:15:30 AM GMT+1`. Set the **Timezone** of the site on the **Details** tab. A site without one uses the time zone of your user profile.

## Details

Edit the site's name, address, coordinates, contact information, hours of operation and **Site Type**. Hours of operation is a free-form text field displayed in the driver portal's location detail page.

**Station Display Language** sets the language of the station screens at this site. **Company default** follows the display language under Settings > Integrations & Features > Messages. A change updates the screens of the site's online stations. See [Station Message Templates](https://www.evtivity.com/docs/csms/station-message-templates).

Contact information has a **Make contact info public** toggle. When off (the default) the contact name, email, and phone are visible only to operators and never to drivers. When on, the same three fields appear on the driver portal's charger and location detail pages, and the operator name is published to OCPI roaming partners. The toggle change is captured in the site audit log so a later compliance query can find when each site started or stopped publishing contact details.

The Details tab also shows a read-only summary of the layout. Examples for a site without a saved layout:

- **Parking Lot, 2 x 10 spots, 2 transformers**
- **Office or Retail, 12 charger spots on the wall**
- **Curbside, 4 + 6 stations**
- **Depot, 6 bus bays, 3 truck lanes**
- **Custom, stations placed freely**

A Parking Lot with Lot Edge adds **stations along the lot edge**. The summary links to the **Layout** tab. When you change the site type, EVtivity arranges the stations again for the new type. You need `sites:write` to change it. Once a layout is saved, the summary reads **Open the Saved Layout**. The site type is then read-only here, with the link **Change It in the Layout Designer**. See [Change the Site Type](https://www.evtivity.com/docs/csms/site-layout-edit#change-the-site-type).

To remove an address, coordinate, or contact detail, empty the field and save. A removed contact email or phone no longer appears to drivers. Changes to the name, address, coordinates, timezone, hours, or public contact reach roaming partners right away.

**Delete** asks for confirmation. A site with stations cannot be deleted: move every station to another site first. A blocked station counts too, because it stays at its site. While the button is disabled, point at it to see the reason. A site whose payment configuration has payments cannot be deleted either.

The **AI Insights** row shows whether [automatic AI insights](https://www.evtivity.com/docs/csms/ai-insights) watch the site: **In Scope**, **Off** with the reason, or **Suppressed** with **Until** and the end date or **Until resumed**, who suppressed them and why. **Off** means the site is outside the AI insights scope, or system-initiated AI is off: the reason names which, with a link to the **AI Insights Scope** card in [Settings](https://www.evtivity.com/docs/csms/settings-ai-insights). **Suppress** shows only for a site in the scope. Users with the `sites:write` permission click **Suppress**, enter a reason and an optional end date, and confirm. While the site is suppressed:

- Every station of the site counts as suppressed, also stations added to the site later.
- The site gets no site-level insight: no site incident, site summary, or tariff anomaly.
- When you suppress, the open insights of the site and its stations are dismissed and their waiting actions expire.

When the end date passes, insights resume on their own. **Resume** brings each station back to its own state: in scope, or still suppressed when the station has its own suppression (see [Stations](https://www.evtivity.com/docs/csms/station-page#details)). An active maintenance event still suppresses the stations it covers, or every station of the site when it names no stations. The sites list filters by **AI Insights** (**All**, **In Scope**, **Suppressed**) and marks suppressed sites with the **AI Insights Suppressed** badge.

Only operators suppress or resume insights. The AI assistant cannot. The API is `POST /v1/sites/:id/ai-insights/suppress` with a `reason` and an optional `until`, `POST /v1/sites/:id/ai-insights/resume`, and `GET /v1/sites?aiInsights=in_scope` or `suppressed` to filter the list.

![Site with suppressed AI insights](https://www.evtivity.com/screenshots/csms/site-ai-insights-suppressed.png)

![Sites list filtered to suppressed AI insights](https://www.evtivity.com/screenshots/csms/sites-ai-insights-filter.png)

## Metrics

Site performance metrics including total stations, uptime percentage, utilization, total sessions, and energy delivered, plus **Total Revenue (incl. tax)**, **Revenue (excl. tax)**, **Tax Collected**, electricity cost, and **Profit** (revenue excluding tax minus electricity cost). A site whose ports have no recorded status yet shows no uptime figure. Two more figures show only when they apply: **Billed on Account** for account sessions whose fleet invoice is not paid yet, and **Uncollected** for ended sessions nobody can be billed for. Neither is part of revenue or profit. Revenue follows the [dashboard definition](https://www.evtivity.com/docs/csms/dashboard): final costs of ended sessions and reservation fees charged at the site, minus refunds. The figures cover the last 12 months. The charts below have their own dates, at most 90 days. When the site was deleted in the meantime, the tab says "Site not found".

![Site metrics tab](https://www.evtivity.com/screenshots/csms/site-metrics-tab.png)

## Sessions

Paginated list of all charging sessions across stations at this site. Filterable by station and status. The tab shows to users with `sessions:read`.

![Site sessions tab](https://www.evtivity.com/screenshots/csms/site-sessions-tab.png)

## Stations

List of all charging stations at this site with their online/offline status, station status, connector counts, and model information. Hover a status badge to see the reason a station is unavailable or faulted.

![Site stations tab](https://www.evtivity.com/screenshots/csms/site-stations-tab.png)

## Layout

See the live site in 3D and as a plan, and draw how it looks. A site without stations offers **Create Station** and **Draw Layout** here. See [Site Layout](https://www.evtivity.com/docs/csms/site-layout).

## Load Management

Configure site-level power limits for dynamic load distribution. Add transformers, panels and circuits with their ratings, and add unmanaged loads. The site limit comes from the transformers, or from the top-level panels. The system distributes available power to active sessions based on the allocation strategy (**Equal Share**, **Priority Based** or **Departure Aware**). See [Load Management](https://www.evtivity.com/docs/csms/load-management) for details.

![Site load management tab](https://www.evtivity.com/screenshots/csms/site-load-management-tab.png)

## Fleet Readiness

On a Depot, the **Fleet Readiness** tab lists the departures of the fleet vehicles from 2 hours ago to 48 hours ahead. It shows the stations their vehicles charge at, the readiness of each departure and the charging plan of the next 24 hours. It shows with the `loadManagement:read` permission. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

![Fleet Readiness tab](https://www.evtivity.com/screenshots/csms/site-fleet-readiness-tab.png)

## QR Codes

The tab has two parts. **Static** holds the QR codes you print for the stations and EVSEs of the site. **Dynamic** turns QR codes that change over time on or off, for stations with a screen. See [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes) and [Dynamic QR Codes of a Site](https://www.evtivity.com/docs/csms/site-dynamic-qr-codes).

![Site QR codes tab](https://www.evtivity.com/screenshots/csms/site-qr-codes-tab.png)

## Pricing

Assign a pricing group to the site. All stations at this site inherit the assigned pricing unless they have a station-level or driver-level pricing override. See [Pricing](https://www.evtivity.com/docs/csms/pricing) for the priority system.

![Site pricing tab](https://www.evtivity.com/screenshots/csms/site-pricing-tab.png)

## Electricity Rates

Enter what you pay for electricity at the site, so EVtivity can work out electricity cost and profit. See [Electricity Rates](https://www.evtivity.com/docs/csms/site-electricity-rates).

## Reservations

Available when reservations are enabled in settings. View and manage reservations across all stations at this site. The list shows to users with `reservations:read`. A user with `sites:write` but without `reservations:read` sees only the switch.

The **Reservations** switch at the top of the tab allows or blocks new reservations at every station of the site. Turning it off keeps existing reservations. You need `sites:write` to change it.

![Site reservations tab](https://www.evtivity.com/screenshots/csms/site-reservations-tab.png)

## AI Usage

The **AI Usage** tab holds the site's **AI Usage** card:

- **Used** and **Budget**: the site's AI tokens this month against its monthly budget, with the percentage used. When the company currency is USD, the card also shows the cost.
- **Monthly token budget**: leave it empty to use the default site budget from **Settings > AI > Usage and Limits**. 0 means no limit.

![Site AI tab](https://www.evtivity.com/screenshots/csms/site-ai-tab.png)

The tab shows to users with the `aiUsage:read` permission, and to users with access to every site, `sites:write` and `settings.ai:write`. The token figures need `aiUsage:read`. Only users with access to every site, `sites:write` and `settings.ai:write` can change the budget. For everyone else the field is read-only. Whether [automatic insights](https://www.evtivity.com/docs/csms/ai-insights) analyze the site is set in the **AI Insights Scope** card of **Settings > AI > Automatic Insights** (see [Settings](https://www.evtivity.com/docs/csms/settings-ai-insights)). Users without access to every site see **Only users with access to every site can change this.** See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage#site-budget).

## AI Insights

The **AI Insights** tab lists every [automatic insight](https://www.evtivity.com/docs/csms/ai-insights-list#ai-insights-tab) of the site, newest first, with its status: site incidents, site summaries, and the insights about its stations, sessions, and reservations. Click a row to open the insight. The tab shows to users with the `aiInsights:read` permission while AI Insights are on. The light bulb button above the assistant button opens this tab.

## Free Vend

Toggle free vend mode to allow charging without driver identification or payment. When enabled:

- The authorize handler accepts any token immediately, skipping validation.
- Sessions skip driver resolution and payment processing.
- OCPP configuration templates are auto-created and pushed to online stations to enable plug-and-charge behavior.

Stations that support OCPP 2.1 receive `AuthCtrlr.Enabled=false` and `TxCtrlr.TxStartPoint=EVConnected`. OCPP 1.6 stations receive best-effort configuration keys. You can edit the generated config templates to add vendor-specific keys.

Below the switch, the tab shows what the online stations answered to the last change: how many took the setting, and which refused it. Turning free vend off pushes authorization back to the online stations. The **Authorization Restore Templates** card links the templates, which hold the values the stations reported when free vend was turned on. See [Free Vend](https://www.evtivity.com/docs/csms/free-vend).

Turning free vend on or off asks for confirmation first.

![Site free vend tab](https://www.evtivity.com/screenshots/csms/site-free-vend-tab.png)

## Autocharge

The **Autocharge** tab turns Autocharge on or off for this site's stations. **Use Company Setting** follows **Settings** > **Integrations & Features** > **Autocharge**; **On** and **Off** override it for this site. You need `sites:write`. See [Autocharge](https://www.evtivity.com/docs/csms/autocharge).

![Site Autocharge tab](https://www.evtivity.com/screenshots/csms/site-autocharge-tab.png)

## Data Plan

The **Data Plan** tab sets the data plan of the site's stations: **Not Set**, **Wi-Fi or Wired** or **Cellular**. A station uses, in this order, a plan set on the station, **Cellular** when a SIM attachment is confirmed on it, the site's plan, and **Wi-Fi or Wired**. So the site's plan reaches the stations that have neither their own plan nor a confirmed SIM.

Choose a plan and click **Save**. The confirmation names how many stations change plan. Online stations get the new plan's settings at once, offline stations at their next boot. The change is recorded in the site's **History**. You need `sites:write`, and a user with access to some sites changes only those sites. See [Cellular Stations](https://www.evtivity.com/docs/configuration/cellular-setup#pick-the-cellular-plan) and [Data Usage Defaults](https://www.evtivity.com/docs/configuration/data-usage-defaults).

![Site Data Plan tab](https://www.evtivity.com/screenshots/csms/site-data-plan-tab.png)

## Carbon Region

The **Carbon Region** tab assigns the grid region (EPA eGRID subregion or Ember country-level) used for CO₂ tracking on completed sessions. Regions are grouped by country, and the selected region shows its carbon intensity. **No carbon region assigned** leaves new sessions at the site without a CO₂ value, also when you select a region later. You need `sites:write`. See [Reports](https://www.evtivity.com/docs/csms/reports).

![Site Carbon Region tab](https://www.evtivity.com/screenshots/csms/site-carbon-region-tab.png)

## Maintenance

Schedule maintenance windows for the site. During an active window, affected stations are set Inoperative via OCPP, station displays show a maintenance message, overlapping reservations are cancelled, and in-progress sessions can be gracefully stopped. See [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) for details.

The tab shows to users with `maintenance:read`. Creating, editing and cancelling events needs `maintenance:write`.

![Site maintenance tab](https://www.evtivity.com/screenshots/csms/site-maintenance.png)

## History

Per-site audit trail. Every operator-initiated change to the site is recorded with the actor, the before/after state, and a timestamp.

The tab shows to users with `audit:read`.

![Site history tab](https://www.evtivity.com/screenshots/csms/site-history-tab.png)
