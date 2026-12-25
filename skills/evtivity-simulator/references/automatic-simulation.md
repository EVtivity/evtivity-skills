Generated from https://www.evtivity.com/docs/simulator/automatic-simulation. Do not edit.

# Automatic Simulation

Keep simulated cars charging on the simulated stations of one site.

The **Automatic Simulation** card keeps simulated cars charging on the simulated stations of one site, for example to test or show load management. It runs in standby and chaos mode.

## Before You Start

The card shows in the **Live View** tab of the site's [Load Management](https://www.evtivity.com/docs/csms/load-management-monitor#live-view) tab when:

- You have the `stations:write`, `loadManagement:write` and `drivers:read` permissions.
- The site has at least one enabled simulated station. See [Managing Simulated Stations](https://www.evtivity.com/docs/simulator/stations).

A run starts only on a site that has simulated stations only and is not published to roaming partners, while at least one of its stations is online. Blocked stations do not count.

## Start a Run

1. Open the site, then its **Load Management** tab, then the **Live View** tab.
2. Pick the **Driver** whose RFID cards the simulated cars use. The driver needs at least one usable RFID card.
3. Enter **Cars at Once**: how many simulated cars charge at the same time. The least is 1. The most is the number of EVSEs of the site's simulated stations, or the number of the driver's usable RFID cards when that is lower.
4. Pick the **Run Length**: 15 minutes, 30 minutes, 1 hour, 2 hours (the default), 4 hours, 8 hours or 24 hours.
5. Click **Start Simulation**.

While the run lasts, the card shows how many cars charge and until when. One run at a time can run at a site.

![Live View tab with a running Automatic Simulation and two stations](https://www.evtivity.com/screenshots/csms/site-load-management-live-view.png)

## What the Simulated Cars Do

- A car plugs in on a free EVSE (its station online and every connector Available). 5 to 30 seconds later it starts charging with an RFID card.
- It charges for a random 5 to 30 minutes, stops, and unplugs 10 to 60 seconds later. Then a new car takes a free EVSE.
- The cars use the RFID cards of the driver you picked.
- Sessions are priced with the site's tariffs, and are free when the site has none.
- A site with a real station cannot run a simulation.
- Chaos mode sends nothing to the stations a run drives.
- After a simulator restart, the sessions on the stations of a running run continue as its cars.

## Stop a Run

Click **Stop Simulation** and confirm. No new car starts, and the cars that charge are stopped and unplugged. The same happens when the run length ends.

## When a Run Cannot Start

The card names the reason and **Start Simulation** stays off:

- No simulated station of the site is online. Start the simulator, then try again.
- The site has a real station.
- The site is published to roaming partners.
- The driver has no usable RFID card.
- The payment provider takes real payments. A run starts only with no payment provider, the simulated provider, a Stripe test key or the Adyen test environment. When the payment provider switches to real payments during a run, the simulator stops the run's cars.

The API refuses a start with 409 `SITE_SIMULATION_UNAVAILABLE`. Its `details.reason` is one of:

- `no_simulator_stations`
- `real_stations`
- `roaming_published`
- `simulator_offline`
- `live_payments`
- `no_driver_cards`
- `too_many_cars`

It answers 409 `SITE_SIMULATION_RUNNING` while a run already runs at the site. The routes are `GET /v1/sites/{siteId}/simulation`, `POST /v1/sites/{siteId}/simulation` and `POST /v1/sites/{siteId}/simulation/stop`. See [Error Codes](https://www.evtivity.com/api-reference/error-codes#load-management).

## Next Steps

- [Monitor load management](https://www.evtivity.com/docs/csms/load-management-monitor) while the simulated cars charge
- [Simulated Meter Values](https://www.evtivity.com/docs/simulator/meter-values) for how much power a simulated car draws
