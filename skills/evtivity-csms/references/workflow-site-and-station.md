# Create a site and a station

Part of the evtivity-csms skill, hand-written. The safety rules and API basics of `SKILL.md` apply. Paths are relative to the skill directory.

1. Sites > Create Site. Enter name and address, optionally coordinates, contact info and hours.
2. On the site: set the carbon region (CO2 tracking), the Electricity Rates periods (cost and profit), and the Pricing tab.
3. Stations > Create Station. The station ID must equal the identity the charger uses on its OCPP connection. Pick OCPP 1.6, 2.0.1 or 2.1, site, vendor, model and security profile. Add EVSEs and connectors with power ratings.
4. Configure the charger with the OCPP URL shown on the station Details tab (and the password for Basic Auth profiles).

```bash
curl -s "$EVTIVITY_API/v1/sites" "${auth[@]}" -d '{"name":"Main Garage","address":"1 Main St","city":"Austin","timezone":"America/Chicago"}'
curl -s "$EVTIVITY_API/v1/stations" "${auth[@]}" \
  -d '{"stationId":"CS-001","ocppProtocol":"ocpp2.1","siteId":"<site id>","securityProfile":1,"password":"<16-40 chars>"}'
```

Confirm: the station list shows the station online after the charger connects. On OCPP 1.6, each connector is EVSE N with connector N (`CONNECTOR_ID_MISMATCH` otherwise). Set a max power on every connector, else load management cannot cap it (**Max power unknown**).
