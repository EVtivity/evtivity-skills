Generated from https://www.evtivity.com/docs/troubleshooting/driver-ai-support. Do not edit.

# Driver AI Support Problems

Drivers do not see the AI option, or a case went straight to the support team.

## Drivers Do Not See the AI Option on a New Support Case

### Symptom

You turned on driver AI support, but drivers who open a new support case in the portal or the mobile app go straight to the case form. They never see **Ask AI first** and **Send to the team**.

### Why It Happens

The portal and the app offer the AI analysis only when the CSMS reports it as available. That needs all of these:

- **Offer AI analysis to drivers** is on in **Settings > AI > Driver Support**.
- A provider is selected for driver support, and that provider has an API key in **Settings > AI > Providers and Keys**.
- The provider endpoint is accepted. A custom base URL that the CSMS refuses, such as a private address outside development, turns the option off.

The app or portal build must also know the consent notice the CSMS reports. An older build of the mobile app that has no consent step, or no text for the current notice version, shows the form without the choice and creates a normal case.

### Fix

1. Open **Settings > AI > Driver Support**. Turn on **Offer AI analysis to drivers** and select a provider. A warning under the provider means it has no API key.
2. Add the key in **Settings > AI > Providers and Keys**.
3. Save, then reload the portal page. Saved AI settings take up to a minute to apply, and an open portal page checks the features again after a few minutes.
4. Ask drivers who use the mobile app to update it.

### If It Doesn't Work

- **The settings read fails.** When the CSMS cannot read the AI settings, it reports the option as off and logs a warning in the API log. Check the API log for `Driver AI settings could not be read`.
- **The driver saw the choice, but the form asks again.** The consent notice changed while the form was open. The portal or app shows the new notice, and the driver chooses once more.

## A Driver Support Case Went Straight to the Support Team

### Symptom

A driver chose **Ask AI first**, but the case reached your team without an automatic answer. The **Driver Consent** card on the case shows the AI state **AI Analysis Skipped** or **AI Analysis Failed**.

### Why It Happens

The CSMS sends a case to your team instead of the AI when the AI step cannot run. The reason under the AI state tells you which check stopped it:

| Reason | Cause |
|--------|-------|
| **Too many requests** | The driver went over **AI requests per driver per minute** |
| **The driver reached the daily limit** | The driver went over **AI-analyzed requests per driver per day** |
| **AI budget reached** | The company or site monthly budget, or **Tokens per driver per day**, is used up |
| **Driver AI support is off** | Driver AI support was turned off, or the provider has no usable key |
| **The driver account is inactive** | The driver account was deactivated |
| **No data to analyze** | The CSMS found no data for the case |
| **AI provider error** | The provider failed on every attempt (3 attempts) |
| **The answer failed the safety checks** | The answer was invalid twice and was not shown to the driver |

### Fix

Handle the case as any other case. The driver already sees **We sent your request to the support team.**

To let more cases through, raise the limits in **Settings > AI > Driver Support**, or the monthly budgets in **Settings > AI > Usage and Limits**. See [Driver AI Support](https://www.evtivity.com/docs/csms/support-cases#driver-ai-support) for the defaults.

### If It Doesn't Work

- **Many cases fail with AI provider error.** Check the API key and the provider status, and look for provider errors in the worker log.
- **Budgets look unused.** Check **Settings > AI > Usage and Limits** for the company and site totals of the month. See [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage).
