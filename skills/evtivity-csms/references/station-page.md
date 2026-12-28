Generated from https://www.evtivity.com/docs/csms/station-page. Do not edit.

# Station Page

Every tab of the station page, what it shows and which permission it needs.

Click any station in the list to open the detail page. The tabs are in one row that scrolls sideways, with tabs on one subject side by side. A tab shows only when the station and your permissions allow it. The detail page has the following tabs.

![Station page with the tabs, the online badge, the status badge and the Details card](https://www.evtivity.com/screenshots/csms/station-detail.png)

The header shows the online badge, the station status badge, and the **Enable Station** or **Disable Station** action. See [Enable and disable a station](https://www.evtivity.com/docs/csms/station-disable#enable-and-disable-a-station).

**Prev** and **Next** in the header open the previous or next station of the list and keep the tab you have open. When that station does not have the tab, its first tab opens.

## Details

Edit station metadata: model, serial number, site, location, and SIM details. Change the security profile and the password on the **Security** tab. The station's OCPP connection URL is displayed for configuration reference.

**Last Fault** shows the newest fault of the station and of each EVSE in the last 30 days. It names the time and the cause the station gave, such as **Ground Fault** or **High Temperature**. **Block Station** shows on this tab, and **Delete** for a station that never connected. See [Disable, Block or Delete a Station](https://www.evtivity.com/docs/csms/station-disable).

After the station first boots, its model is the one it reports and cannot be edited here, and so is its serial number when the station reports one. A station that boots without a serial number keeps the field editable, so you can type it from the label. Before the first boot both are editable. The edit form says when the station reports these values. The API answers a change with 409 `STATION_REPORTED_FIELD_LOCKED`.

When you move a station to another site, an active maintenance window at the old site releases it. The station is told it is Operative again unless you disabled it, and the maintenance message is cleared from its screen. An active window at the new site applies to it at once. Sessions keep the site where they happened, so the revenue, metrics and reports of each site keep their history.

The **AI Insights** row shows whether automatic AI insights watch the station: **In Scope**, **Off** with the reason, or **Suppressed** with the end date, who suppressed them and why. **Off** means that system-initiated AI is off, or that the station is outside the AI insights scope. It is outside the scope when its site is not selected or the station is turned off in the scope. It is also outside when it has no site while only selected sites are analyzed. The reason links to the **AI Insights Scope** card in [Settings](https://www.evtivity.com/docs/csms/settings-ai-insights). **Suppress** shows only for a station in the scope. Users with the `stations:write` permission click **Suppress**, enter a reason and an optional end date, and confirm. Until the end date, or until **Resume**, no new insight or suggested action is created for the station, its open insights are dismissed, and its waiting actions expire. An active maintenance event that covers the station suppresses them too. The stations list filters by **AI Insights** and marks suppressed stations with a badge.

![Suppress AI insights dialog](https://www.evtivity.com/screenshots/csms/station-ai-insights-suppress.png)

While the station is suppressed, the row shows the end date, the person and the reason:

![Station with suppressed AI insights](https://www.evtivity.com/screenshots/csms/station-ai-insights-suppressed.png)

A station also counts as suppressed while its site is suppressed (see [Sites](https://www.evtivity.com/docs/csms/site-page#details)). The row then shows **Suppressed with its site** with a link to the site, and **Resume** is hidden until the site resumes. **Suppress** on the station still works: the station's own suppression stays in effect after the site resumes. Resuming a station while its site is suppressed is refused (`STATION_SITE_SUPPRESSED`).

![Station suppressed with its site](https://www.evtivity.com/screenshots/csms/station-ai-insights-site-suppressed.png)

The stations list filtered by **AI Insights** shows every suppressed station:

![Stations list filtered to suppressed AI insights](https://www.evtivity.com/screenshots/csms/stations-ai-insights-filter.png)

## Images

Upload and manage station photos. Set a main image that shows on the station's **Details** tab. Tag images and mark them as driver-visible for display in the driver portal. Images are stored in S3 with presigned URLs for upload and download.

![Station images tab](https://www.evtivity.com/screenshots/csms/station-images-tab.png)

## Metrics

Station performance metrics including uptime percentage, utilization, total sessions, session success rate, energy delivered, average session duration, disconnect count, and average downtime, plus **Total Revenue (incl. tax)**, **Revenue (excl. tax)**, **Tax Collected**, electricity cost, and **Profit**. Revenue follows the [dashboard definition](https://www.evtivity.com/docs/csms/dashboard). When the station was deleted in the meantime, the tab says "Station not found".

Uptime counts only the time the CSMS knows: from the day an EVSE had its first status or session, at most 13 months back. A station without such time shows `-`. An EVSE is down while at least one of its connectors is faulted or unavailable and none of its connectors works.

![Station metrics tab](https://www.evtivity.com/screenshots/csms/station-metrics-tab.png)

## Sessions

Paginated list of all charging sessions for this station. Filterable by status. The tab shows to users with `sessions:read`.

![Station sessions tab](https://www.evtivity.com/screenshots/csms/station-sessions-tab.png)

## EVSE & Connectors

Add, edit, retire and delete the EVSEs and connectors, and group them into units. See [EVSEs and Connectors](https://www.evtivity.com/docs/csms/station-evses) and [Station Units](https://www.evtivity.com/docs/csms/station-units).

## Payment Terminals

Lists the payment terminals paired to the station. **Pair** pairs an active unpaired terminal to one connector or to the whole station, and **New Payment Terminal** adds a terminal for the station. The tab shows with `paymentTerminals:read` while payment terminals are available, and pairing also needs `paymentTerminals:write` and `stations:write`. See [Payment Terminals](https://www.evtivity.com/docs/integrations/payment-terminals#add-and-pair-a-terminal).

## OCPP Commands

Send OCPP commands to the station and read the **OCPP Message Log**. See [OCPP Commands](https://www.evtivity.com/docs/csms/ocpp-commands).

## Simulate

Available for simulator stations only. You need `stations:write`. Trigger physical actions on the simulated station: plug in, authorize, start charging, stop charging, unplug, inject fault (an internal error or a high temperature), send a security event, and power cycle. See [Simulator Actions](https://www.evtivity.com/docs/simulator/actions) for details.

![Station simulate tab](https://www.evtivity.com/screenshots/csms/station-simulate-tab.png)

## Security

Manage the station's authentication credentials. Change the security profile, set or rotate the Basic Auth password (Basic Auth and TLS + Basic Auth), and cancel a pending profile upgrade. View the security event log: connection attempts, password changes, profile changes and the security events the station reports. Filter it by source, event, severity and date range, and click a row to see its details as formatted JSON. The security events the station reports need the `securityEvents:read` permission, which operators have by default and viewers do not; without it the log shows the connection events only. For Mutual TLS stations, the password section is hidden and a note directs to the Certificates tab. See [Security Profiles](https://www.evtivity.com/docs/csms/station-passwords) for how changes reach the station.

![Station security tab](https://www.evtivity.com/screenshots/csms/station-security-tab.png)

An expanded row of the security event log:

![Security event log with an expanded row](https://www.evtivity.com/screenshots/csms/station-security-log.png)

## Connectivity

The SIM status, cellular data sessions, SIM alerts and modem signal of a cellular station, and **Reset Network**. A timeline shows its connects and disconnects with the likely cause of each disconnect. The tab, and the ICCID and IMSI field on the **Details** tab, show only while a SIM provider or station signal reads are on (off by default). The tab shows the SIM attached to the station, with **View SIM** and **Detach SIM**. See [Station Connectivity](https://www.evtivity.com/docs/csms/station-connectivity) and [SIMs](https://www.evtivity.com/docs/csms/sims).

## Certificates

Available for OCPP 2.0.1 and 2.1 stations. View installed certificates, install new CA certificates, query the station for its certificate inventory, and delete certificates. The result of each command shows on the tab. See [Certificates](https://www.evtivity.com/docs/csms/certificates) for details.

![Station certificates tab](https://www.evtivity.com/screenshots/csms/station-certificates-tab.png)

## Messages

Available for OCPP 2.0.1 and 2.1 stations. Send display messages to the station screen via OCPP SetDisplayMessage. View active messages, clear them, and refresh the list from the station via GetDisplayMessages.

![Station display messages tab](https://www.evtivity.com/screenshots/csms/station-messages-tab.png)

## Meter Values

View standalone meter value readings from the station outside of transaction context.

![Station meter values tab](https://www.evtivity.com/screenshots/csms/station-meter-values.png)

## Events

Available for OCPP 2.0.1 and 2.1 stations. View the monitoring events the station reports through `NotifyEvent`, such as threshold breaches, periodic readings and component status changes. Click a row to see its event data as formatted JSON. Security events are in the security event log on the **Security** tab.

![Station events tab](https://www.evtivity.com/screenshots/csms/station-events-tab.png)

An expanded row:

![Event row expanded to its JSON](https://www.evtivity.com/screenshots/csms/station-events-expanded.png)

## Configurations

View the station's current OCPP configuration as a read-only table. Click **Refresh from Station** to pull the latest configuration from the station via GetConfiguration (1.6) or GetBaseReport (2.0.1 and 2.1). Push a configuration template to update station settings. **Template Differences** lists the settings that differ from the templates of the station. See [Drift Detection](https://www.evtivity.com/docs/csms/station-configuration-templates#drift-detection).

![Station configurations tab](https://www.evtivity.com/screenshots/csms/station-configurations-tab.png)

## Data Plan

Set the data plan of the station, **Wi-Fi or Wired** or **Cellular**, or choose **Use the Site's Plan** (`stations:write`). The tab shows the plan the station uses and whether the station gets the AC or the DC values. It also shows where the plan came from: set on the station, a confirmed SIM, the site, or the default. See [Pick the Cellular plan](https://www.evtivity.com/docs/configuration/cellular-setup#pick-the-cellular-plan).

## Firmware Updates

View the firmware update operations for this station, including status (such as **Downloading**, **Installing**, **Installed** or **Installation Failed**) and timestamps. A station that is installing firmware is unavailable. A failed install marks the station faulted until the next install or until an operator enables the station.

![Station Firmware Updates tab](https://www.evtivity.com/screenshots/csms/station-firmware-history-tab.png)

## Smart Charging

View and manage OCPP charging profiles on the station. Refresh profiles from the station, push new profiles from templates, clear existing ones, and view the composite schedule. See [Smart Charging](https://www.evtivity.com/docs/csms/smart-charging) for template management.

![Station charging profiles tab](https://www.evtivity.com/screenshots/csms/station-charging-profiles.png)

## Charging Needs and Monitors

Shows what EVs ask for over ISO 15118, the charging schedules they answer with, and the variable monitors set on the station. The tab does not show for OCPP 1.6 stations. See [EV Charging Needs and Variable Monitors](https://www.evtivity.com/docs/csms/smart-charging-needs).

## Pricing

View the active tariff resolved for this station, the pricing formula breakdown, and the full schedule of tariffs that apply at different times. Assign or remove a pricing group.

![Station pricing tab](https://www.evtivity.com/screenshots/csms/station-pricing.png)

## QR Codes

Print the QR code of each EVSE and turn on dynamic QR codes. See [Station QR Codes](https://www.evtivity.com/docs/csms/station-qr-codes).

## Local Auth List

Manage the station's local authorization list. Add driver tokens, remove entries, and push the curated list to the station via OCPP SendLocalList. Changes are database-only until you explicitly push. The tab shows to users with `stations:read` and `tokens:read`. See [Tokens](https://www.evtivity.com/docs/csms/tokens) for token management.

![Station local auth list tab](https://www.evtivity.com/screenshots/csms/station-local-auth-tab.png)

## Authorize Log

Visible to operators with the `tokens:read` permission. It lists every Authorize attempt of this station, for all tokens, and every OCPP 1.6 StartTransaction without a prior Authorize. Each row shows the matched token, the matched driver, the outcome (accepted / blocked / expired / concurrent_tx / no_credit / invalid / unknown / not_at_this_location / not_at_this_time / db_error), the OCPP version, and a reason tag. Use it to find out why the station rejected an RFID card.

![Station authorize log tab](https://www.evtivity.com/screenshots/csms/station-authorize-log-tab.png)

## Reservations

Available when reservations are enabled in settings. View reservations for this station, create new ones, and cancel existing reservations.

![Station reservations tab](https://www.evtivity.com/screenshots/csms/station-reservations-tab.png)

## AI Insights

Lists the [automatic insights](https://www.evtivity.com/docs/csms/ai-insights-list#ai-insights-tab) about the station and its sessions, newest first, with their status. Click a row to open the insight. The tab shows to users with the `aiInsights:read` permission while AI Insights are on. The light bulb button above the assistant button opens this tab and pulses while an insight is open or its action waits for a decision.

## History

Per-station audit trail. Every operator-initiated change to the station (edits, command dispatches, approval changes) is recorded with the actor, the before/after state, and a timestamp.

![Station history tab](https://www.evtivity.com/screenshots/csms/station-history-tab.png)
