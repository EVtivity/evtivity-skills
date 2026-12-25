Generated from https://www.evtivity.com/docs/csms/load-management-battery-solar. Do not edit.

# Battery and Solar

How a battery or solar array raises the power a site can share, and when its credit counts.

The **Battery and Solar** card lists the batteries and solar arrays of the site. Each row shows the rating, **Connection Point**, **Supply** state, **Last Reading** (time, kW and state of charge) and **Credit**. A battery or solar array raises the capacity above its connection point while a fresh reading arrives.

![Battery and Solar tab with a battery and a solar array, their supply state and last reading](https://www.evtivity.com/screenshots/csms/site-load-management-battery-solar.png)

## Where the Credit Counts

The credit counts only on the equipment above the connection point:

- At a transformer, the credit counts on that transformer only.
- At a panel, it counts on the panels and the transformer above that panel, not on the panel itself.
- **Not Connected** counts nowhere.
- At a top-level panel without a linked transformer, the credit counts nowhere, because nothing is above the panel. The asset then says "This credit counts nowhere". Connect it at a transformer or at a sub-panel.

A credit never lifts a transformer or panel above what the equipment it feeds can carry, so the panels and circuits below keep their own limits.

## How Much It Counts

- Solar gives the larger of the output it reports and the power it says it can give, up to its inverter output (else its peak power).
- A discharging battery gives the power it says it can give (else its current output), up to the lower of its max discharge and its inverter output. It gives nothing at or below its reserve.
- A charging battery gives no credit. Its charging power counts as load at its connection point and on everything above it.
- A reading above the nameplate is capped at the nameplate.

## Supply States

| Supply | Meaning |
|---|---|
| Live | A reading measured within the reading lifetime arrived. The asset counts as reported. |
| Stale | The last reading is older than the reading lifetime. The asset counts as no supply. |
| No Data | No reading arrived. The asset counts as no supply. |

Load management fails closed: without a fresh reading, a battery or solar array counts as no supply. A battery that may charge from the grid then counts as a load at its max charge power (else its inverter output), because it may be charging at full rate. With **Readings** set to **None**, an asset never gives supply. When the CSMS cannot read the readings or the assets, it gives no credit that cycle and keeps counting known batteries that may charge from the grid as load. When a credit ends, the next cycle lowers the limits it raised before it raises any other. A limit that rests on a reading also ends at the station when the reading goes stale, even when no cycle runs: the station holds the limit computed without readings, and the higher limit only until the reading expires.

The power bar of a node with a credit shows the credit as a separate **Local Supply** segment after the grid capacity.

On a depot that plans charging by departure, only the current slot of the plan uses the live credit. Later slots use the grid capacity alone. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

## When the Credit Is Used

A fresh reading is not enough on its own. Load management uses the credit in a cycle only when:

- The credit can last more than one 10 second cycle. The credit limit ends 60 seconds before the reading goes stale, so a station whose clock runs behind still drops it in time. A reading lifetime of 70 seconds or less therefore gives no credit, and the form says so.
- The station can hold a second limit at stack level 2 (see [Interaction with Smart Charging](https://www.evtivity.com/docs/csms/load-management-profiles)). A station that cannot gets only the limit computed without readings.
- The station uses the Whole-Station Limit. A station on EVSE Default Limits gets no credit (see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#what-each-method-supports)).

## Simulated Readings

**Simulated (Development and Demos)** computes readings in the CSMS: solar from the site's position and the time of day, and a battery that follows the site type. At a Depot site it discharges overnight while the buses charge and charges at midday. At other sites it discharges in the evening peak and charges at midday, and also at night when **Grid Charging** allows it. The asset shows **Simulated now** beside such a reading. A simulated solar array needs its peak power and the latitude and longitude of the site. Without them it counts as no supply. Simulated readings are offered only where the API and worker run with `ENERGY_ASSETS_ALLOW_SIMULATED` on, which is off in production by default. See [Environment Variables](https://www.evtivity.com/docs/configuration/environment-variables#load-management).

## Energy Management Systems

An energy management system (EMS) can work with EVtivity in three ways. Load management treats each one differently:

| What the EMS does | How it reaches EVtivity | What load management does with it |
|---|---|---|
| Reports battery and solar readings | `PUT /v1/sites/{siteId}/energy-assets/{assetId}/reading` with an API key (see [Reporting Readings](https://www.evtivity.com/docs/csms/load-management-battery-setup#reporting-readings)) | Uses the credit while the reading is fresh (see [When the Credit Is Used](#when-the-credit-is-used)) |
| Limits a station as the station's own EMS | The OCPP 2.1 station reports the limit (`NotifyChargingLimit`, source `EMS`) | Stores it as a station-reported charging profile. Local generation counts as extra load, never as credit (see [Station Local Generation](https://www.evtivity.com/docs/csms/load-management-control-loop#station-local-generation)). Any other limit the station applies itself, and it charges at the lowest of all its limits |
| Sends grid control commands to stations | The OCPP 2.1 command routes of the API (see [Grid Control Commands](https://www.evtivity.com/docs/csms/smart-charging-grid-control)) | Does not read them back. They do not change the capacity load management shares |

EVtivity does not connect to an EMS directly, for example over Modbus, SunSpec or OpenADR. The EMS calls the EVtivity API, or the station talks to its own EMS.

## Next Steps

- [Add a Battery or Solar Array](https://www.evtivity.com/docs/csms/load-management-battery-setup): Add a battery or solar array to a site and send its readings through the API.
- [Monitor Load Management](https://www.evtivity.com/docs/csms/load-management-monitor): What each tab of the Load Management tab shows, from the tree and the live view to the allocation chart and the log.
- [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging): Charge every fleet vehicle at a Depot by its departure time with the energy its next route needs, within the site power limits and in the cheapest hours.
