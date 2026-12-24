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
3. Enter the **Name** and the **Rate per kWh**.
4. Under **Applies When**, pick when the rate applies, and save.

![Electricity Rates tab of a site with its rate periods](https://www.evtivity.com/screenshots/csms/site-electricity-rates-tab.png)

Restriction types:

- **Always (flat rate)** - a flat rate that applies whenever no more specific period matches. Use a single Always period for a simple flat rate.
- **Time of day** - applies during a daily time window. Windows that cross midnight (for example 22:00 to 06:00) are supported.
- **Day and time** - applies during a time window on the selected days of the week.
- **Date range** - a seasonal rate that applies between two calendar dates (MM-DD). Ranges that wrap the year end (for example 11-01 to 03-31) are supported.

## How the Cost Is Calculated

When a session ends, the system resolves the period that matches the session end time in the site's timezone and stores the electricity cost (energy delivered multiplied by the rate). More specific periods win: date range, then day and time, then time of day, then the Always default. The cost is computed once at session end, at the period of the end time, for the whole session. A session that ended without a cost keeps none until you recalculate it (see below). If no period matches or the lookup fails, the session still completes normally with no electricity cost recorded.

Electricity cost and profit (revenue excluding tax minus electricity cost) appear on the dashboard financial cards and the site and station Metrics tabs.

Profit counts only sessions with an electricity cost. A session that delivered energy gets no electricity cost in these cases: the site has no rate period, no period matches its end time, or its station has no site. No period matches when the site has only restricted periods and no Always default. The revenue of such a session stays in revenue but is left out of profit, and the Metrics tabs and the revenue report show how many sessions were left out. The site page warns when the site has no rate period or no default period. Add an Always period to every site so each session gets a cost.

![Notice on a site page that the site has no electricity rates](https://www.evtivity.com/screenshots/csms/site-electricity-notice.png)

## Recalculate Electricity Cost

Sessions that ended before a site had rates, or outside every period before you added an Always period, keep no electricity cost. To fill them, click **Recalculate electricity cost** on the Electricity Rates tab and confirm. The same action is on the sessions list filtered to sessions without an electricity cost.

- Each billed session of the site that delivered energy and has no electricity cost gets one from the site's current rate periods. It uses the period in force when that session ended in the site's timezone, the same way as at session end.
- Existing costs never change. Sessions billed in another currency and sessions of other sites are left alone. Running it again changes nothing.
- Sessions whose end time matches no period keep no cost. The message shown after the run says how many remain.
- Each run that adds costs is recorded in the site's **History** tab with the number of sessions without a cost before and after.
- The action needs permission to edit sites.

## Next Steps

- [Dashboard Figures and Charts](https://www.evtivity.com/docs/csms/dashboard-figures) for how cost and profit are counted
- [Reports](https://www.evtivity.com/docs/csms/reports) to export revenue and profit
- [Pricing](https://www.evtivity.com/docs/csms/pricing) to set what drivers pay
