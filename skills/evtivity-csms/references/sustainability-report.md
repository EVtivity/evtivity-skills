Generated from https://www.evtivity.com/docs/csms/sustainability-report. Do not edit.

# View the Sustainability Report

See how much CO₂ your charging network avoided, filter the figures and export them.

At the end you know how much CO₂ your sites avoided, and you have the monthly figures as a CSV file.

## Before You Start

- You have the `reports:read` permission.
- Each site has a [carbon region](https://www.evtivity.com/docs/csms/site-carbon-region). Sessions without one count no CO₂ avoided.

## Open the Report

1. Open **Reports** in the sidebar.
2. Open the **Sustainability** tab. It shows the last 30 days:

| Section | Description |
|---------|-------------|
| Summary cards | Total CO₂ avoided (kg or tonnes), energy delivered, total sessions, trees equivalent |
| Monthly trend chart | CO₂ avoided over time, grouped by month |
| Site breakdown table | Per-site CO₂ totals with session counts |

A line above the figures says how many sessions are left out, because their site had no carbon region when they ended. When no session of the period has a figure, the totals show `-` instead of 0.

![Sustainability tab of the Reports page](https://www.evtivity.com/screenshots/csms/sustainability.png)

## Filter the Report

Use the controls at the top of the report page:

- **Date range**: Set start and end dates to scope the report to a specific period. The date pickers enforce a valid order via `min`/`max` constraints. The API rejects a swapped range with `400 VALIDATION_ERROR` so scripted callers get a clear signal instead of an empty result.
- **Site filter**: Select a single site to view its individual impact.

Filters apply to all sections: summary cards, chart, and breakdown table.

## Export to CSV

1. Set your desired date range and site filter.
2. Click **Export CSV**.
3. The download contains monthly summary rows with CO₂ avoided, session counts, and energy delivered.

The export respects the same filters applied on the page.

## Next Steps

- [How CO₂ Avoided Is Calculated](https://www.evtivity.com/docs/csms/carbon-footprint)
- [Report Periods and Filters](https://www.evtivity.com/docs/csms/report-periods)
