Generated from https://www.evtivity.com/docs/csms/ai-insight-confirm. Do not edit.

# Confirm or Reject an Insight Action

Decide on an action that a background AI worker suggests, such as stopping a stuck session.

At the end a suggested action has run once with your permissions, or it is dropped.

## Before You Start

- You have the `aiInsights:write` permission.
- You are signed in to the CSMS. An API key cannot decide an action.
- You hold the permission the action itself needs. Without it, the action does not run.
- A [background AI worker](https://www.evtivity.com/docs/csms/ai-workers-turn-on) is on and has suggested an action.

## Which Actions Exist

A [background AI worker](https://www.evtivity.com/docs/csms/ai-workers) can suggest an action. The suggestion is an insight that carries the action:

| Insight | Action | Runs only if |
|---------|--------|--------------|
| **Stuck session** | **Stop the session** | **The session is still active** |
| **Stuck session** | **End the session without the station** | **The session is still active** |
| **Station faulted for hours** | **Soft reset the station** | **The station is still faulted** |

The action is the last part of the **Suggested Fix** section of the insight card, after the other fix steps. It shows:

- A sentence that names the action and its target, such as "Stop the charging session at station CS-1 (OCPP transaction ...)".
- **Expires on** and the time, on the right of the **Suggested Fix** heading. Hover it to see why the action expires.
- The **Rationale** with the measured values behind it, such as **Idle Time**, **Last Activity**, and **Faulted Since**, and the **OCPP Transaction ID** of a session.
- **API Request**, a collapsed panel with the method and path of the request. Open it to see the arguments.
- The result once the action ran, or the reason nothing ran.
- **Reject** and **Confirm**. After a decision, or once the action expired, the buttons stay disabled.

![Insight with a suggested action](https://www.evtivity.com/screenshots/csms/ai-insight-action.png)

## Confirm or Reject

1. Open the insight from AI Insights, the dashboard card, or the **AI Insights** tab of the station or session.
2. Read the action, the rationale, and the API request.
3. Click **Confirm** to run the action, or **Reject** to drop it.
4. Confirm your choice in the dialog. **Run This Action?** runs the action once, now, with your permissions. **Reject This Action?** drops it.

## What Happens Next

When you confirm, EVtivity checks again that the action has not expired, that the condition still holds, and that the action is still allowed. Then it runs the request with your own permissions and site access, and the result appears on the card. Each action runs at most once: when two users confirm it at the same time, only one confirm runs it. An action that expired shows `AI_PROPOSAL_EXPIRED`. An action whose condition no longer holds shows `AI_PROPOSAL_STALE`.

The decision sets the status of the insight:

| Action | Insight status |
|--------|----------------|
| Waiting for a decision | Pending |
| Confirmed and ran | Done |
| Confirmed, but did not run, for example because you lack the permission it needs | Open, with the reason on the card |
| Rejected | Rejected |
| Nobody decided before it expired | Expired |
| The condition no longer held when someone confirmed it | Resolved |

While an action waits, **Regenerate** and **Dismiss** are hidden. Click **Reject** to drop the action. Insights with an action cannot be regenerated.

Confirm and reject need a signed-in CSMS session. An API key cannot decide an action (`AI_CONFIRMATION_REQUIRES_SESSION`).

A suggested soft reset expires after 24 hours by default (**Action lifetime (hours)**). A suggested stop expires after 2 hours.

## Daily Digest Email

Users with the `aiInsights:write` permission can get a daily email with the number of insight actions that wait for a decision at their sites, per job. It links to AI Insights filtered to **Pending**. The email holds counts and site names only, never AI-written text.

To turn it on, open your **Profile**, go to **Notifications**, and turn on **AI insight action digest email**. It is off by default. The email goes out once a day while actions are pending. Edit its template under **Notifications > System Events** (**AI Insight Action Digest**, `ai.ProposalDigest`).

## Next Steps

- [Background AI Workers](https://www.evtivity.com/docs/csms/ai-workers)
- [Insight Card and Statuses](https://www.evtivity.com/docs/csms/ai-insights-read)
- [Profile](https://www.evtivity.com/docs/csms/profile)
