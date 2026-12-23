Generated from https://www.evtivity.com/docs/csms/nevi-compliance. Do not edit.

# NEVI Compliance

Track station uptime against federal NEVI requirements for compliance reporting.

## Overview

NEVI (National Electric Vehicle Infrastructure) compliance reporting tracks station uptime against federal requirements. Access reports from the **Reports** page.

NEVI requires **97% uptime** for funded stations. The report shows the uptime of each EVSE per month, to compare with 97%.

![NEVI compliance report](https://www.evtivity.com/screenshots/csms/nevi-compliance.png)

## Features

### Per-Station Uptime

Uptime is calculated from the connector status history of each EVSE and month. The formula:

```
uptime = (total_minutes - (outage_minutes - excluded_minutes)) / total_minutes * 100
```

Outage minutes are the time the EVSE was faulted or unavailable. Excluded minutes are taken off the outage minutes, so approved downtime does not count against the uptime. They never exceed the outage minutes.

### Excluded Downtime

Open **Reports** > **NEVI Compliance** > **Excluded Downtime**.

Operators can manage excluded downtime periods for each station. The reasons are:

- Utility Outage
- Vandalism
- Natural Disaster
- Scheduled Maintenance
- Vehicle Caused

### NEVI Station Data

Open **Reports** > **NEVI Compliance** > **Station Data**.

Track additional station data required for NEVI reporting:

- Operator name, address, phone and email
- Installation, grid connection and yearly maintenance cost
- Type and capacity of on-site energy resources
- Program participation

### Export

Export reports for compliance submission. Open **Reports** > **NEVI Compliance** > **EV-ChART Export**, choose the quarter and year, and click **Generate EV-ChART**. The Excel file covers one quarter: station data, sessions, uptime, outages and costs. You need `reports:read` and `reports:write`.

## API

API endpoints are available under `/v1/nevi/` for programmatic access:

| Endpoint | Purpose |
|----------|---------|
| NEVI station data | Read and save station compliance data |
| Excluded downtime management | Add, update, and remove excluded downtime periods |
