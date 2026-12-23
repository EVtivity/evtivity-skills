Generated from https://www.evtivity.com/docs/csms/reports. Do not edit.

# Reports

Generate financial, energy, and sustainability reports and finance exports of invoices and payments, with carbon footprint tracking and revenue split by tax.

## Overview

The Reports page generates financial, energy, and compliance reports, schedules recurring sends, and lists past runs. It also includes a sustainability report that tracks the environmental impact of your charging network.

The Reports page needs the `reports:read` permission. Generating, scheduling, and deleting reports need `reports:write`. Some report types need another permission on top, as noted below.

![Reports page](https://www.evtivity.com/screenshots/csms/reports.png)

## Report Types

The **Generate** tab builds a report as CSV, PDF, or Excel (XLSX) for a report period or a date range and an optional site, station or driver. The **Generated Reports** tab lists past runs, and the **Schedules** tab sends a report by email daily, weekly, or monthly. The **History** tab lists schedule changes and the reports generated, downloaded, and deleted, with who did it. Report types: Revenue, Utilization, Energy, Station Health, Sessions, Sustainability, Driver Activity, Tariff Usage, and NEVI Compliance, and the [finance exports](#finance-exports): Invoices, Outstanding Invoices, Invoice Revenue, Invoice Tax, Invoice PDFs, Received Payments, and Refunds.

![Reports History tab](https://www.evtivity.com/screenshots/csms/reports-history-tab.png)

### Report Period

The **Generate** tab and the schedule form have a **Report Period** select. **Custom** (the default) uses the dates you enter, or all time without dates. Every other period sets the dates itself, so the date inputs hide:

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
- A schedule of the monthly frequency on day 1 with **Previous Month** sends last month's report on the first of every month.
- The report shows the covered days in its **Period** line, and the file name carries them: `energy-report-2026-11-01-to-2026-11-30.csv`. A report with only a start or end day is named `<report>-from-<day>` or `<report>-until-<day>`.
- The scheduled email names the period in each recipient's language, such as Previous month followed by its first and last day, in a **Period** row and in the subject.
- NEVI Compliance reports keep their quarter and year and take only **Custom**.
- The API takes the period as `reportPeriod` on report generation and on schedules. It refuses fixed dates together with any period other than Custom.

### Site, Station and Driver Filters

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

### Money Columns

A report is in the interface language of the user who generates it. Scheduled emails use each recipient's language.

Money columns carry the currency code in the header, for example `Revenue (incl. tax, EUR)`. In CSV files the values are plain decimals (`1234.50`, no currency symbol or grouping), and in XLSX files they are number cells with two decimals, so spreadsheets can sum them. PDF reports format amounts with the currency.

### Revenue Report

The Revenue report has a **By Day** and a **By Site** table with these columns:

| Column | Value |
|--------|-------|
| Revenue (incl. tax) | Amounts charged, as the [dashboard](https://www.evtivity.com/docs/csms/dashboard) defines revenue |
| Tax | Tax contained in revenue |
| Revenue (excl. tax) | Revenue minus tax, from the net amount and tax each session stores with its cost |
| Electricity Cost | Wholesale electricity cost from the site rate periods |
| Profit | Revenue (excl. tax) minus electricity cost |
| Sessions | Billed sessions |

The By Site table adds **Energy (kWh)**, and a **Payments** table totals payments by status. The PDF summary lists the same totals.

### Sessions Report

One row per session, with **Cost (incl. tax)** (the final cost, or the running cost while the session is active), **Cost Final** (`yes` once the session has its final cost), **Net**, **Tax**, **Tax Rate (%)**, **Refunded**, and **Currency**. Net and tax are the split stored with the session's cost. Each session's amounts are in its own currency. After the station, the CSV and Excel files list **Unit**, **EVSE**, **Connector**, and **Connector Type**, empty when unknown. After the site, they list **Pricing Group** and **Tariff**: every tariff the session used, in the order it used them, and their pricing groups.

### Driver Activity Report

**Total Spend (incl. tax)** per driver uses the revenue definition: final costs minus refunds.

### Tariff Usage Report

One row per pricing group and tariff, for the sessions that started in the period: **Sessions**, **Energy (kWh)**, **Charging Time (h)**, **Charged (incl. tax)**, and **Currency**. A session that switched tariffs during charging counts in each tariff it used, with the energy, time, and amount of its part on that tariff. A reservation fee counts in the session's first tariff. **Charged** counts ended sessions only, before refunds, and each currency has its own rows. Sessions without a tariff show as **No Tariff**. Generating the report needs the Pricing read permission, and the **Charged** and **Currency** columns need the Payments read permission.

## Finance Exports

The finance exports give your accounting staff the invoice and payment data of a period as plain lists to load into their accounting software. They follow the [Finance](https://www.evtivity.com/docs/csms/finance) pages. Pick them on the **Generate** tab like any other report type.

| Report Type | Contents | Needs | Formats | Filters |
|---|---|---|---|---|
| Invoices | Every invoice and credit note with its payment state, paid and outstanding amounts, and payment method | `invoices:read` | CSV, XLSX | Period Applies To, Invoice Status, Recipient Type, Payment Method |
| Outstanding Invoices | Invoices with money outstanding now, by due date, with the days past due | `invoices:read` | CSV, XLSX | Period Applies To, Recipient Type, Payment Method |
| Invoice Revenue | Net, tax, and gross invoiced, credited, and received per month or billing period, with a total row | `invoices:read` | CSV, XLSX | Group By |
| Invoice Tax | Net, tax, and gross per tax rate, credit notes subtracted, with a total row | `invoices:read` | CSV, XLSX | Period Applies To, Recipient Type |
| Invoice PDFs | A ZIP of the PDFs of the issued invoices and credit notes the filters select | `invoices:read` | ZIP | Period Applies To, Invoice Status, Recipient Type, Payment Method |
| Received Payments | Every recorded payment of the period with its assigned, unassigned, and refunded amounts and the invoices it pays | `payments:read` | CSV, XLSX | Payment Method |
| Refunds | Credit card refunds and refunds recorded on payments, oldest first | `payments:read` | CSV, XLSX | Refund Source |

Filters:

- **Period Applies To** - **Issue Date** (default) matches invoices issued in the report period. **Billing Period** matches fleet and fleet member invoices whose billing period overlaps it.
- **Group By** - **Month** or **Billing Period**. Without dates, Invoice Revenue covers the 12 months up to this month, and at most 60 months.
- **Payment Method** - invoices with an assigned payment of that method, or payments of that method.
- **Refund Source** - **Payment Provider** or **Recorded**.

Rules:

- Finance exports need access to every site. A user restricted to some sites does not see them.
- The lists show each row in its own currency without totals. Invoice Revenue and Invoice Tax count the company currency only.
- Invoice PDFs holds at most 2000 invoices and 100 MB of PDF data. Choose a shorter period when the filters select more. It cannot be scheduled, because the file is too large for email.
- A [Finance Manager](https://www.evtivity.com/docs/csms/finance#finance-manager-role) sees only the finance exports. Station and session reports and NEVI Compliance are not offered to it.
- The Invoices page **Export CSV** button queues an Invoices report with the page filters. See [Export the list](https://www.evtivity.com/docs/csms/invoices#export-the-list).

## Sustainability Report

The sustainability report calculates CO₂ avoided per session by comparing EV charging against gasoline vehicle emissions, accounting for regional grid carbon intensity. This is the **Sustainability** tab. The **Sustainability** report type on the **Generate** tab calculates differently: it applies the factors of [Settings > Sustainability](https://www.evtivity.com/docs/csms/settings#sustainability) to every session, so its figures differ.

## Carbon Footprint Tracking

Every completed charging session calculates CO₂ avoided using the formula:

```bash
energyKwh = energyDeliveredWh / 1000
gasolineCo2Kg = energyKwh * 0.46
gridCo2Kg = energyKwh * gridCarbonIntensityKgPerKwh
co2AvoidedKg = max(0, gasolineCo2Kg - gridCo2Kg)
```

The constant `0.46 kg CO₂/kWh` represents the gasoline vehicle baseline (EPA estimate). The grid carbon intensity varies by region and is looked up from the site's assigned carbon region.

The result is clamped at zero. When the grid carbon intensity exceeds the gasoline baseline (true for several fossil-heavy grids such as India, Indonesia, Mongolia, and parts of Australia and China) the raw difference is negative; storing or summing a negative "CO₂ avoided" would corrupt dashboard totals and the trees-equivalent computation, so the system records zero instead. Operators in those regions will see no CO₂-avoided credit until grid intensity drops below the baseline.

Trees equivalent is calculated as `co2AvoidedKg / 21.77` (EPA estimate of kg CO₂ absorbed per tree per year).

## Assign a Carbon Region to a Site

Before carbon tracking works, each site needs a carbon region assignment.

1. Open the site and click its **Carbon Region** tab.
2. Find the **Carbon Region** dropdown.
3. Select a region from the list. Regions are grouped by country and include:
   - 27 EPA eGRID US subregions (e.g., CAMX, RFCW, SRSO)
   - 33 Ember country-level factors (e.g., Germany, France, United Kingdom)
4. Save. All future sessions at this site will use the selected region's carbon intensity.

To clear a region assignment, select the empty option and save.

## View the Sustainability Report

1. Open **Reports** in the sidebar.
2. Open the **Sustainability** tab. It shows the last 30 days:

| Section | Description |
|---------|-------------|
| Summary cards | Total CO₂ avoided (kg or tonnes), energy delivered, total sessions, trees equivalent |
| Monthly trend chart | CO₂ avoided over time, grouped by month |
| Site breakdown table | Per-site CO₂ totals with session counts |

![Sustainability report](https://www.evtivity.com/screenshots/csms/sustainability.png)

## Filter the Report

Use the controls at the top of the report page:

- **Date range**: Set start and end dates to scope the report to a specific period. The date pickers enforce a valid order via `min`/`max` constraints; the API rejects a swapped range with `400 VALIDATION_ERROR` so scripted callers get a clear signal instead of an empty result.
- **Site filter**: Select a single site to view its individual impact.

Filters apply to all sections: summary cards, chart, and breakdown table.

## Export to CSV

1. Set your desired date range and site filter.
2. Click **Export CSV**.
3. The download contains monthly summary rows with CO₂ avoided, session counts, and energy delivered.

The export respects the same filters applied on the page.

## Where Carbon Data Appears

CO₂ avoided values appear throughout the CSMS:

| Location | Display |
|----------|---------|
| Dashboard | **CO₂ Avoided** card |
| Sessions table | CO₂ Avoided column (right-aligned, green text) |
| Session detail | CO₂ row with Leaf icon |
| Sustainability report | Full breakdown with charts and tables |

Sessions without a carbon region assignment show `--` in the CO₂ column. When a site references a carbon region code that no factor row exists for (a typo, or a factor deleted out-of-band), the projection skips the calculation and emits a warning log with the session, station, and region code so operators can spot and correct the assignment.
