Generated from https://www.evtivity.com/docs/csms/load-management-battery-setup. Do not edit.

# Add a Battery or Solar Array

Add a battery or solar array to a site and send its readings through the API.

## Before You Start

- You need the `loadManagement:write` permission.
- The transformer or panel it connects to exists. See [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup).

## Fill In the Form

1. On the **Load Management** tab, open the **Battery and Solar** tab and click **Add Battery or Solar**.
2. Enter:
   - **Type**: **Battery** or **Solar**
   - **Name**
   - For a battery: **Energy Capacity (kWh)**, **Max Discharge (kW)** and **Max Charge (kW)**
   - For solar: **Peak Power (kWp)**
   - For solar at a Parking Lot, with `sites:write`: **Row**, the lot row its carport covers in the site layout
   - **Inverter Output (kW)**: the AC nameplate output. No credit is ever above it.
   - **Phases**
   - **Connection Point**: a transformer, a panel, or **Not Connected**
   - For a battery: **Grid Charging** (**Never Charges from the Grid** or **May Charge from the Grid**) and **Reserve (%)**, default 10
   - **Readings**: **None**, **Sent by an EMS or Gateway (API)**, or **Simulated (Development and Demos)**
   - **Reading Lifetime (Seconds)**: how long a reading stays fresh, 15 to 600 seconds, default 120. A lifetime of 70 seconds or less gives no credit (see [When the Credit Is Used](https://www.evtivity.com/docs/csms/load-management-battery-solar#when-the-credit-is-used)).
3. Save the form.

The CSMS refuses two combinations and names the reason at the field:

- A connected battery that may charge from the grid needs **Max Charge (kW)** or **Inverter Output (kW)** (`ENERGY_ASSET_CHARGE_POWER_REQUIRED`).
- A three-phase battery or solar array connects only to a three-phase panel or transformer (`ENERGY_ASSET_NEEDS_THREE_PHASES`).

The panel or transformer then stays three-phase. When you change its **Phases** to single-phase, its form refuses it with the same message. First connect the battery or solar array to another panel or transformer, or set it to **Not Connected**.

![Edit Battery or Solar form for a battery](https://www.evtivity.com/screenshots/csms/site-energy-asset-battery.png)

A solar array has fewer fields:

![Edit Battery or Solar form for a solar array](https://www.evtivity.com/screenshots/csms/site-energy-asset-solar.png)

## Reporting Readings

An energy management system (EMS), battery management system or gateway sends the readings of a battery or solar array with an API key:

1. Set the asset's **Readings** to **Sent by an EMS or Gateway (API)**.
2. Create an API key with the `loadManagement:write` permission. See [API Keys](https://www.evtivity.com/docs/configuration/authentication#api-keys).
3. Send each reading to `PUT /v1/sites/{siteId}/energy-assets/{assetId}/reading`, more often than the reading lifetime, and at most once a second.

```bash
curl -X PUT "https://api.example.com/v1/sites/sit_abc123/energy-assets/ena_def456/reading" \
  -H "Authorization: Bearer $EVTIVITY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reportedAt":"2026-11-04T14:05:00Z","powerKw":42.5,"availableKw":60,"socPercent":78}'
```

| Field | Required | Values |
|---|---|---|
| `reportedAt` | Yes | When the asset measured the values (ISO 8601). Not more than 30 seconds in the future and not older than the reading lifetime. A time later than the arrival is stored as the arrival time. The reading lifetime counts from the earlier of the two. |
| `powerKw` | Yes | AC power in kW, -100,000 to 100,000: positive for output or discharge, negative while a battery charges. |
| `availableKw` | No | Power in kW the asset controller says it can give now, 0 to 100,000, or null when unknown. |
| `socPercent` | No | Battery state of charge, 0 to 100, or null when unknown. |

The API answers 204. The reading replaces the stored one. A reading reported earlier than the stored one changes nothing, and the API answers 409 `ENERGY_ASSET_READING_OUTDATED`. The CSMS keeps the latest reading of each asset only. It answers 400 `VALIDATION_ERROR` when the asset does not take readings from the API, `reportedAt` is out of range or a value is out of range. It answers 404 `ENERGY_ASSET_NOT_FOUND` for an asset of another site or outside the API key's sites. It answers 429 after 60 readings a minute per asset and API key. See [Error Codes](https://www.evtivity.com/api-reference/error-codes#load-management).

## Next Steps

- [Battery and Solar](https://www.evtivity.com/docs/csms/load-management-battery-solar): How a battery or solar array raises the power a site can share, and when its credit counts.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
