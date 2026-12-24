Generated from https://www.evtivity.com/docs/csms/ai-insights. Do not edit.

# Automatic Insights

Short root-cause notes with suggested fixes for offline or faulted stations, failed sessions, refused authorizations, and reservation problems, and background worker suggestions with an action you confirm.

## Overview

An automatic insight is a short note about a problem on your network: what probably caused it, how sure the analysis is, how far it reaches, and what to do next. EVtivity creates insights on its own when a station goes offline or reports a fault, when a session fails, when a station refuses a token, or when a reservation fails. You do not have to ask.

Some insights also carry an action that a [background AI worker](https://www.evtivity.com/docs/csms/ai-workers) suggests, such as stopping a stuck session. The action runs only when you confirm it (see [Insight Actions](https://www.evtivity.com/docs/csms/ai-insight-confirm)).

Automatic insights are off by default. An administrator turns them on in **Settings > AI > Automatic Insights** (see [Turn On Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights-turn-on)).

> **Note:**
>
> **What the AI Provider Receives**
>
> The AI provider never receives stored credentials, such as passwords, API keys, secrets and station passwords. Card numbers and IBANs are cut to their last 4 characters. Support drafts, automatic insights, background workers and driver support also mask email addresses and phone numbers, and hash or shorten driver token ids. The assistant sends driver contact details as stored, only to users allowed to read them. Text you type and text files you attach are checked for keys and card numbers. Images and PDFs you attach are sent as they are.

![Automatic insight on a station](https://www.evtivity.com/screenshots/csms/ai-insight-station.png)

## In This Section

- [How Automatic Insights Work](https://www.evtivity.com/docs/csms/ai-insights-how-it-works): What starts an insight, when EVtivity waits or skips one, and what it sends to the AI provider.
- [Turn On Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights-turn-on): Turn on automatic insights and choose the sites and stations they cover.
- [Where to Find Insights](https://www.evtivity.com/docs/csms/ai-insights-list): The pages that show insights, the AI Insights list with its filters, and the insight page.
- [Insight Card and Statuses](https://www.evtivity.com/docs/csms/ai-insights-read): Every part of an insight card and what each insight status means.
- [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions): Resolve or dismiss an insight, give feedback, and confirm or reject its actions.
- [Confirm or Reject an Insight Action](https://www.evtivity.com/docs/csms/ai-insight-confirm): Decide on an action that a background AI worker suggests, such as stopping a stuck session.
- [Reservation Insights](https://www.evtivity.com/docs/csms/ai-insights-reservations): The insights about reservations that went wrong, and which of them need the AI.

## Permissions

| Permission | Allows |
|------------|--------|
| `aiInsights:read` | See insights on records you can open |
| `aiInsights:write` | Regenerate, dismiss, give feedback, and confirm or reject insight actions |

By default, operators have both and viewers have `aiInsights:read`. Insights follow site access: you see only insights of your sites.

## Notes

- Insights never change anything on your network on their own. An insight action runs only when a user confirms it, with that user's permissions.
- Background workers suggest these actions today:
  - a stop for a stuck session at an online station
  - an end in the CSMS for a stuck session at a station offline past the setting
  - a soft reset for a station faulted for more than 6 hours
- The only action kinds a worker may suggest are stop a session, end a session in the CSMS, soft reset a station, and change a station's availability. Payments, pricing, and settings are never suggested.
- A station whose AI insights are suppressed, on its own or with its site, gets no suggestion (see [Stations](https://www.evtivity.com/docs/csms/station-page#details) and [Sites](https://www.evtivity.com/docs/csms/site-page#details)).
- The card never names the AI provider or model.
- Insights are deleted after 90 days by default (**Automatic Insights** in **Settings > Data Retention**). An insight's action is deleted with it. Their audit entries stay after the insight is deleted.
- The API lists insights at `GET /v1/ai/insights`. See the [API reference](https://www.evtivity.com/api-reference) and the [error codes](https://www.evtivity.com/api-reference/error-codes).

## Next Steps

- [Turn On Automatic Insights](https://www.evtivity.com/docs/csms/ai-insights-turn-on)
- [How Automatic Insights Work](https://www.evtivity.com/docs/csms/ai-insights-how-it-works)
- [Act on an Insight](https://www.evtivity.com/docs/csms/ai-insight-actions)
