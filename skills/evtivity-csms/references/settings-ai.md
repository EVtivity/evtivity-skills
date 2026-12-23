Generated from https://www.evtivity.com/docs/csms/settings-ai. Do not edit.

# AI Settings

Choose the AI providers and set up the assistant, support, automatic insights, MCP, budgets and alerts.

**Permission:** `settings.ai:read` / `settings.ai:write`

Changing an AI setting needs `settings.ai:write`, `settings.system:write` and access to every site. Without them the fields are read-only and **Save** is hidden. The API refuses a change of any AI setting without `settings.ai:write` (`403 INSUFFICIENT_PERMISSIONS`). It never returns a stored provider API key. Only users with `settings.ai:read` see whether one is stored.

Configures the [AI assistant](https://www.evtivity.com/docs/csms/ai-assistant), the support case AI draft, driver support, [automatic insights](https://www.evtivity.com/docs/csms/ai-insights), [background AI workers](https://www.evtivity.com/docs/csms/ai-workers), and the [MCP server](https://www.evtivity.com/docs/integrations/mcp-server). The tab has seven tabs, one per function, in this order: **Providers and Keys**, **Assistant**, **Support Drafts**, **Driver Support**, **Automatic Insights**, **MCP**, and **Usage and Limits**.

Each tab has its own link: `/settings?tab=ai&sub=<id>`, where `<id>` is `providers`, `assistant`, `support`, `driver`, `insights`, `mcp`, or `usage`. An unknown id opens **Providers and Keys**. Each tab starts with a short description of what it does. Each card has its own **Save** button. Rarely used options, such as base URLs, system prompts, and MCP origins, sit under **Advanced Options**. Unsaved changes stay when you switch to another tab.

**Providers and Keys** and every feature tab, from **Assistant** to **MCP**, show this note:

> **Note:**
>
> **What the AI Provider Receives**
>
> The AI provider never receives stored credentials, such as passwords, API keys, secrets and station passwords. Card numbers and IBANs are cut to their last 4 characters. Support drafts, automatic insights, background workers and driver support also mask email addresses and phone numbers, and hash or shorten driver token ids. The assistant sends driver contact details as stored, only to users allowed to read them. Text you type and text files you attach are checked for keys and card numbers. Images and PDFs you attach are sent as they are.

## Providers and Keys

One API key per provider. Every AI feature uses these keys: each feature tab picks one of these providers.

| Provider | Default model |
|----------|---------------|
| Anthropic | claude-sonnet-5-5 |
| OpenAI | gpt-6.1-sol |
| Google Gemini | gemini-3.8-flash |
| DeepSeek | deepseek-flash |

For each provider:

- **API key** - the provider API key, stored encrypted (`ai.<provider>.apiKeyEnc`, for example `ai.anthropic.apiKeyEnc`). A stored key shows **Configured**, with **Remove stored value**. The API returns `ai.<provider>.apiKeyConfigured` instead of the key.
- **Base URL (optional)** - under **Advanced Options**. Leave it blank for the official endpoint (**Default endpoint**). A custom URL must use https and point to a public host (`ai.<provider>.baseUrl`). The base URL decides where the API key goes, so changing it asks you to confirm with a code of your current second factor or a passkey, else your current password. The change removes the stored company key of that provider and every personal key users saved for it. Enter the key again in the same form: a key you type is saved after the new base URL. An API key cannot change a base URL (`403 SESSION_REQUIRED`).

![Providers and keys tab](https://www.evtivity.com/screenshots/csms/settings-ai-providers.png)

## Assistant

The **AI Assistant** card configures the chat panel operators open with the AI button or Ctrl+K.

- **Enable the AI assistant** - off by default (`chatbotAi.enabled`). Turns the assistant on or off for everyone. When off, the AI button is hidden and every assistant request is refused, including requests that use a personal configuration.
- **Provider** - one of the providers above (`chatbotAi.provider`, default Anthropic). A provider without an API key cannot answer, and the field shows **This provider has no API key yet.**
- **Model (optional)** - pick one of the known models of the selected provider. The provider's default model is marked **(default)** and is used when the field is blank (`chatbotAi.model`). Choose **Custom model id** to enter a model the list does not have yet. **Where to find model ids** opens the provider's models page. Switching the provider resets a listed model to the new provider's default and keeps a custom id.
- **Effort** - Low, Medium (default), or High (`chatbotAi.effort`). Higher effort gives more thorough answers and uses more tokens.
- **System prompt (optional)** - under **Advanced Options** (`chatbotAi.systemPrompt`). Without a custom prompt, the field shows the built-in prompt for your language, marked **Default** and read-only. Click **Edit** to start a custom prompt from it, and **Reset to default** to go back to the built-in prompt. Saving the built-in prompt unchanged stores no copy, so later improvements to the default still apply. Security rules are always added to the prompt and cannot be changed or removed. Open **Show the rules that are always added** to read them.

![Assistant tab](https://www.evtivity.com/screenshots/csms/settings-ai-assistant.png)

## Support Drafts

The **Support AI** card configures the drafts of replies to support cases, which an operator reviews before sending.

- **Enable support AI** - turns the **AI Draft** button on or off (`supportAi.enabled`, on by default).
- **Provider** - no provider is selected by default (`supportAi.provider`). Select one with an API key before the first draft.
- **Model (optional)**, **Effort**, and **System prompt (optional)** - as on the **Assistant** tab (`supportAi.model`, `supportAi.effort` default Medium, `supportAi.systemPrompt`).
- **Reply tone** - Professional (default), Friendly, or Formal (`supportAi.tone`).

Users can override the provider, key, model, effort, and system prompt of the assistant and of support AI for themselves on the **Chatbot AI** and **Support AI** tabs of their **Profile**. The switches on these tabs still apply to them.

![Support drafts tab](https://www.evtivity.com/screenshots/csms/settings-ai-support.png)

## Driver Support

The **Driver Support** card configures the automatic first answer to a driver support request. The model answers only when the driver allows it, uses the company provider key, and has no tools. The portal and the mobile app offer the AI analysis only while the switch is on and the selected provider has an API key. See [Support Cases](https://www.evtivity.com/docs/csms/support-cases) for the operator view and [Support Cases](https://www.evtivity.com/docs/portal/support-cases) in the portal for the driver flow.

The card warns: "When this is on and a driver allows it, the request text and the driver's own sessions, payments, reservations, used stations and tokens (last 4 characters) are sent to the configured provider."

| Field | Setting key | Default |
|-------|-------------|---------|
| **Offer AI analysis to drivers** | `driverAi.enabled` | Off |
| **Provider** | `driverAi.provider` | Anthropic |
| **Model (optional)** | `driverAi.model` | Blank: the provider's lowest-cost model |
| **Effort** | `driverAi.effort` | Low |
| **System prompt (optional)**, under **Advanced Options** | `driverAi.systemPrompt` | Blank: the built-in prompt |

The **Driver Support Limits** card holds the limits per driver. Requests over a limit go straight to the support team.

| Field | Setting key | Default | Range |
|-------|-------------|---------|-------|
| **AI-analyzed requests per driver per day** | `driverAi.maxCasesPerDriverPerDay` | 3 | 1 to 100 |
| **Wait for the driver's feedback (hours)** | `driverAi.feedbackTimeoutHours` | 24 | 1 to 168 |
| **Tokens per driver per day** | `ai.budget.driverDailyTokens` | 40,000 | 0 to 10,000,000,000 (0 means no limit) |
| **AI requests per driver per minute** | `ai.rateLimit.driverPerMinute` | 2 | 1 to 1,000 |

A request without feedback after the wait time goes to the support team.

The consent notice drivers see before they choose is built in and cannot be edited. Have it reviewed against your privacy obligations before you turn driver support on.

![Driver support tab](https://www.evtivity.com/screenshots/csms/settings-ai-driver.png)

## Automatic Insights

This tab holds five cards. The **Automatic Insights and Workers** card sets the model for automatic insights and background workers. They run without a user and use the company provider key, never a personal configuration.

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

Click **Save** to apply the changes. Sites and stations you take out of the scope get no new insights or suggested actions, their open insights are dismissed, and their waiting actions expire. The detail page of each [station](https://www.evtivity.com/docs/csms/stations#details) and [site](https://www.evtivity.com/docs/csms/sites#details) shows whether insights run there and why. **Suppress** is offered only for sites and stations in the scope. Changing the scope needs access to every site and the `settings.system:write` and `settings.ai:write` permissions. The API is `GET` and `PUT /v1/settings/ai/insights-scope`.

![AI Insights Scope card](https://www.evtivity.com/screenshots/csms/settings-ai-insights-scope.png)

While **Turn on system-initiated AI** is off, the insight, scope and background worker settings are disabled, except **Close one-off insights after (days)**, and the tab says so. Turn it on first to change them.

The **Insight Quality** card shows how users rated insights in your sites over the last 30 days. It lists each insight type that has a vote, with the **Helpful** and **Wrong** vote counts and the **Helpful Rate**. With no votes, it shows "No votes in the last 30 days." Each insight type with a **Wrong** vote links to its insights marked wrong, and the **View Insights Marked Wrong** link opens all of them. The notes show in **Marked Wrong** on each insight page. The card needs the `aiInsights:read` permission. See [Feedback](https://www.evtivity.com/docs/csms/ai-insight-actions#feedback).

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

## MCP

The **MCP Server** card configures the server that lets external AI agents use EVtivity with an API key. See [MCP Server](https://www.evtivity.com/docs/integrations/mcp-server). The card also shows the **Endpoint** URL and the default tool categories. With **Allow Writes** off, MCP clients only read. With it on, write tools (station commands) run at once, with the permissions and sites of the API key, and no confirmation.

| Field | Setting key | Default | Range |
|-------|-------------|---------|-------|
| **Turn on the MCP server** | `ai.mcp.enabled` | Off | |
| **Allow Writes** | `ai.mcp.allowWrites` | Off | |
| **Calls per API key per minute** | `ai.mcp.rateLimitPerMinute` | 60 | 1 to 10,000 |
| **Calls per API key per day** | `ai.mcp.dailyCallsPerKey` | 5,000 | 1 to 10,000,000 |
| **Allowed origins**, under **Advanced Options** | `ai.mcp.allowedOrigins` | Empty | Up to 50 http or https origins without a path, one per line |

![MCP tab](https://www.evtivity.com/screenshots/csms/settings-ai-mcp.png)

## Usage and Limits

The **AI Limits** card holds the rate limits and token budgets of the assistant, support drafts, automatic insights, and background workers, for every provider. The driver limits are on the [Driver support](#driver-support) tab.

| Field | Setting key | Default | Range |
|-------|-------------|---------|-------|
| **Requests per user per minute** | `ai.rateLimit.userPerMinute` | 10 | 1 to 1,000 |
| **Support AI requests per site per minute** | `ai.rateLimit.sitePerMinute` | 60 | 1 to 100,000 |
| **Tokens per user per day** | `ai.budget.userDailyTokens` | 2,000,000 | 0 to 10,000,000,000 (0 means no daily limit) |
| **Tool calls per answer** | `ai.maxToolCallsPerTurn` | 20 | 1 to 100 |
| **Maximum attachment size (bytes)** | `ai.attachments.maxBytes` | 10,485,760 (10 MB) | 1 to 33,554,432 (32 MB) |
| **Attachments per message** | `ai.attachments.maxPerMessage` | 5 | 1 to 20 |
| **Company tokens per month** | `ai.budget.companyMonthlyTokens` | 0 | 0 to 1,000,000,000,000 (0 means no limit) |
| **Tokens per site per month** | `ai.budget.siteMonthlyTokens` | 0 | 0 to 1,000,000,000,000 (0 means no limit) |
| **Tokens per site per day (insights and workers)** | `ai.budget.siteDailyTokens` | 300,000 | 0 to 10,000,000,000 (0 means no limit) |
| **Warn at (% of a budget)** | `ai.budget.warnPercent` | 80 | 1 to 100 |

The maximum attachment size also applies to [support case](https://www.evtivity.com/docs/csms/support-cases) attachments. How long conversations are kept is set in [Data Retention](https://www.evtivity.com/docs/csms/settings-system#data-retention).

Token budgets count input plus output tokens. Daily budgets run on UTC days, monthly budgets on calendar months in the system timezone.

Below the limits, the tab shows the AI tokens of the company, each site, each surface, and the top users for the month you pick in **Month**. The **Sites** list pages at the [list page size](https://www.evtivity.com/docs/csms/settings-system#list-page-size). This part needs the `aiUsage:read` permission and access to every site. See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage#usage-and-limits-tab).

![Usage and limits tab](https://www.evtivity.com/screenshots/csms/settings-ai-usage.png)

## AI Alerts

The CSMS shows a banner at the top of every page to users with the `settings.ai:write` permission and access to every site. **Settings > AI** shows the same alerts at its top to everyone who can open it.

- **Out of credit or quota** (red), titled with the provider name, for example **DeepSeek Is Out of Credit or Quota**: the provider refused a request made with the company key because the account is out of credit, over a spend limit, or over its daily quota. The banner says since when. The AI features that use this provider are paused: automatic insights and their translations, background workers, driver support, and support drafts. The assistant keeps trying and shows the `AI_PROVIDER_QUOTA_EXCEEDED` error. Add credit or raise the quota at the provider. While the alert lasts, EVtivity tries one background request every 15 minutes, and the alert clears with the next successful request, so the features resume on their own. **Open AI Settings** opens **Providers and Keys**.
- **AI Budget Warning** (yellow) or **AI Budget Used Up** (red): the company monthly token budget is at or past **Warn at (% of a budget)**, or used up. **View AI Usage** opens **Usage and Limits**.

A rate limit does not raise an alert: it ends by waiting. A personal key from a user's profile belongs to another provider account and never raises it.

The same users also get these alerts as system notifications by email and SMS: **AI Provider Out of Credit or Quota**, **AI Budget Warning**, and **AI Budget Used Up**. See [Notifications](https://www.evtivity.com/docs/csms/notifications). The API returns the active alerts at `GET /v1/ai/alerts`.
