Generated from https://www.evtivity.com/docs/csms/nevi-compliance. Do not edit.

# NEVI Compliance

Track station uptime against federal NEVI requirements for compliance reporting.

NEVI (National Electric Vehicle Infrastructure) compliance reporting tracks station uptime against federal requirements. Access reports from the **Reports** page.

NEVI requires **97% uptime** for funded stations. The report shows the uptime of each EVSE per month, to compare with 97%.

## Before You Start

- You have the `reports:read` permission. Changes and the export also need `reports:write`.
- The stations have been connected long enough to have a status history.

## How Uptime Is Calculated

![NEVI Compliance tab with the EV-ChART export and the date outages are known from](https://www.evtivity.com/screenshots/csms/nevi-compliance.png)

Uptime is calculated from the connector status history of each EVSE and month. The formula:

```
uptime = (total_minutes - (outage_minutes - excluded_minutes)) / total_minutes * 100
```

Outage minutes are the time the EVSE was down: at least one of its connectors was faulted or unavailable, and none of its connectors worked. A fault that the station reports for itself as a whole counts for every EVSE. Excluded minutes are taken off the outage minutes, so approved downtime does not count against the uptime. They never exceed the outage minutes.

Example: a month of 30 days has 43,200 minutes. An EVSE was down for 1,500 minutes, of which 300 were a utility outage you excluded. Its uptime is (43,200 - (1,500 - 300)) / 43,200 x 100 = 97.2%.

Only known time counts:

| Month | What the **Uptime** sheet shows |
|---|---|
| Before the EVSE had its first status or session | `Not in Service` |
| The month the EVSE was put into service | Uptime from that day on |
| Began before the outages of the EVSE are known | `Not Recorded` |
| The running month | Uptime so far |
| Has not begun | Empty |

The CSMS keeps outages for 13 months. The export section says from which date outages are known. Export each quarter within that time.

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

The Excel file covers one quarter: station data, sessions, uptime, outages and costs. The **Outage** sheet lists every outage of the quarter with its own start and end, also one that began before the quarter. Use the file for the compliance submission.

Before you generate the file, the section says when no station data is entered yet. The sheets that need it then hold their headers only.

## API

API endpoints are available under `/v1/nevi/` for programmatic access:

| Endpoint | Purpose |
|----------|---------|
| NEVI station data | Read and save station compliance data |
| Excluded downtime management | Add, update, and remove excluded downtime periods |

`PUT /v1/nevi/station-data/{stationId}` saves the fields you send. A field you leave out keeps its stored value, and `null` clears it. An unknown field answers 400 `VALIDATION_ERROR`.

## Next Steps

- [Reports](https://www.evtivity.com/docs/csms/reports) for the other reports
- [Maintenance Mode](https://www.evtivity.com/docs/csms/maintenance) to plan downtime for a site
