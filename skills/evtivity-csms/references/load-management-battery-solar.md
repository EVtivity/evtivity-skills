Generated from https://www.evtivity.com/docs/csms/load-management-battery-solar. Do not edit.

# Battery and Solar

Add batteries and solar arrays, and report their readings from an energy management system.

## Battery and Solar

The **Battery and Solar** card lists the batteries and solar arrays of the site with their rating, **Connection Point**, **Supply** state, **Last Reading** (time, kW and state of charge) and **Credit**. A battery or solar array raises the capacity above its connection point while a fresh reading arrives.

### Add a Battery or Solar Array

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
   - **Reading Lifetime (Seconds)**: how long a reading stays fresh, 15 to 600 seconds, default 120. A lifetime of 70 seconds or less gives no credit (see [When the Credit Is Used](#when-the-credit-is-used)).
3. Save the form.

![Edit Battery or Solar form for a battery](https://www.evtivity.com/screenshots/csms/site-energy-asset-battery.png)

![Edit Battery or Solar form for a solar array](https://www.evtivity.com/screenshots/csms/site-energy-asset-solar.png)

### Where the Credit Counts

The credit counts only on the equipment above the connection point:

- At a transformer, the credit counts on that transformer only.
- At a panel, it counts on the panels and the transformer above that panel, not on the panel itself.
- **Not Connected** counts nowhere.

A credit never lifts a transformer or panel above what the equipment it feeds can carry, so the panels and circuits below keep their own limits.

### How Much It Counts

- Solar gives the larger of the output it reports and the power it says it can give, up to its inverter output (else its peak power).
- A discharging battery gives the power it says it can give (else its current output), up to the lower of its max discharge and its inverter output. It gives nothing at or below its reserve.
- A charging battery gives no credit. Its charging power counts as load at its connection point and on everything above it.
- A reading above the nameplate is capped at the nameplate.

### Supply States

| Supply | Meaning |
|---|---|
| Live | A reading measured within the reading lifetime arrived. The asset counts as reported. |
| Stale | The last reading is older than the reading lifetime. The asset counts as no supply. |
| No Data | No reading arrived. The asset counts as no supply. |

Load management fails closed: without a fresh reading, a battery or solar array counts as no supply. A battery that may charge from the grid then counts as a load at its max charge power (else its inverter output), because it may be charging at full rate. With **Readings** set to **None**, an asset never gives supply. When the CSMS cannot read the readings or the assets, it gives no credit that cycle and keeps counting known batteries that may charge from the grid as load. When a credit ends, the next cycle lowers the limits it raised before it raises any other. A limit that rests on a reading also ends at the station when the reading goes stale, even when no cycle runs: the station holds the limit computed without readings, and the higher limit only until the reading expires.

The power bar of a node with a credit shows the credit as a separate **Local Supply** segment after the grid capacity.

On a depot that plans charging by departure, only the current slot of the plan uses the live credit. Later slots use the grid capacity alone. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

**Simulated (Development and Demos)** computes readings in the CSMS: solar from the site's position and the time of day, and a battery that follows the site type. At a Depot site it discharges overnight while the buses charge and charges at midday. At other sites it discharges in the evening peak and charges at midday, and also at night when **Grid Charging** allows it. It is offered only where the API and worker run with `ENERGY_ASSETS_ALLOW_SIMULATED` on, which is off in production by default. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables#load-management).

### When the Credit Is Used

A fresh reading is not enough on its own. Load management uses the credit in a cycle only when:

- The credit can last more than one 10 second cycle. The credit limit ends 60 seconds before the reading goes stale, so a station whose clock runs behind still drops it in time. A reading lifetime of 70 seconds or less therefore gives no credit, and the form says so.
- The station can hold a second limit at stack level 2 (see [Interaction with Smart Charging](https://www.evtivity.com/docs/csms/load-management#interaction-with-smart-charging)). A station that cannot gets only the limit computed without readings.
- The station uses the Whole-Station Limit. A station on EVSE Default Limits gets no credit (see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#what-each-method-supports)).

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

The API answers 204. The reading replaces the stored one. A reading reported earlier than the stored one changes nothing, and the API answers 409 `ENERGY_ASSET_READING_OUTDATED`. The CSMS keeps the latest reading of each asset only. It answers 400 `VALIDATION_ERROR` when the asset does not take readings from the API, `reportedAt` is out of range or a value is out of range, 404 `ENERGY_ASSET_NOT_FOUND` for an asset of another site or outside the API key's sites, and 429 after 60 readings a minute per asset and API key. See [Error Codes](https://www.evtivity.com/api-reference/error-codes#load-management).

## Energy Management Systems

An energy management system (EMS) can work with EVtivity in three ways. Load management treats each one differently:

| What the EMS does | How it reaches EVtivity | What load management does with it |
|---|---|---|
| Reports battery and solar readings | `PUT /v1/sites/{siteId}/energy-assets/{assetId}/reading` with an API key (see [Reporting Readings](#reporting-readings)) | Uses the credit while the reading is fresh (see [When the Credit Is Used](#when-the-credit-is-used)) |
| Limits a station as the station's own EMS | The OCPP 2.1 station reports the limit (`NotifyChargingLimit`, source `EMS`) | Stores it as a station-reported charging profile. Local generation counts as extra load, never as credit (see [Station Local Generation](https://www.evtivity.com/docs/csms/load-management#station-local-generation)). Any other limit the station applies itself, and it charges at the lowest of all its limits |
| Sends grid control commands to stations | The OCPP 2.1 command routes of the API (see [Grid Control Commands](https://www.evtivity.com/docs/csms/smart-charging#grid-control-commands)) | Does not read them back. They do not change the capacity load management shares |

EVtivity does not connect to an EMS directly, for example over Modbus, SunSpec or OpenADR. The EMS calls the EVtivity API, or the station talks to its own EMS.
