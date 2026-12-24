Generated from https://www.evtivity.com/docs/csms/report-columns. Do not edit.

# Report Columns

The columns of the revenue, sessions, driver activity and tariff usage reports, and how each amount is counted.

This page lists the columns of the reports with amounts, and says how each amount is counted.

## Money Columns

A report is in the interface language of the user who generates it. Scheduled emails use each recipient's language.

Money columns carry the currency code in the header, for example `Revenue (incl. tax, EUR)`. In CSV files the values are plain decimals (`1234.50`, no currency symbol or grouping), and in XLSX files they are number cells with two decimals, so spreadsheets can sum them. PDF reports format amounts with the currency.

## Revenue Report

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

## Sessions Report

One row per session, with **Cost (incl. tax)** (the final cost, or the running cost while the session is active), **Cost Final** (`yes` once the session has its final cost), **Net**, **Tax**, **Tax Rate (%)**, **Refunded**, and **Currency**. Net and tax are the split stored with the session's cost. Each session's amounts are in its own currency. After the station, the CSV and Excel files list **Unit**, **EVSE**, **Connector**, and **Connector Type**, empty when unknown. After the site, they list **Pricing Group** and **Tariff**: every tariff the session used, in the order it used them, and their pricing groups.

## Driver Activity Report

**Total Spend (incl. tax)** per driver uses the revenue definition: final costs minus refunds.

## Tariff Usage Report

One row per pricing group and tariff, for the sessions that started in the period: **Sessions**, **Energy (kWh)**, **Charging Time (h)**, **Charged (incl. tax)**, and **Currency**. A session that switched tariffs during charging counts in each tariff it used, with the energy, time, and amount of its part on that tariff. A reservation fee counts in the session's first tariff. **Charged** counts ended sessions only, before refunds, and each currency has its own rows. Sessions without a tariff show as **No Tariff**. Generating the report needs the Pricing read permission, and the **Charged** and **Currency** columns need the Payments read permission.
