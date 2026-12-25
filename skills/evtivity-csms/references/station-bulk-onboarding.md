Generated from https://www.evtivity.com/docs/setup/station-bulk-onboarding. Do not edit.

# Add Stations by API or CSV

Create station records through the REST API, or import many stations at once from a CSV file.

Use the REST API to create one station from your own software. Use the CSV import to add many stations with their sites, EVSEs and connectors.

## Before You Start

- For the REST API: an access token or API key with the `stations:write` permission.
- For the CSV import: the `sites:write` and `stations:write` permissions.
- The identifier, OCPP version and security profile of each station. See [Station Onboarding](https://www.evtivity.com/docs/setup/station-onboarding).

## REST API

```bash
POST /v1/stations
Authorization: Bearer <operator-jwt-or-api-key>
Content-Type: application/json

{
  "stationId": "CS-001",
  "ocppProtocol": "ocpp1.6",
  "securityProfile": 1,
  "model": "DCFC-150",
  "siteId": "sit_abc123"
}
```

Returns 201 with the new station's id and record. The station is created without EVSEs. Use the CSV import or **Create EVSE** to define them. Returns 409 `STATION_ID_EXISTS` if the `stationId` is already taken. A station ID has 1 to 128 letters, digits and `* - _ = : + | @ .`, without spaces. The API and the CSV import refuse any other new station ID.

## CSV Bulk Import

For onboarding many stations at once:

1. Download the template: `GET /v1/sites/export/template` (or the **Download Template** button on the Sites page).
2. Fill the CSV with one row per connector (sites, stations, EVSEs, and connectors are denormalized into one sheet).
3. Upload via the **Import CSV** button on the Sites page, or `POST /v1/sites/import` with parsed rows.

The importer matches existing rows by `(siteName, stationId, evseId, connectorId)` and either creates or updates as needed (controlled by an `updateExisting` flag). A row that fails validation is skipped and listed in the errors of the result. The other rows are imported.

## Next Steps

- [Set the credentials](https://www.evtivity.com/docs/setup/station-onboarding#step-2-set-the-stations-credentials) of each new station and point it at the CSMS.
- [Approve or Reject a Station](https://www.evtivity.com/docs/setup/station-approval) when the station waits in `pending`.
