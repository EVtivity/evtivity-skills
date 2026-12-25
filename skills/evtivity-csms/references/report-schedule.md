Generated from https://www.evtivity.com/docs/csms/report-schedule. Do not edit.

# Schedule a Report

Send a report by email every day, week or month, run a schedule right away, and see why nobody got an email.

At the end the CSMS builds a report every day, week or month and emails it to the people you name.

## Before You Start

- You have the `reports:read` and `reports:write` permissions, and the permission the report type needs. See [Reports](https://www.evtivity.com/docs/csms/reports).
- A mail server is set up in **Settings** > **Notification**. Without one, the CSMS still builds the report, but sends no email.

## Create a Schedule

1. Click **Reports** in the sidebar and select the **Schedules** tab.
2. Click **Create Schedule**.
3. Enter a **Report Name**, and pick the **Report Type** and the **Format**.
4. Pick the **Frequency**: daily, weekly or monthly. A weekly schedule takes a **Day of Week**, a monthly one a **Day of Month** from 1 to 28.
5. Check the **Report Period**. It starts on **Previous Day**, **Previous Week** or **Previous Month**, by the frequency. See [Report Period](https://www.evtivity.com/docs/csms/report-periods#report-period).
6. Enter the **Recipient Emails**, separated by commas.
7. Save the schedule.

A run starts at 6:00 AM in the company time zone.

Example: a monthly schedule on day 1 with **Previous Month** sends the October report on November 1 at 6:00 AM. With **Custom**, every run covers the same dates.

## What You'll See

Each schedule shows its frequency with the weekday or the day of the month, its **Report Period**, **Recipient Emails**, **Next Run** and **Last Run**. **Disable** stops the runs, **Enable** starts them again. While a schedule is disabled, **Next Run** shows **None while disabled**.

You see only schedules of report types you may generate yourself. The recipients get the report as an attachment, each in their own language.

![Schedules tab with the next and last run of each schedule](https://www.evtivity.com/screenshots/csms/reports-schedules-tab.png)

## Run a Schedule Right Away

Click **Run Now** on the schedule. The CSMS builds the report and emails it to the recipients of the schedule as soon as it is ready. You find it on the **Generated Reports** tab too. It covers only what both you and the user who created the schedule may see. The next scheduled run stays as it is.

A message says when nobody gets the email. The report is then made for you only:

| Message | What to do |
|---|---|
| The user who created the schedule no longer has an active account | Create the schedule again |
| The user who created the schedule may no longer see this report | Create the schedule again |
| No mail server is set up | Set up the mail server in **Settings** > **Notification** |
| The schedule has no recipients | Click **Edit Schedule** and enter **Recipient Emails** |

A scheduled run follows the same rule. It covers what the user who created the schedule may see at that time. When that user loses the permission for the report type, the schedule skips its runs.

## Next Steps

- [Report Periods and Filters](https://www.evtivity.com/docs/csms/report-periods)
- [Report Columns](https://www.evtivity.com/docs/csms/report-columns)
- [Notification Settings](https://www.evtivity.com/docs/csms/settings-notifications)
