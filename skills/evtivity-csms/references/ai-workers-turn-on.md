Generated from https://www.evtivity.com/docs/csms/ai-workers-turn-on. Do not edit.

# Turn On a Background AI Worker

Choose which background AI workers run and how long a suggested action stays open.

At the end the jobs you chose run on their schedule and suggest actions as insights.

## Before You Start

- You have the `settings.ai:write` and `settings.system:write` permissions and access to every site.
- An AI provider has an API key in **Settings > AI > Providers and Keys**.

## Turn On the Jobs

1. Open **Settings > AI > Automatic Insights** and turn on **Turn on system-initiated AI** in the **Automatic Insights and Workers** card. Workers use the same provider and model as automatic insights.
2. In the **Background AI Workers** card on the same tab, turn on the jobs you want: **Nightly Network Summary**, **Stuck Sessions**, and **Tariff Anomalies**.
3. Optionally set **Action lifetime (hours)** (24 by default), the time a suggested soft reset stays open.
4. Click **Save**.

![Background AI Workers card with its jobs](https://www.evtivity.com/screenshots/csms/settings-ai-insights-workers.png)

## What You'll See

Suggestions show as insights with the status **Pending**. Nothing runs until a user confirms it.

## Next Steps

- [Confirm or Reject an Insight Action](https://www.evtivity.com/docs/csms/ai-insight-confirm)
- [Automatic Insight Settings](https://www.evtivity.com/docs/csms/settings-ai-insights)
- [AI Usage and Budgets](https://www.evtivity.com/docs/csms/ai-usage)
