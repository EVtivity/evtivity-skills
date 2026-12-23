Generated from https://www.evtivity.com/docs/csms/ai-insights. Do not edit.

# Automatic Insights

Short root-cause notes with suggested fixes for offline or faulted stations, failed sessions, refused authorizations, and reservation problems, and background worker suggestions with an action you confirm.

## Overview

An automatic insight is a short note about a problem on your network: what probably caused it, how sure the analysis is, how far it reaches, and what to do next. EVtivity creates insights on its own when a station goes offline or reports a fault, when a session fails, when a station refuses a token, or when a reservation fails. You do not have to ask.

Some insights also carry an action that a [background AI worker](https://www.evtivity.com/docs/csms/ai-workers) suggests, such as stopping a stuck session. The action runs only when you confirm it (see [Insight Actions](https://www.evtivity.com/docs/csms/ai-insight-actions#insight-actions)).

Automatic insights are off by default. An administrator turns them on in **Settings > AI > Automatic Insights** (see [Turn On Automatic Insights](#turn-on-automatic-insights)).

> **Note:**
>
> **What the AI Provider Receives**
>
> The AI provider never receives stored credentials, such as passwords, API keys, secrets and station passwords. Card numbers and IBANs are cut to their last 4 characters. Support drafts, automatic insights, background workers and driver support also mask email addresses and phone numbers, and hash or shorten driver token ids. The assistant sends driver contact details as stored, only to users allowed to read them. Text you type and text files you attach are checked for keys and card numbers. Images and PDFs you attach are sent as they are.

![Automatic insight on a station](https://www.evtivity.com/screenshots/csms/ai-insight-station.png)

## In This Section

- [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions): Resolve or dismiss an insight, give feedback, and confirm or reject its actions.

## What Starts an Insight

EVtivity checks for new events once a minute. These events start an insight:

| Event | Insight |
|-------|---------|
| A station disconnects | Station offline |
| A station or one of its connectors reports Faulted | Station faulted |
| A station reports a critical event (an event alert) | Station alert |
| A session ends as failed or faulted | Session failed |
| A station refuses a token | Authorization refused (one per token, station, and hour) |
| A station rejects or does not answer a reservation, or cannot take it at activation | Reservation rejected |
| A reservation expires unused although the station accepted it for a driver | Reservation no-show |
| A station does not cancel a reservation | Reservation cancel failed |
| A reservation fee cannot be charged | Reservation fee failed |
| A reserved station reports a fault during the reservation | Station faulted while reserved |

Reservation events start an insight only while reservations are on (see [Reservation Insights](#reservation-insights)). A station that disconnects because the CSMS itself is restarting does not start an insight. Events from before automatic insights were turned on are never analyzed.

Background workers add insights of their own: **Stuck session** and **Station faulted for hours**, each with an action, and the **Site summary**, **Network summary**, and **Tariff anomaly** insights. See [Background AI Workers](https://www.evtivity.com/docs/csms/ai-workers).

### Wait, Group, and Skip

EVtivity does not analyze every event right away:

1. It waits 2 minutes by default. When the problem clears in that time, for example the station comes back online, the insight ends as **Resolved before the analysis** and no AI request is made.
2. When 3 or more stations of one site go offline or fault within that wait, they become one **Site incident** instead of one insight per station. Sessions at a site that fail for the same reason within an hour are grouped the same way, and so are reservation no-shows at a site within an hour. A station faulted while reserved joins the open site incident of its station.
3. When the cause is already known from the data, such as a stop reason or a refusal reason with a fixed meaning, EVtivity writes the insight from its own rules. It is marked **Known cause** and uses no tokens.
4. A station, session, or token analyzed in the last 60 minutes is not analyzed again (**Analyzed recently**).
5. Each site gets at most 50 AI-written insights per day.
6. When an AI budget is used up, the insight is stored with the rule-based fields only (see [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage)). The same happens while the AI provider is paused.

Each of these values is a setting in **Settings > AI > Automatic Insights**. See [Settings](https://www.evtivity.com/docs/csms/settings-ai#automatic-insights).

An insight usually appears 2 to 3 minutes after the event: the scan runs every minute and the analysis waits 2 minutes (**Wait before analyzing (seconds)**, 120 by default). Stations of one site that fail within that wait become one site incident.

## Read an Insight

An insight card is labeled **Automatic Insight**. From top to bottom it shows:

- The insight type, badges such as **Known cause**, **Out of date**, or **High confidence**, and how long ago the insight was created.
- A headline that says what happened and where, the same as on the dashboard card, such as **CS-1616 is faulted**.
- A short summary written by the AI.
- **Likely cause**: one of Connectivity, Power supply, Hardware, Firmware, Configuration, Token, Payment, Tariff, Vehicle, Backend, or Unknown.
- **Suggested Fix**: the steps to take, from a fixed list, such as **Check the station's network connection**, **Reboot the station**, or **Review the token status**. The steps are plain text. When the insight carries an action, the action comes last in this section, with **Reject** and **Confirm** (see [Insight Actions](https://www.evtivity.com/docs/csms/ai-insight-actions#insight-actions)).
- A footer with **Show original**, how many users found the insight helpful, and the buttons to act on it (see [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions#act-on-an-insight)).

While an insight is analyzed, the card shows a placeholder of the same shape. An insight that is out of date, was not analyzed, or whose analysis did not finish shows one line with the reason and **Regenerate**.

The likely cause, confidence, and fixes appear in your CSMS language. The summary is written once in the summary language set in Settings (English by default). When you open an insight in another language, EVtivity translates the summary once and keeps the translation for everyone who reads that language. Until it is ready, the card shows the original with **Translating…** next to it, and the translation replaces it in place when it arrives, with no reload. When no translation can be made (no provider or a used-up budget), the card shows **No translation is available. The original is shown.** Click **Show original** to read the summary in its original language.

The summary is shown as plain text. Links and formatting in it are not rendered.

An insight that no longer matches the data shows **Out of date**. When the problem clears, EVtivity marks the insight **Resolved**.

![Insight on a refused authorization](https://www.evtivity.com/screenshots/csms/ai-insight-authorization-refused.png)

## Statuses

Every insight has one status. It also covers the action the insight carries, if any. The AI Insights list, its **Status** filter, the dashboard card, and the **AI Insights** tabs all show this status.

| Status | Meaning |
|--------|---------|
| Open | The problem needs attention |
| Pending | The insight's action waits for a decision |
| Done | The action was confirmed and ran |
| Rejected | The action was rejected |
| Resolved | The condition cleared on its own: the station came back online or is no longer faulted, or every station of a site incident recovered. A station faulted while reserved resolves when the station is online and no longer faulted, and a reservation fee failure resolves when the fee is captured later. A refused authorization resolves when its cause is gone: the session the card already runs ends, a blocked, expired or unknown card becomes usable, or the same card is accepted later at that station. A stuck session resolves when the session is no longer active, and its offline advice also when the station is back online or the session gets an action. A station alert resolves when the station reports it cleared. Other one-off insights close as expired after **Close one-off insights after (days)**. An action whose condition no longer held when someone confirmed it also resolves its insight |
| Dismissed | A user with the `aiInsights:write` permission dismissed it |
| Expired | Nobody decided on the action before it expired, or a one-off insight (a failed session, a reservation problem, a tariff anomaly, a card refused with no cause the CSMS can watch) stayed open longer than **Close one-off insights after (days)** |

Done, Rejected, Resolved, Dismissed, and Expired are final. A later event does not change them.

The dashboard card shows Open and Pending insights. Station, session, reservation, and site pages list every insight about the record on their **AI Insights** tab.

While EVtivity analyzes an insight, the card shows **Analyzing**. An insight that was not analyzed shows the reason, such as **Resolved before the analysis**, **Analyzed recently**, the daily limit of the site, a site or station outside the AI insights scope, insights turned off in Settings, or a used-up AI budget. When the AI provider fails three times in a row, the card shows **The analysis did not finish.** An insight replaced by **Regenerate**, or merged into a site incident or a group of failed sessions, no longer appears in the list.

**Out of date** is not a status: it marks an insight whose record changed after the analysis. Click **Regenerate** for a current one.

## Where Insights Appear

- **Station, session, reservation, and site pages**: the **AI Insights** tab (see [AI Insights Tab](#ai-insights-tab)).
- **Support case detail**: up to three insights about the case's station and linked sessions. Support AI drafts also read these insights.
- **Authorize log** (on the token, driver, and station pages): an AI column on refused attempts. Click it to open the insight, or to [Explain](https://www.evtivity.com/docs/csms/ai-assistant#explain) the attempt when it has none.
- **Dashboard**: the **Active Insights** card, below the stat cards (see below).
- **AI Insights**: the list of all insights (see [AI Insights List](#ai-insights-list)).

### AI Insights Tab

Station, session, reservation, and site pages have an **AI Insights** tab. It lists every insight about the record, newest first, with the columns **Insight**, **Status**, **Root Cause**, and **Created**. Click a row to open the insight page. The station tab lists the insights of the station and of its sessions. Reservation insights show only on the reservation page.

A light bulb button floats above the assistant button in the bottom right corner of these pages. Click it to open the **AI Insights** tab. It shows while the record has an open or pending insight, or one resolved within the last day. It is green and pulses while an insight is open, pulses amber while an action waits for a decision, and shows the number of insights when more than one is open or pending.

The tab and the button need the `aiInsights:read` permission and show only while AI Insights are on. On the reservation page, they show only while reservations are on.

### Active Insights Card

![Active Insights Card](https://www.evtivity.com/screenshots/csms/ai-insights-dashboard.png)

The **Active Insights** card shows below the stat cards of the dashboard, full width. It shows one card per open or pending insight in a row that scrolls sideways: three cards in view on wide screens, two on medium screens, and one on phones. Dots below the row show the scroll position. Click a dot to scroll to it. Each card shows:

- A headline that says what happened and where, such as **3 stations offline at Convention Center** or **CS-1616 is faulted**.
- The status, **Open** or **Pending**. **Pending** marks an insight whose action waits for a decision.
- The root cause, how many stations or sessions are affected, the site, and how long ago it happened.
- A confidence badge, such as **High confidence**.
- The first suggested fix.

The cards hold no AI-written text. Site incidents come first, then the most severe and newest insights. Insights of the same type and root cause at one site collapse into one card with **+N similar**. Click a card to open the insight page.

The card shows only while AI Insights are on, with **No open insights** when none are open. AI Insights are on while **Turn on system-initiated AI** is on and at least one insight type or background worker job is on. When AI Insights are off, the dashboard shows no insights, even ones that are still open. Click **View All** to open the AI Insights list.

## Reservation Insights

Reservation insights describe a reservation that went wrong. They exist only while two switches are on. Reservations must be on in **Settings > Integrations & Features > Reservation**. **Reservation insights** must be on in **Settings > AI > Automatic Insights**. While reservations are off, EVtivity creates no reservation insights and hides the stored ones and **Explain** on the reservation page. They show again when you turn reservations back on.

![Reservation detail with its insight](https://www.evtivity.com/screenshots/csms/reservation-insight.png)

| Insight | Known cause (rule, no tokens) | Analyzed by the AI |
|---------|-------------------------------|--------------------|
| **Reservation rejected** | The EVSE was occupied or in use, or the station was offline or faulted at activation | The station rejected it for another reason, or did not answer |
| **Reservation no-show** | Always | Never |
| **Reservation cancel failed** | The station was offline | The station rejected the cancellation or did not answer |
| **Reservation fee failed** | The payment was declined, or the driver has no payment method | The payment provider failed |
| **Station faulted while reserved** | Never | Always, with the station's data |

A reservation that expires because it never reached the station, because another driver used the EVSE, or because it was an operator hold without a driver is not a no-show and starts no insight.

The reservation's insights are on the **AI Insights** tab of the reservation page. Reservation insights do not show on the station page. Suggested fixes include **Check the reserved EVSE's status**, **Cancel the reservation on the station again**, and **Review the reservation fee payment**.

The header of the reservation page also has [Explain](https://www.evtivity.com/docs/csms/ai-assistant#explain) when the reservation was cancelled because of the station (rejected, not answered, or unavailable during the hold), when it expired, or when its fee failed. Like every Explain button, it needs the assistant turned on and the `aiAssistant:write` permission. Explain on a reservation also needs the `reservations:read` permission.

## AI Insights List

![AI Insights List](https://www.evtivity.com/screenshots/csms/ai-insights.png)

Open the AI Insights list from **AI Insights** in the navigation. The entry shows while AI Insights are on, with the number of insight actions that wait for a decision. The list, `/ai/insights`, shows every insight of your sites, newest first. Filter by **Status**, **Type**, **Root Cause**, **Feedback**, and **Site**. Select **Pending** in the **Status** filter to see the insights whose action waits for a decision. The **Feedback** filter shows **Any feedback**, **Marked wrong**, or **Marked helpful**: the insights at least one user marked that way. The table has these columns: **Insight**, **Status**, **Root Cause**, **Confidence**, **Station**, **Site**, and **Created**.

Click a row to open the insight page, `/ai/insights/<id>`. **Prev** and **Next** in the header move to the neighboring insight of the list. It shows:

- The insight card, with its actions (see [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions#act-on-an-insight)) and the suggested action, if any (see [Insight Actions](https://www.evtivity.com/docs/csms/ai-insight-actions#insight-actions)).
- **Details**: the type, station, session, and site, the site incident the insight is part of, when it was created, resolved, or dismissed, and the reason it was skipped. For an insight with an action, also the **Worker job**, when the action **Expires**, who **Decided** it and when, and when it ran (**Ran at**).
- **Marked Wrong**: shown when users marked the insight wrong. Each wrong vote with who gave it, when, and the note as plain text, or **No note**. A user your site access does not let you see shows as **Another user**.
- **History**: every change to the insight and to its action.

The **Details** card has an **AI Insights** row to stop insights where they come from:

- **Suppress for This Station** shows when the insight has a station. It needs the `stations:write` permission.
- **Suppress for This Site** shows when the insight has a site, directly or through its station. It needs the `sites:write` permission.

Each button opens the suppress dialog. Enter a reason and an optional end date, and confirm. A toast confirms the change, and the insight shows as dismissed. When the station or site is already suppressed, the row shows its state instead of the button: **Station suppressed until** and the date, **Station suppressed until resumed**, **Station suppressed with its site**, **Site suppressed until** and the date, or **Site suppressed until resumed**. See [Stations](https://www.evtivity.com/docs/csms/stations#details) and [Sites](https://www.evtivity.com/docs/csms/sites#details).

![Suppress shortcuts on an insight](https://www.evtivity.com/screenshots/csms/ai-insight-suppress-shortcuts.png)

Each record an insight names links to its page: the station (OCPP ID), session, site (name), reservation (`#` and the reservation ID), driver (name, else email), and token. The **Details** card links every record, and the **Station** and **Site** columns of the list and of the station and site **AI Insights** tabs link theirs. Without the read permission for a record (`stations:read`, `sessions:read`, `sites:read`, `reservations:read`, or `drivers:read` for drivers and tokens), or when the record no longer exists, it shows as plain text with its ID.

Both pages need the `aiInsights:read` permission.

## History

- **AI Insights list**: open it with **View All** on the dashboard card, or at `/ai/insights`. Use the **Status** filter to see open, pending, done, rejected, resolved, dismissed, or expired insights, or **All statuses**.
- **Insight page**: the **History** section lists who dismissed or regenerated the insight, who set, changed, or removed a vote, who confirmed or rejected its action, how the action ended, and when.
- **Audit**: filter the Audit page by the **Automatic Insight** type, or by **AI insight action** for the decisions on insight actions.

You see only the insights of your sites.

## Turn On Automatic Insights

1. Add an API key for a provider in **Settings > AI > Providers and Keys**.
2. Open **Settings > AI > Automatic Insights**. In the **Automatic Insights and Workers** card, select the **Provider** and turn on **Turn on system-initiated AI**.
3. In the **Automatic Insights** card, keep or turn off **Station insights**, **Session insights**, **Authorization insights**, and **Reservation insights**. All four are on by default once system-initiated AI is on. **Reservation insights** shows only while reservations are on.
4. Click **Save**.
5. Optional: in the **AI Insights Scope** card, keep **All Sites**, or choose **Selected Sites** and pick the sites and stations to analyze (see [Settings](https://www.evtivity.com/docs/csms/settings-ai#automatic-insights)).

Sites and stations outside the scope get no insights, and their open insights are dismissed when you take them out. To pause insights for a while instead, suppress the [station](https://www.evtivity.com/docs/csms/stations#details) or [site](https://www.evtivity.com/docs/csms/sites#details).

## Data Sent to the AI Provider

Automatic insights run without a user action. When system-initiated AI is on, EVtivity sends these data categories to the selected provider:

- Station data: identity, vendor, model, firmware, OCPP version, online state and heartbeat, availability and status, recent status changes, connections, boot reason, and the error codes, alerts, and information texts the station reported.
- Session data: status, stop reason, start and end times, energy, costs, currency, roaming, and payment failure reasons.
- Authorization data: the refusal outcome, the token type and state, prepaid credit, fleet credit limit state, and local list state. The token value itself is never sent: EVtivity sends a hash.
- Reservation data: status, times, cancel reason, fee state, the reservation's history entries, the reservation messages of its station (action and status only), the EVSE status changes during the hold, and the fee payment status and amounts. The driver is sent only as a hashed reference.
- Site data: counts of affected stations and sessions at the insight's site.
- Your note on a wrong vote, only when you regenerate that insight (see [Feedback](https://www.evtivity.com/docs/csms/ai-insight-actions#feedback)).

Stored credentials are removed, and card numbers, email addresses, phone numbers, and token ids are masked before anything is sent. Text a station reported is marked as untrusted, so the AI does not follow instructions in it. This data leaves your deployment. Check the provider's data retention terms before you turn automatic insights on.

## Permissions

| Permission | Allows |
|------------|--------|
| `aiInsights:read` | See insights on records you can open |
| `aiInsights:write` | Regenerate, dismiss, give feedback, and confirm or reject insight actions |

By default, operators have both and viewers have `aiInsights:read`. Insights follow site access: you see only insights of your sites.

## Notes

- Insights never change anything on your network on their own. An insight action runs only when a user confirms it, with that user's permissions. Background workers suggest three actions today: a stop for a stuck session at an online station, an end in the CSMS for a stuck session at a station offline past the setting, and a soft reset for a station faulted for more than 6 hours. The only action kinds a worker may suggest are stop a session, end a session in the CSMS, soft reset a station, and change a station's availability. A station whose AI insights are suppressed, on its own or with its site, gets no suggestion (see [Stations](https://www.evtivity.com/docs/csms/stations#details) and [Sites](https://www.evtivity.com/docs/csms/sites#details)). Payments, pricing, and settings are never suggested.
- The card never names the AI provider or model.
- Insights are deleted after 90 days by default (**Automatic Insights** in **Settings > Data Retention**). An insight's action is deleted with it. Their audit entries stay after the insight is deleted.
- The API lists insights at `GET /v1/ai/insights`. See the [API reference](https://www.evtivity.com/api-reference) and the [error codes](https://www.evtivity.com/api-reference/error-codes).
