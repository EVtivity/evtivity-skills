Generated from https://www.evtivity.com/docs/csms/ai-insights-turn-on. Do not edit.

# Turn On Automatic Insights

Turn on automatic insights and choose the sites and stations they cover.

At the end EVtivity writes insights about problems at the sites and stations you chose.

## Before You Start

- You have the `settings.ai:write` and `settings.system:write` permissions and access to every site.
- You have an API key of an AI provider, and you have checked the data retention terms of the provider.
- You know [which data EVtivity sends to the provider](https://www.evtivity.com/docs/csms/ai-insights-how-it-works#data-sent-to-the-ai-provider).

## Turn the Insights On

1. Add an API key for a provider in **Settings > AI > Providers and Keys**.
2. Open **Settings > AI > Automatic Insights**. In the **Automatic Insights and Workers** card, select the **Provider** and turn on **Turn on system-initiated AI**.
3. In the **Automatic Insights** card, keep or turn off **Station insights**, **Session insights**, **Authorization insights**, and **Reservation insights**. All four are on by default once system-initiated AI is on. **Reservation insights** shows only while reservations are on.
4. Click **Save**.
5. Optional: in the **AI Insights Scope** card, keep **All Sites**, or choose **Selected Sites** and pick the sites and stations to analyze (see [Settings](https://www.evtivity.com/docs/csms/settings-ai-insights)).

![Automatic Insights card with its switches and limits](https://www.evtivity.com/screenshots/csms/settings-ai-insights-card.png)

## What You'll See

A new problem shows as an insight 2 to 3 minutes after the event. Problems from before you turned the insights on are never analyzed.

Sites and stations outside the scope get no insights, and their open insights are dismissed when you take them out. To pause insights for a while instead, suppress the [station](https://www.evtivity.com/docs/csms/station-page#details) or [site](https://www.evtivity.com/docs/csms/site-page#details).

## Next Steps

- [Automatic Insight Settings](https://www.evtivity.com/docs/csms/settings-ai-insights)
- [Insight Card and Statuses](https://www.evtivity.com/docs/csms/ai-insights-read)
- [Turn On a Background AI Worker](https://www.evtivity.com/docs/csms/ai-workers-turn-on)
