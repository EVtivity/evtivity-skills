Generated from https://www.evtivity.com/docs/csms/route-aware-readiness. Do not edit.

# Fleet Readiness

The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.

## The Fleet Readiness Tab

The **Fleet Readiness** tab shows on Depot sites. It lists the departures from 2 hours ago to 48 hours ahead and the stations their vehicles charge at, in the depot's local time, with a count per state.

The **Charging Plan** chart shows the planned power of each vehicle over the next 24 hours against the **Site Capacity** line. Shaded periods have a higher electricity price than the rest of the day. **Recalculate** plans the site again within a few seconds (`loadManagement:write`).

Each departure shows its **Source**, as on the **Departures** tab. The **Scheduled** and **Cancelled** buttons switch the list. **Cancelled** lists the departures cancelled in the last 7 days or for the next 48 hours, each with why it was cancelled, without readiness. An ad hoc request shows no departure time and charges as soon as its bus plugs in. A departure with a maximum state of charge counts as ready once it reaches its minimum.

While planning is off (**Fleet Charging** is off, or the site does not use the **Departure Aware** strategy), the tab lists the departures and names what turns planning on. It leaves out the chart, the states and **Recalculate**.

## Readiness States

| State | Meaning |
|-------|---------|
| Ready | The vehicle has the energy it needs. |
| On Track | The plan meets the target before the finish buffer starts. |
| At Risk | The plan meets the target only inside the finish buffer, a higher priority vehicle takes the power it needs, the charger draws more than its limit, the station is offline, or the vehicle is not plugged in and plugging it in now would no longer meet the target with the buffer. |
| Cannot Meet | The vehicle cannot reach its target by its departure, even with all the power of its path to itself at its maximum power. |
| Waiting For Vehicle | The vehicle is not plugged in yet, and plugging it in now would still meet the target with the buffer. |

## Reasons

| Reason | Meaning |
|--------|---------|
| Site Capacity | A panel, circuit or phase limit leaves too little power. |
| Not Plugged In | The vehicle is not charging at the depot. |
| Late Arrival | The vehicle plugged in too late for its target. |
| Station Not Following | The charger draws more than its limit. The CSMS lowers the station limit at once and plans around its measured draw. |
| Station Offline | The station lost its connection. Its last limit stays reserved for it. |
| Vehicle Power | The vehicle's maximum charge power is too low for its target. |
| Unknown State of Charge | The target is a state of charge, but the vehicle reports none. The plan assumes it arrived empty. |

When a departure passes, it completes as met, short, or without a vehicle when no session charged for it.

## Assign a Vehicle to a Session

The CSMS matches a charging session to a vehicle in this order:

1. The vehicle id the charger reports ([Autocharge](https://www.evtivity.com/docs/csms/autocharge) or a captured VIN, EVCCID or MAC address).
2. An RFID card linked to the vehicle (`vehicleId` of the token in the API).
3. The driver's only vehicle.

A session with a vehicle that has a departure at the site charges for the earliest such departure.

A session without a match shows under **Sessions Without a Vehicle** and shares power equally. Click **Assign Vehicle** and pick a vehicle of the session's driver, or of a driver of a fleet that holds the station. Only the vehicle changes, never the driver or the billing. Assigning needs the `sessions:write` permission.

## 3D Layout

In the 3D [layout](https://www.evtivity.com/docs/csms/site-layout) of a Depot, each parked vehicle with a departure carries a label with its departure time and readiness, colored by state. The label shows, for example, the time it is ready, or how many kWh it will be short. The station popup adds the **Departure**, **Target**, **Delivered**, **Predicted Ready** and **Reason** rows. While planning is off, the label shows the departure time only and the popup leaves out **Predicted Ready** and **Reason**.

![Depot in 3D with departure labels](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-departures.png)

## Notifications

The **Fleet Departure Alerts** group on the [Notifications](https://www.evtivity.com/docs/csms/notifications) page holds two events:

- **Departure at Risk**: a departure turns At Risk or Cannot Meet. Sent once per departure: a departure that returns to On Track and turns at risk again sends no second notice.
- **Departure Missed**: a departure completes short or without a vehicle. Sent once per departure.

They go to active users with the `fleets:read` permission and access to the depot site. Edit the email and SMS templates on the Notifications page. These events are always on.
