Generated from https://www.evtivity.com/docs/csms/route-aware-setup. Do not edit.

# Set Up Route Aware Charging

Turn on Fleet Charging, enter the vehicle data and choose the Departure Aware strategy.

## Before You Start

- You need the `settings.system:write`, `drivers:write` and `loadManagement:write` permissions, and access to every site for the setting.
- The site has the type Depot, with load management set up. See [Set Up Load Management](https://www.evtivity.com/docs/csms/load-management-setup).
- The drivers of the vehicles belong to the fleet. See [Fleets](https://www.evtivity.com/docs/csms/fleets).

## Step 1: Turn on Fleet Charging

1. Open **Settings** > **Integrations & Features** and select the **Fleet** tab.
2. Turn on **Fleet Charging**: "Plans depot charging by each vehicle's departure at sites that use the Departure Aware strategy." It is off by default.

While it is off, you can already enter vehicle data, schedules and departures. The **Departures** tab, the **Fleet Readiness** tab and the 3D layout list them, but nothing is planned and no charging profile is sent.

Turning it off asks for confirmation: depot plans stop, the charging profiles they sent are cleared, and Departure Aware sites share power equally. Departures stay stored.

![Fleet Charging setting](https://www.evtivity.com/screenshots/csms/settings-fleet-charging.png)

## Step 2: Set Vehicle Battery Data

On the driver's **Vehicles** tab, open the vehicle (or click **Create Vehicle**) and set:

- **Battery Capacity (kWh)**: the usable battery size, 1 to 2000 kWh. Needed only for departures with a state of charge target.
- **Max Charge Power (kW)**: the highest power the vehicle accepts, 1 to 3750 kW. Empty means the charger maximum.
- **Preconditioning Power (kW)**: the power in kW the vehicle draws to heat or cool itself before it leaves, 0.5 to 500 kW. Empty reserves nothing.
- **Preconditioning Window (Minutes)**: how long before the departure preconditioning starts, 5 to 240 minutes, 30 by default.

The plan reserves the preconditioning power in the window when a [bus depot system](https://www.evtivity.com/docs/integrations/bus-depot-requests#preconditioning) asks for preconditioning.

A fleet vehicle is a vehicle of a driver of the fleet.

## Step 3: Choose the Departure Aware Strategy

1. On the Depot site's **Load Management** tab, select the **Departure Aware** strategy. The strategy shows only while **Fleet Charging** is on.
2. Set the **Finish Buffer (Minutes)**, 0 to 180.

Panels, circuits and unmanaged loads set the limits as for every load managed site.

![Load Management with the Departure Aware strategy](https://www.evtivity.com/screenshots/csms/site-load-management-departure-aware.png)

Sessions without a departure at the site each take an equal share of the power. See [Sessions Without a Departure](https://www.evtivity.com/docs/csms/route-aware-plan#sessions-without-a-departure).

## Next Steps

- [Enter Departures](https://www.evtivity.com/docs/csms/route-aware-departures): Enter weekly schedules and one-off departures, and see the departures a bus depot system sends.
- [Fleet Readiness](https://www.evtivity.com/docs/csms/route-aware-readiness): The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.
- [Electricity Rates](https://www.evtivity.com/docs/csms/site-electricity-rates): Record what you pay for electricity at a site, so EVtivity can work out cost and profit.
