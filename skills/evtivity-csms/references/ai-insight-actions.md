Generated from https://www.evtivity.com/docs/csms/ai-insight-actions. Do not edit.

# Act on an Insight

Resolve or dismiss an insight, give feedback, and confirm or reject its actions.

## Act on an Insight

These actions need the `aiInsights:write` permission:

- **Regenerate**: analyze again, for an insight that is out of date, resolved, not analyzed, or whose analysis did not finish. EVtivity refuses it while another analysis of the same record is running (`AI_INSIGHT_COOLDOWN`), when insights are turned off (`AI_INSIGHTS_DISABLED`), or when a budget is used up.
- **Dismiss**: hide an open insight you do not need.
- **Helpful** or **Wrong**: tell EVtivity whether the insight was right (see [Feedback](#feedback)).

**Ask a follow-up** on the insight page and on a support case opens the [AI assistant](https://www.evtivity.com/docs/csms/ai-assistant#explain) about the insight.

Dismissals and vote changes are recorded in the audit log.

### Feedback

Each user has one vote per insight: **Helpful** or **Wrong**. The thumb you chose shows as pressed. Click another thumb to change your vote. Click the pressed thumb again to remove your vote: its tooltip reads **Remove your vote**. The vote buttons appear on every insight except one that is analyzing, not analyzed, out of date, or whose analysis did not finish.

Every reader sees how many users found the insight helpful in the card footer, such as "3 found this helpful".

When you click **Wrong**, the card opens a panel with **Marked wrong. Generate the insight again from fresh data, or dismiss it.** It holds:

- **What is wrong? (optional)**: a note of up to 500 characters. Click **Save Note** to store it. Readers of the insight see it in **Marked Wrong** on the insight page.
- **Regenerate**, unless the insight is dismissed. When you typed a note without saving it, **Regenerate** saves it first.
- **Dismiss**, while the insight is open.

Votes are never sent to an AI provider. Your note is sent only when you regenerate an insight you marked wrong: the new analysis reads your own note, never the note of another user, as a claim to check against the station data, not as an instruction. EVtivity marks it as untrusted text and first masks credentials, card numbers, email addresses, and phone numbers in it. A known cause needs no AI request and ignores the note. An insight analyzed with your note shows **Regenerated with your feedback**. Other users see **Regenerated with operator feedback**. The AI assistant cannot read votes or notes. To see how insights rate over time, open the **Insight Quality** card in **Settings > AI > Automatic Insights** (see [Settings](https://www.evtivity.com/docs/csms/settings-ai#automatic-insights)).

## Insight Actions

A [background AI worker](https://www.evtivity.com/docs/csms/ai-workers) can suggest an action. The suggestion is an insight that carries the action:

| Insight | Action | Runs only if |
|---------|--------|--------------|
| **Stuck session** | **Stop the session** | **The session is still active** |
| **Stuck session** | **End the session without the station** | **The session is still active** |
| **Station faulted for hours** | **Soft reset the station** | **The station is still faulted** |

![Insight with a suggested action](https://www.evtivity.com/screenshots/csms/ai-insight-action.png)

The action is the last part of the **Suggested Fix** section of the insight card, after the other fix steps. It shows:

- A sentence that names the action and its target, such as "Stop the charging session at station CS-1 (OCPP transaction ...)".
- **Expires on** and the time, on the right of the **Suggested Fix** heading. Hover it to see why the action expires.
- The **Rationale** with the measured values behind it, such as **Idle Time**, **Last Activity**, and **Faulted Since**, and the **OCPP Transaction ID** of a session.
- **API Request**, a collapsed panel with the method and path of the request. Open it to see the arguments.
- The result once the action ran, or the reason nothing ran.
- **Reject** and **Confirm**. After a decision, or once the action expired, the buttons stay disabled.

### Confirm or Reject

1. Open the insight from AI Insights, the dashboard card, or the **AI Insights** tab of the station or session.
2. Read the action, the rationale, and the API request.
3. Click **Confirm** to run the action, or **Reject** to drop it.
4. Confirm your choice in the dialog. **Run This Action?** runs the action once, now, with your permissions. **Reject This Action?** drops it.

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

Confirm and reject need the `aiInsights:write` permission and a signed-in CSMS session. An API key cannot decide an action (`AI_CONFIRMATION_REQUIRES_SESSION`).

A suggested soft reset expires after 24 hours by default (**Action lifetime (hours)**). A suggested stop expires after 2 hours.

### Daily Digest Email

Users with the `aiInsights:write` permission can get a daily email with the number of insight actions that wait for a decision at their sites, per job, and a link to AI Insights filtered to **Pending**. The email holds counts and site names only, never AI-written text.

To turn it on, open your **Profile**, go to **Notifications**, and turn on **AI insight action digest email**. It is off by default. The email goes out once a day while actions are pending. Edit its template under **Notifications > System Events** (**AI Insight Action Digest**, `ai.ProposalDigest`).
