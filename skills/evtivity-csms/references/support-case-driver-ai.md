Generated from https://www.evtivity.com/docs/csms/support-case-driver-ai. Do not edit.

# Driver AI Support

How the AI gives a driver a first answer, and when a case reaches your team.

Driver AI support gives a driver an automatic first answer to a new case, but only when the driver allows it. It is off by default. Turn it on with **Offer AI analysis to drivers** in **Settings > AI > Driver Support** (see [Settings](https://www.evtivity.com/docs/csms/settings-ai#driver-support)), and choose a provider that has an API key.

> **Warning:**
>
> Before you turn driver AI support on, have the consent notice text reviewed against your privacy obligations. The notice is built in and versioned. You cannot edit it.

## How It Works

1. In the portal or the mobile app, the driver opening a case chooses **Ask AI first** or **Send to the team**. Nothing is preselected. The notice tells the driver that the request and their own data go to an external AI provider. See [Support Cases](https://www.evtivity.com/docs/portal/support-ask-ai) in the portal guide.
2. With **Send to the team**, the case reaches your team at once, as any other case. Nothing is sent to the AI.
3. With **Ask AI first**, the case gets the status **With the AI**. The AI reads the case and the driver's own sessions, payments, reservations, tokens (last 4 characters) and the stations used, and writes one answer. It has no tools and changes nothing.
4. The driver answers **Did this solve your issue?**. Yes resolves the case. No sends it to your team.

The AI gives one answer per case and holds no conversation. The case reaches your team when:

- The driver answers No.
- The driver writes a message before answering.
- The driver gives no answer within **Wait for the driver's feedback (hours)**.
- The AI cannot answer: a driver limit, a token budget, a provider error, or an answer that fails the safety checks.
- You change the status of the case yourself.

A driver who writes on a case the AI resolved opens it again, and it reaches your team. A case you resolved does not reopen this way.

## Finding Cases With the AI

![Support cases filtered by AI state](https://www.evtivity.com/screenshots/csms/support-cases-ai-filter.png)

Cases with the AI are left out of the default case list, the unread count, the open case counts, and the operator notifications until they reach your team. To see them:

- Select **With the AI** in the **Status** filter.
- Select a state in the **AI State** filter: **Queued**, **Analyzing**, **Waiting for Driver Feedback**, **Resolved by AI**, **Passed to Support**, **AI Analysis Failed**, or **AI Analysis Skipped**.
- Select **AI** or **Support team** in the **Resolved by** filter to list resolved cases by who resolved them.

Cases the AI resolved stay in the default list with the status Resolved. A badge next to the status shows the AI state of a case, or **Resolved by AI**.

## AI on the Case Detail

![Support case with driver AI support](https://www.evtivity.com/screenshots/csms/support-case-driver-ai.png)

The **Driver Consent** card on the case detail shows:

- **Decision**: **Allowed AI analysis**, **Declined AI analysis**, or **Not asked**.
- **Answered at**: when the driver chose, in server time.
- **Notice Language** and **Notice Version**: the notice the driver read.
- **AI State** and its reason, for example **The driver reached the daily limit** or **No feedback from the driver**.
- **Automatic Answer at** and **Driver Feedback at**.
- **Resolved by**: **AI** or **Support team**.

The automatic answer appears in the message thread as **Automatic Answer**. The **History** section lists the AI steps: **AI analysis allowed**, **AI analysis declined**, **Automatic answer given**, **Resolved by AI**, **Passed from AI to support**, and **AI Analysis Failed**. The **Status** control shows **With the AI** but you cannot select it.

## Limits

These limits send a case straight to your team when the driver or the company reaches them. Set them in **Settings > AI > Driver Support**, except the monthly budgets.

| Limit | Default | Notes |
|-------|---------|-------|
| **AI-analyzed requests per driver per day** | 3 | Counted per day in the system timezone |
| **AI requests per driver per minute** | 2 | Checked when the driver creates the case |
| **Tokens per driver per day** | 40,000 | Midnight to midnight UTC. 0 means no limit |
| **Wait for the driver's feedback (hours)** | 24 | A case without feedback after this time goes to your team |
| **Company tokens per month** | 0 (no limit) | In **Settings > AI > Usage and Limits** |
| **Tokens per site per month** | 0 (no limit) | Counts the site of the case's station. In **Settings > AI > Usage and Limits** |

The tokens of driver AI support appear under **Driver Support** in the AI usage. See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage).

## Next Steps

- [AI Settings](https://www.evtivity.com/docs/csms/settings-ai)
- [Support Case Page and Statuses](https://www.evtivity.com/docs/csms/support-case-page)
- [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage)
