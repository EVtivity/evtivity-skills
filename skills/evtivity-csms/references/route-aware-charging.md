Generated from https://www.evtivity.com/docs/csms/route-aware-charging. Do not edit.

# Route Aware Charging

Charge every fleet vehicle at a Depot by its departure time with the energy its next route needs, within the site power limits and in the cheapest hours.

Route aware charging plans the charging of fleet vehicles (buses, semi trucks, box trucks and other fleet vehicles) at a Depot site. You enter when each vehicle leaves and how much energy its next route needs. The CSMS plans power for every plugged-in vehicle so each one is ready by its departure, never above a panel, circuit or phase limit of the site. It uses the cheapest electricity hours first and spreads load to avoid peaks. When a vehicle arrives late, arrives with less charge or a charger does not follow its schedule, the plan is recalculated.

You work in three places:

- Enter the departures on the fleet page.
- Choose the **Departure Aware** strategy on the site's **Load Management** tab.
- Follow each departure on the **Fleet Readiness** tab of the Depot site and in its 3D layout.

![Fleet Readiness tab with the charging plan](https://www.evtivity.com/screenshots/csms/site-fleet-readiness-tab.png)

## In This Section

- [How Departure Planning Works](https://www.evtivity.com/docs/csms/route-aware-plan): How the CSMS plans power for the vehicles of a Depot by departure, priority and price, and what the plan cannot do.
- [Set Up Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-setup): Turn on Fleet Charging, enter the vehicle data and choose the Departure Aware strategy.
- [Enter Departures](https://www.evtivity.com/docs/csms/route-aware-departures): Enter weekly schedules and one-off departures, and see the departures a bus depot system sends.
- [Departures CSV File](https://www.evtivity.com/docs/csms/route-aware-import): The columns, limits and rules of the CSV file that imports departures.
- [Fleet Readiness](https://www.evtivity.com/docs/csms/route-aware-readiness): The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.

## Permissions

| Action | Permission |
|--------|-----------|
| View departures and schedules | `fleets:read` |
| Add, change, cancel and import departures and schedules | `fleets:write` |
| View the Fleet Readiness tab | `loadManagement:read` |
| Recalculate the plan, choose the strategy and the finish buffer | `loadManagement:write` |
| Assign a vehicle to a session | `sessions:write` |
| Set vehicle battery data | `drivers:write` |

## Data Retention

Completed and cancelled departures are kept for 365 days by default (**Vehicle Departures** in **Settings > Data Retention**). See [Data Retention](https://www.evtivity.com/docs/configuration/data-retention).

## Next Steps

- [How Departure Planning Works](https://www.evtivity.com/docs/csms/route-aware-plan): How the CSMS plans power for the vehicles of a Depot by departure, priority and price, and what the plan cannot do.
- [Set Up Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-setup): Turn on Fleet Charging, enter the vehicle data and choose the Departure Aware strategy.
- [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems): Connect a bus depot management system or ITCS to EVtivity. It sends the charging requests of its buses and gets the charging information of its depots back.
