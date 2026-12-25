Generated from https://www.evtivity.com/docs/csms/report-periods. Do not edit.

# Report Periods and Filters

Every report period and the site, station and driver filters of a report.

A report covers a period you choose, and filters narrow it to a site, a station or a driver.

## Report Period

The **Generate** tab and the schedule form have a **Report Period** select. On the **Generate** tab, **Custom** is the default. It uses the dates you enter, or all time without dates. A new schedule starts with the last full day, week or month, by its frequency. Every other period sets the dates itself, so the date inputs hide:

| Period | Covers |
|--------|--------|
| Previous Day | Yesterday |
| Previous Week | The full week before the current one |
| Previous Month | The calendar month before the current one |
| Previous Quarter | The calendar quarter before the current one |
| Previous Year | January 1 to December 31 of last year |
| Week to Date | The start of this week to today |
| Month to Date | The first of this month to today |
| Year to Date | January 1 of this year to today |
| Last 7 Days | The 7 whole days before today, today left out |
| Last 30 Days | The 30 whole days before today, today left out |
| Custom | The dates you enter |

- The period is resolved to days in the company timezone (Settings > Company Info > Timezone). A week starts on the day set in Settings > Company Info > Week Start (Monday by default).
- **Week to Date**, **Month to Date** and **Year to Date** end today when you run a report by hand (the Generate tab or Run Now). A scheduled run covers whole days only and ends them yesterday: it covers the period that holds yesterday, so a scheduled **Month to Date** run on the first of a month covers the whole month before.
- A schedule resolves its period at the time the run was due, so a run that starts late or is retried covers the same days as an on-time run. Run Now and the Generate tab resolve it when you click.
- An end date before the start date is refused.
- A schedule with **Custom** covers the same dates on every run.
- A schedule of the monthly frequency on day 1 with **Previous Month** sends last month's report on the first of every month.
- The report shows the covered days in its **Period** line, and the file name carries them: `energy-report-2026-11-01-to-2026-11-30.csv`. A report with only a start or end day is named `<report>-from-<day>` or `<report>-until-<day>`.
- The scheduled email names the period in each recipient's language, such as Previous month followed by its first and last day, in a **Period** row and in the subject.
- NEVI Compliance reports keep their quarter and year and take only **Custom**.
- The API takes the period as `reportPeriod` on report generation and on schedules. It refuses fixed dates together with any period other than Custom.

## Site, Station and Driver Filters

The **Generate** tab and the schedule form offer the same filters. A filter left on **All** covers everything you have access to.

| Filter | Reports |
|---|---|
| **Site** | Revenue, Utilization, Energy, Station Health, Sessions, Sustainability, Driver Activity and Tariff Usage |
| **Station** | The same reports. With a site selected, the list shows only the stations of that site. |
| **Driver** | Sessions and Driver Activity |

- The **Driver** filter needs `drivers:read`. Without it, the filter does not show.
- You can combine the filters. For example, **Sessions** with a site and a driver lists the sessions of that driver at that site.
- A session counts at the site where it happened, also after its station moved to another site. Station Health and the per-station table of Utilization use the site the station is at now.
- A schedule with a driver runs with the access of its owner. When the owner loses `drivers:read`, the schedule skips its runs until the owner has it again.
- The API takes the filters as `siteId`, `stationId` and `driverId`. It refuses `driverId` on any other report type.
