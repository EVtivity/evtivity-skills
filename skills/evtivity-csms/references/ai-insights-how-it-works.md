Generated from https://www.evtivity.com/docs/csms/ai-insights-how-it-works. Do not edit.

# How Automatic Insights Work

What starts an insight, when EVtivity waits or skips one, and what it sends to the AI provider.

EVtivity turns events on your network into short notes. This page explains which events count, and which data the AI provider receives.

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

Reservation events start an insight only while reservations are on (see [Reservation Insights](https://www.evtivity.com/docs/csms/ai-insights-reservations)). A station that disconnects because the CSMS itself is restarting does not start an insight. Events from before automatic insights were turned on are never analyzed.

Background workers add insights of their own: **Stuck session** and **Station faulted for hours**, each with an action, and the **Site summary**, **Network summary**, and **Tariff anomaly** insights. See [Background AI Workers](https://www.evtivity.com/docs/csms/ai-workers).

### Wait, Group, and Skip

EVtivity does not analyze every event right away:

1. It waits 2 minutes by default. When the problem clears in that time, for example the station comes back online, the insight ends as **Resolved before the analysis** and no AI request is made.
2. When 3 or more stations of one site go offline or fault within that wait, they become one **Site incident** instead of one insight per station. Sessions at a site that fail for the same reason within an hour are grouped the same way, and so are reservation no-shows at a site within an hour. A station faulted while reserved joins the open site incident of its station.
3. When the cause is already known from the data, such as a stop reason or a refusal reason with a fixed meaning, EVtivity writes the insight from its own rules. It is marked **Known cause** and uses no tokens.
4. A station, session, or token analyzed in the last 60 minutes is not analyzed again (**Analyzed recently**).
5. Each site gets at most 50 AI-written insights per day.
6. When an AI budget is used up, the insight is stored with the rule-based fields only (see [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage)). The same happens while the AI provider is paused.

Each of these values is a setting in **Settings > AI > Automatic Insights**. See [Settings](https://www.evtivity.com/docs/csms/settings-ai-insights).

An insight usually appears 2 to 3 minutes after the event: the scan runs every minute and the analysis waits 2 minutes (**Wait before analyzing (seconds)**, 120 by default). Stations of one site that fail within that wait become one site incident.

Example: three stations of one site go offline between 10:00 and 10:01. EVtivity waits 2 minutes, sees that three stations of the site are down, and writes one **Site incident** at about 10:03 instead of three insights.

## Data Sent to the AI Provider

Automatic insights run without a user action. When system-initiated AI is on, EVtivity sends these data categories to the selected provider:

- Station data: identity, vendor, model, firmware, OCPP version, online state and heartbeat, availability and status, recent status changes, connections, boot reason, and the error codes, alerts, and information texts the station reported.
- Session data: status, stop reason, start and end times, energy, costs, currency, roaming, and payment failure reasons.
- Authorization data: the refusal outcome, the token type and state, prepaid credit, fleet credit limit state, and local list state. The token value itself is never sent: EVtivity sends a hash.
- Reservation data: status, times, cancel reason, fee state and the reservation's history entries. Also the reservation messages of its station (action and status only), the EVSE status changes during the hold, and the fee payment status and amounts. The driver is sent only as a hashed reference.
- Site data: counts of affected stations and sessions at the insight's site.
- Your note on a wrong vote, only when you regenerate that insight (see [Feedback](https://www.evtivity.com/docs/csms/ai-insight-actions#feedback)).

Stored credentials are removed, and card numbers, email addresses, phone numbers, and token ids are masked before anything is sent. Text a station reported is marked as untrusted, so the AI does not follow instructions in it. This data leaves your deployment. Check the provider's data retention terms before you turn automatic insights on.

## Next Steps

- [Turn On Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights-turn-on)
- [Insight Card and Statuses](https://www.evtivity.com/docs/csms/ai-insights-read)
- [Background AI Workers](https://www.evtivity.com/docs/csms/ai-workers)
