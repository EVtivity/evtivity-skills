Generated from https://www.evtivity.com/docs/csms/settings-ai-insights. Do not edit.

# Automatic Insight Settings

Set the model, the limits and the scope of automatic insights, and the background AI workers.

The cards of this tab set up the AI that runs on its own. The **Automatic Insights and Workers** card sets the model for automatic insights and background workers. They run without a user and use the company provider key, never a personal configuration.

- **Turn on system-initiated AI** - off by default (`opsAi.enabled`). Automatic insights and background workers run only while it is on.
- **Provider** (`opsAi.provider`, default Anthropic), **Model (optional)** (`opsAi.model`; blank uses the provider's lowest-cost model), **Effort** (`opsAi.effort`, default Low), and **System prompt (optional)** under **Advanced Options** (`opsAi.systemPrompt`; blank uses the built-in prompt).

The **Automatic Insights** card holds the insight settings. See [Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights).

| Field | Setting key | Default | Range |
|-------|-------------|---------|-------|
| **Station insights** | `aiInsights.station.enabled` | On | |
| **Session insights** | `aiInsights.session.enabled` | On | |
| **Authorization insights** | `aiInsights.authorization.enabled` | On | |
| **Reservation insights** | `aiInsights.reservation.enabled` | On | |
| **Summary language** | `aiInsights.primaryLanguage` | English | en, de, es, zh, zh-TW |
| **Wait before analyzing (seconds)** | `aiInsights.debounceSeconds` | 120 | 0 to 3,600 |
| **Cooldown per station, session or token (minutes)** | `aiInsights.cooldownMinutes` | 60 | 1 to 10,080 |
| **Stations down at one site that make one site incident** | `aiInsights.siteIncidentThreshold` | 3 | 2 to 1,000 |
| **Insights per site per day** | `aiInsights.maxPerSitePerDay` | 50 | 1 to 10,000 |
| **Close one-off insights after (days)** | `aiInsights.expireAfterDays` | 7 | 1 to 365 |

How long insights are kept is set in [Data Retention](https://www.evtivity.com/docs/csms/settings-system#data-retention).

![Automatic Insights card](https://www.evtivity.com/screenshots/csms/settings-ai-insights-card.png)

**Reservation insights** shows only while reservations are on. While they are off, the card shows **Reservation insights are off while reservations are turned off.** with a **Turn on reservations** link to [Reservation](https://www.evtivity.com/docs/csms/settings-integrations#reservation).

The **AI Insights Scope** card chooses which sites and stations automatic insights and background workers analyze:

- **All Sites** (default) - every site and station, including ones added later.
- **Selected Sites** - only the sites you turn on in the site list. The list is searchable and scrolls inside the card. Expand a site to see its stations, and turn off single stations of a selected site. A station switch is disabled while its site is not selected. New sites start unselected, and new stations follow their site. Stations without a site are not analyzed in this mode.

Click **Save** to apply the changes. Sites and stations you take out of the scope get no new insights or suggested actions, their open insights are dismissed, and their waiting actions expire. The detail page of each [station](https://www.evtivity.com/docs/csms/station-page#details) and [site](https://www.evtivity.com/docs/csms/site-page#details) shows whether insights run there and why. **Suppress** is offered only for sites and stations in the scope. Changing the scope needs access to every site and the `settings.system:write` and `settings.ai:write` permissions. The API is `GET` and `PUT /v1/settings/ai/insights-scope`.

![AI Insights Scope card](https://www.evtivity.com/screenshots/csms/settings-ai-insights-scope.png)

While **Turn on system-initiated AI** is off, the insight, scope and background worker settings are disabled, except **Close one-off insights after (days)**, and the tab says so. Turn it on first to change them.

The **Insight Quality** card shows how users rated insights in your sites over the last 30 days. It lists each insight type that has a vote, with the **Helpful** and **Wrong** vote counts and the **Helpful Rate**. With no votes, it shows "No votes in the last 30 days". Each insight type with a **Wrong** vote links to its insights marked wrong, and the **View Insights Marked Wrong** link opens all of them. The notes show in **Marked Wrong** on each insight page. The card needs the `aiInsights:read` permission. See [Feedback](https://www.evtivity.com/docs/csms/ai-insight-actions#feedback).

![Automatic insights tab](https://www.evtivity.com/screenshots/csms/settings-ai-insights.png)

The **Background AI Workers** card holds the scheduled jobs. Their suggestions appear as insights with an action, and nothing runs until an operator confirms it. Workers use the model of the **Automatic Insights and Workers** card. Every job is off by default. See [Background AI Workers](https://www.evtivity.com/docs/csms/ai-workers).

| Field | Setting key | Default | Range |
|-------|-------------|---------|-------|
| **Nightly Network Summary** | `aiWorkers.networkSummary.enabled` | Off | |
| **Stuck Sessions** | `aiWorkers.stuckSessions.enabled` | Off | |
| **Write the rationale with AI** | `aiWorkers.stuckSessions.useModel` | Off | |
| **Tariff Anomalies** | `aiWorkers.tariffAnomalies.enabled` | Off | |
| **Idle time before a session counts as stuck (minutes)** | `aiWorkers.stuckSessions.idleMinutes` | 90 | 15 to 1,440 |
| **Offline time before the AI suggests ending a stuck session in the CSMS (hours)** | `aiWorkers.stuckSessions.offlineEndAfterHours` | 24 | 1 to 720 |
| **Action lifetime (hours)** | `aiWorkers.proposalTtlHours` | 24 | 1 to 168 |

![Background AI workers card](https://www.evtivity.com/screenshots/csms/settings-ai-insights-workers.png)
