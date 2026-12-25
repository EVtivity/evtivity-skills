Generated from https://www.evtivity.com/docs/csms/route-aware-import. Do not edit.

# Departures CSV File

The columns, limits and rules of the CSV file that imports departures.

Click **Import CSV** on the **Departures** tab to import departures from a file your scheduling system exports. Importing needs the `fleets:write` permission.

## Columns

The file has a header row and these columns:

| Column | Content |
|--------|---------|
| `vehicle` | License plate, VIN or vehicle ID |
| `site` | Site name or ID |
| `departure` | ISO time with an offset, or `YYYY-MM-DD HH:MM` in the depot's local time |
| `energy_kwh` or `soc_percent` | The target: energy in kWh, or state of charge in percent |
| `priority` | Optional, 1 to 10 |
| `arrival` | Optional, the expected arrival, in the formats of `departure`. It must be before the departure. |
| `arrival_soc_percent` | Optional, the state of charge at arrival, 0 to 100 |

```bash
vehicle,site,departure,energy_kwh,priority,arrival,arrival_soc_percent
NGF-101,Northgate Fleet Depot,2026-11-02 05:30,220,5,2026-11-01 21:40,35
NGF-102,Northgate Fleet Depot,2026-11-02T06:15:00-08:00,180,8,,
```

## Import Rules

- The file holds at most 2000 rows and 512 KB.
- A row that matches a manual or imported departure of the same vehicle within 10 minutes updates it, so you can import the same file again.
- The result lists the created, updated, unchanged and refused rows. A refused row names its row number, the field and the reason (missing, not found, matches more than one, not valid, the vehicle already leaves at this time).
