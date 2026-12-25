Generated from https://www.evtivity.com/docs/csms/route-aware-plan. Do not edit.

# How Departure Planning Works

How the CSMS plans power for the vehicles of a Depot by departure, priority and price, and what the plan cannot do.

These four terms describe the plan of a Depot:

- **Departure**: one time a vehicle must leave the depot, with the energy it needs by then. A departure belongs to a vehicle, not to a charger, so the vehicle may plug in at any charger of the depot.
- **Weekly schedule**: a repeating departure, for example Monday to Friday at 05:30 with 220 kWh. Each schedule creates the departures of the coming week.
- **Plan**: the planned power of every vehicle at the site in 15-minute periods, computed together for the next departures (up to 48 hours ahead).
- **Finish buffer**: the minutes before each departure the plan tries to keep free, so a vehicle is ready early. 30 minutes by default.

## Order of the Plan

The plan runs inside the [Load Management](https://www.evtivity.com/docs/csms/load-management) control loop of the site:

1. Vehicles are planned by priority (1 lowest to 10 highest, 5 by default), highest first. When power is short, the lowest priority vehicle gets less first.
2. Within one priority, the vehicles that can still reach their target in time come first, earliest departure first. A vehicle that cannot reach its target gets the power that is left. It never makes a vehicle of the same priority miss a departure that could be met. See [When Power Is Short](#when-power-is-short).
3. Each vehicle charges in the cheapest periods of the site's [electricity rates](https://www.evtivity.com/docs/csms/site-electricity-rates) before its departure. Among periods with the same price, the least loaded periods are used first, which keeps the site peak low. Without electricity rates, every period costs the same and only the departures and the peak decide.
4. Load management sends each station the power of the current 15-minute period of the plan as part of its own limit.
5. The station limit that load management sends (`ChargingStationMaxProfile`) stays in force as the safety ceiling. A charger that refuses its limit is counted at its full rating.
6. Every 10 seconds the CSMS measures the actual power and energy of each session. Each of these leads to a new plan:
   - A session is behind its plan.
   - A battery takes less power near full.
   - A charger draws more than its limit.
   - A station goes offline.
   - A session starts or ends.
   - A departure changes.

A plan that cannot meet every departure never exceeds a limit: vehicles get less energy, never more power.

## When Power Is Short

When the site cannot meet every departure of one priority, the plan meets the departures it can and gives the rest of the power to the others:

- The vehicles that can be met charge later, when this frees power now. They still reach their target before their finish buffer starts, as far as possible.
- The vehicles that cannot reach their target get all the power that leaves. They depart with less energy, and show **Cannot Meet** or **At Risk**.
- A vehicle that charges goes on charging, at least at the minimum power of its charger. It stops for a cheaper hour, when it has what it needs, or when a departure that can be met needs the power.

Example: a depot has 60 kW, the finish buffer is 0 and both buses have the same priority. Bus A leaves in 1 hour and needs 90 kWh. Bus B leaves in 2 hours and needs 100 kWh, at most 50 kW. Bus A cannot get 90 kWh in 1 hour, because 60 kW gives 60 kWh. Bus B can be met only with 50 kW in both hours. So the plan gives bus B 50 kW and bus A the 10 kW that are left. Bus A leaves with 10 kWh more. With a higher priority for bus A, bus A gets the power first and bus B misses its target.

A higher **Priority** always comes first, also when that vehicle cannot reach its target. Give a vehicle a higher priority only when its departure matters more than the others.

## A Small Rest

A charger has a minimum power, for example 6 A on AC. When the energy a vehicle still needs is less than the minimum gives in one 15-minute period, the plan charges it at the minimum for one period. The vehicle then gets slightly more than its target.

Example: a bus still needs 0.5 kWh and its charger gives at least 4.14 kW. One period gives 1.04 kWh, so the bus gets about 0.5 kWh more than its target.

## Sessions Without a Departure

Vehicles without a departure at the depot share the power equally, up to an equal share for each. The plan keeps their share free in every period. A vehicle with a departure can therefore start earlier, or show **At Risk**, while many other vehicles are plugged in. A full vehicle that stays plugged in keeps its share too, so unplug it when power is short.

## Limits

- Targets are energy from the charger. Charger-measured energy includes charging losses, so the battery receives somewhat less than the target.
- Many chargers and vehicles report no state of charge. Enter targets in kWh when your vehicles do not report it. A state of charge target without a reading assumes the vehicle arrived empty.
- A charger may not follow its schedule exactly. The CSMS measures every 10 seconds and recalculates the plan, and the station limit keeps the site within its breaker limits.
- The station limit stays the safety ceiling. No departure value raises any power above a panel, circuit or phase limit.
- Vehicles not yet plugged in get no power reserved. They show Waiting For Vehicle or At Risk until they plug in.
- Roaming sessions at a depot have no departure. They count as [Sessions Without a Departure](#sessions-without-a-departure).

## Next Steps

- [Set Up Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-setup): Turn on Fleet Charging, enter the vehicle data and choose the Departure Aware strategy.
- [Fleet Readiness](https://www.evtivity.com/docs/csms/route-aware-readiness): The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.
- [Load Management Control Loop](https://www.evtivity.com/docs/csms/load-management-control-loop): How load management works out the limit of each station every 10 seconds, and when it sends it.
