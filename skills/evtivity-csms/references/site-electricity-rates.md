Generated from https://www.evtivity.com/docs/csms/site-electricity-rates. Do not edit.

# Electricity Rates

Record what you pay for electricity at a site, so EVtivity can work out cost and profit.

Record your wholesale cost of electricity for this site so the dashboard can report electricity cost and profit alongside revenue. A site has one or more rate periods. Each period has a name, a rate per kWh in the company currency, and an optional time restriction.

## Before You Start

- You have the `sites:write` permission.
- You know what you pay per kWh and at which times the price changes.
- The timezone of the site is right, because the periods follow it.

## Add a Rate

1. Open the site and select the **Electricity Rates** tab.
2. Click **Add Rate**.
3. Enter the **Name** and the **Rate per kWh**. An empty rate is refused. For free electricity, enter 0.
4. Under **Applies When**, pick when the rate applies, and save.

![Electricity Rates tab of a site with its rate periods](https://www.evtivity.com/screenshots/csms/site-electricity-rates-tab.png)

Restriction types:

- **Always (flat rate)** - a flat rate that applies whenever no more specific period matches. Use a single Always period for a simple flat rate.
- **Time of day** - applies during a daily time window. Windows that cross midnight (for example 22:00 to 06:00) are supported. The start and end time must differ.
- **Day and time** - applies during a time window on the selected days of the week.
- **Date range** - a seasonal rate that applies between two calendar dates (MM-DD). Ranges that wrap the year end (for example 11-01 to 03-31) are supported. Both dates must exist: `02-29` is accepted, `02-30` is not.

## How the Cost Is Calculated

When a session ends, EVtivity stores its electricity cost. Each part of the energy takes the rate that was in force when it was delivered, in the timezone of the site. The meter readings of the session show when the energy flowed. More specific periods win: date range, then day and time, then time of day, then the Always default.

Example: electricity costs $0.30 per kWh until 21:00 and $0.10 after it. A session from 20:00 to 23:00 delivers 20 kWh before 21:00 and 10 kWh after it. Its electricity cost is 20 x $0.30 + 10 x $0.10 = $7.00.

- A session without meter readings between its start and its end takes the rate in force at its end, for all of its energy.
- The cost is computed once, at the end, with the rates stored at that moment. A rate you save while a car charges counts for that session too. A session that ended without a cost keeps none until you recalculate it (see below).
- When no rate covers a time at which the session took energy, the session completes as usual without an electricity cost. It never gets a cost for a part of its energy.

Electricity cost and profit (revenue excluding tax minus electricity cost) appear on the dashboard financial cards and the site and station Metrics tabs.

Profit counts only sessions with an electricity cost. A session that delivered energy gets no electricity cost in these cases: the site has no rate period, no period covers a time at which it took energy, or its station has no site. A time can be without a rate when the site has only restricted periods and no Always default. The revenue of such a session stays in revenue but is left out of profit, and the Metrics tabs and the revenue report show how many sessions were left out. The site page warns when the site has no rate period or no default period. Add an Always period to every site so each session gets a cost.

![Notice on a site page that the site has no electricity rates](https://www.evtivity.com/screenshots/csms/site-electricity-notice.png)

## Recalculate Electricity Cost

Sessions that ended before a site had rates, or outside every period before you added an Always period, keep no electricity cost. To fill them, click **Recalculate electricity cost** on the Electricity Rates tab and confirm. The same action is on the sessions list filtered to sessions without an electricity cost.

- Each billed session of the site that delivered energy and has no electricity cost gets one from the site's current rate periods, calculated the same way as at session end.
- Costs that are already stored do not change unless you choose it (see [Replace Stored Costs](#replace-stored-costs)). Sessions billed in another currency and sessions of other sites are left alone. Running it again changes nothing.
- Sessions keep no cost when no rate covers all of their charging time. The message shown after the run says how many remain.
- Each run that adds costs is recorded in the site's **History** tab with the number of sessions without a cost before and after.
- The action needs permission to edit sites.

## Replace Stored Costs

Use this after you corrected a wrong rate, to calculate the stored costs of past sessions again.

1. On the **Electricity Rates** tab, click **Recalculate electricity cost**.
2. Check **Also replace costs that are already stored**.
3. Pick the first and the last day, in site time. The current month shows first. The dialog says how many sessions started on these days with a stored cost.
4. Click **Replace Stored Costs**. The button stays off until the dialog knows the number of sessions.

![Question before the stored electricity costs of chosen days are replaced](https://www.evtivity.com/screenshots/csms/site-electricity-recalculate.png)

> **Warning:**
>
> The old costs cannot be brought back. The electricity cost and the profit of these days change, also in months you have already closed. Export the figures you need first.

- The run calculates each session again with the current rates of the site. It changes no other figure of the session.
- A session keeps its stored cost when no rate covers it. It also keeps it when the rate changed during the session and its meter readings are gone. Meter readings are deleted after the time in **Settings > Data Retention**.
- The message after the run says how many costs were replaced and how many were kept.
- The **History** tab of the site records the days, the number of sessions and the sums before and after.

## Next Steps

- [Dashboard Figures and Charts](https://www.evtivity.com/docs/csms/dashboard-figures) for how cost and profit are counted
- [Reports](https://www.evtivity.com/docs/csms/reports) to export revenue and profit
- [Pricing](https://www.evtivity.com/docs/csms/pricing) to set what drivers pay
