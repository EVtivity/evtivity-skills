Generated from https://www.evtivity.com/docs/csms/nevi-compliance. Do not edit.

# NEVI Compliance

Track station uptime against federal NEVI requirements for compliance reporting.

NEVI (National Electric Vehicle Infrastructure) compliance reporting tracks station uptime against federal requirements. Access reports from the **Reports** page.

NEVI requires **97% uptime** for funded stations. The report shows the uptime of each EVSE per month, to compare with 97%.

## Before You Start

- You have the `reports:read` permission. Changes and the export also need `reports:write`.
- The stations have been connected long enough to have a status history.

## How Uptime Is Calculated

![NEVI compliance report with the uptime of each EVSE per month](https://www.evtivity.com/screenshots/csms/nevi-compliance.png)

Uptime is calculated from the connector status history of each EVSE and month. The formula:

```
uptime = (total_minutes - (outage_minutes - excluded_minutes)) / total_minutes * 100
```

Outage minutes are the time the EVSE was faulted or unavailable. Excluded minutes are taken off the outage minutes, so approved downtime does not count against the uptime. They never exceed the outage minutes.

## Exclude Approved Downtime

1. Open **Reports** > **NEVI Compliance** > **Excluded Downtime**.
2. Click **Create Downtime**.
3. Pick the station, the EVSE and the reason, and enter when the downtime started and ended.
4. Save. The report takes these minutes off the outage minutes.

You can edit or delete a period later. The reasons are:

- Utility Outage
- Vandalism
- Natural Disaster
- Scheduled Maintenance
- Vehicle Caused

## Add the NEVI Station Data

Open **Reports** > **NEVI Compliance** > **Station Data**.

Track additional station data required for NEVI reporting:

- Operator name, address, phone and email
- Installation, grid connection and yearly maintenance cost
- Type and capacity of on-site energy resources
- Program participation

## Export the EV-ChART File

1. Open **Reports** > **NEVI Compliance** > **EV-ChART Export**.
2. Choose the quarter and year.
3. Click **Generate EV-ChART**.

The Excel file covers one quarter: station data, sessions, uptime, outages and costs. Use it for the compliance submission.

## API

API endpoints are available under `/v1/nevi/` for programmatic access:

| Endpoint | Purpose |
|----------|---------|
| NEVI station data | Read and save station compliance data |
| Excluded downtime management | Add, update, and remove excluded downtime periods |

## Next Steps

- [Reports](https://www.evtivity.com/docs/csms/reports) for the other reports
- [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) to plan downtime for a site
