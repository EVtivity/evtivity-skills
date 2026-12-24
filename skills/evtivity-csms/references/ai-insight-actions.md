Generated from https://www.evtivity.com/docs/csms/ai-insight-actions. Do not edit.

# Act on an Insight

Resolve or dismiss an insight, give feedback, and confirm or reject its actions.

At the end the insight is up to date or dismissed, or it carries your feedback.

## Before You Start

- You have the `aiInsights:write` permission.
- You can open the record the insight is about.

## Act on an Insight

1. Open the insight from **AI Insights**, the dashboard card or the **AI Insights** tab of the record.
2. Read the likely cause and the suggested fix.
3. Click one of these buttons in the footer of the card:

- **Regenerate**: analyze again, for an insight that is out of date, resolved, not analyzed, or whose analysis did not finish. EVtivity refuses it while another analysis of the same record is running (`AI_INSIGHT_COOLDOWN`), when insights are turned off (`AI_INSIGHTS_DISABLED`), or when a budget is used up.
- **Dismiss**: hide an open insight you do not need.
- **Helpful** or **Wrong**: tell EVtivity whether the insight was right (see [Feedback](#feedback)).

**Ask a follow-up** on the insight page and on a support case opens the [AI assistant](https://www.evtivity.com/docs/csms/ai-assistant-explain) about the insight.

Dismissals and vote changes are recorded in the audit log.

### Feedback

Each user has one vote per insight: **Helpful** or **Wrong**. The thumb you chose shows as pressed. Click another thumb to change your vote. Click the pressed thumb again to remove your vote: its tooltip reads **Remove your vote**. The vote buttons appear on every insight except one that is analyzing, not analyzed, out of date, or whose analysis did not finish.

Every reader sees how many users found the insight helpful in the card footer, such as "3 found this helpful".

When you click **Wrong**, the card opens a panel with **Marked wrong. Generate the insight again from fresh data, or dismiss it.** It holds:

- **What is wrong? (optional)**: a note of up to 500 characters. Click **Save Note** to store it. Readers of the insight see it in **Marked Wrong** on the insight page.
- **Regenerate**, unless the insight is dismissed. When you typed a note without saving it, **Regenerate** saves it first.
- **Dismiss**, while the insight is open.

![Insight marked wrong, with the note field and the Regenerate and Dismiss buttons](https://www.evtivity.com/screenshots/csms/ai-insight-wrong.png)

Votes are never sent to an AI provider. Your note is sent only when you regenerate an insight you marked wrong: the new analysis reads your own note, never the note of another user, as a claim to check against the station data, not as an instruction. EVtivity marks it as untrusted text and first masks credentials, card numbers, email addresses, and phone numbers in it. A known cause needs no AI request and ignores the note. An insight analyzed with your note shows **Regenerated with your feedback**. Other users see **Regenerated with operator feedback**. The AI assistant cannot read votes or notes. To see how insights rate over time, open the **Insight Quality** card in **Settings > AI > Automatic Insights** (see [Settings](https://www.evtivity.com/docs/csms/settings-ai-insights)).

## Next Steps

- [Confirm or Reject an Insight Action](https://www.evtivity.com/docs/csms/ai-insight-confirm)
- [Insight Card and Statuses](https://www.evtivity.com/docs/csms/ai-insights-read)
- [Where to Find Insights](https://www.evtivity.com/docs/csms/ai-insights-list)
