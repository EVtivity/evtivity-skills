Generated from https://www.evtivity.com/docs/csms/route-aware-readiness. Do not edit.

# Fleet Readiness

The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.

## The Fleet Readiness Tab

The **Fleet Readiness** tab shows on Depot sites. It lists the departures from 2 hours ago to 48 hours ahead and the stations their vehicles charge at, in the depot's local time, with a count per state. Departures that left in the last 2 hours show **Completed** or **Missed**.

The **Charging Plan** chart shows the planned power of each vehicle over the next 24 hours against the **Site Capacity** line. Shaded periods have a higher electricity price than the rest of the day. **Recalculate** plans the site again within a few seconds (`loadManagement:write`).

Each departure shows its state and reason beside the vehicle, its **Priority**, its **Delivered** energy with the time it was last measured, and its **Source**, as on the **Departures** tab. The **Scheduled** and **Cancelled** buttons switch the list. **Cancelled** lists the departures cancelled in the last 7 days or for the next 48 hours, each with why it was cancelled, without readiness. An ad hoc request shows no departure time and charges as soon as its bus plugs in. A departure with a maximum state of charge counts as ready once it reaches its minimum. **Predicted Ready** shows when the vehicle reaches its target. With a maximum state of charge, it also shows when the vehicle gets there, for example "Reaches 90% at 5:30 AM".

While planning is off (**Fleet Charging** is off, or the site does not use the **Departure Aware** strategy), the tab lists the departures and names what turns planning on. It leaves out the chart, the states and **Recalculate**.

## Readiness States

| State | Meaning |
|-------|---------|
| Ready | The vehicle has the energy it needs. |
| On Track | The plan meets the target before the finish buffer starts. |
| At Risk | The plan meets the target only inside the finish buffer, other vehicles take the power it needs, the charger draws more than its limit, the station is offline, or the vehicle is not plugged in and plugging it in now would no longer meet the target with the buffer. |
| Cannot Meet | The vehicle cannot reach its target by its departure, even with all the power of its path to itself at its maximum power. |
| Waiting For Vehicle | The vehicle is not plugged in yet, and plugging it in now would still meet the target with the buffer. |

## Reasons

| Reason | Meaning |
|--------|---------|
| Site Capacity | A panel, circuit or phase limit leaves too little power. |
| Not Plugged In | The vehicle is not charging at the depot. |
| Late Arrival | The vehicle plugged in too late for its target. |
| Station Not Following | The charger draws more than its limit. The CSMS lowers the station limit at once and plans around its measured draw. |
| Profile Rejected | The station refused its limit. It counts at its full rating until it accepts one. |
| Station Offline | The station lost its connection. Its last limit stays reserved for it. |
| Vehicle Power | The vehicle's maximum charge power is too low for its target. |
| Unknown State of Charge | The target is a state of charge, but the vehicle reports none. The plan assumes it arrived empty. |

When a departure passes, it is **Completed** when the vehicle reached its target. Otherwise it is **Missed**:

| Shown | Meaning |
|--------|---------|
| Left without its target | The vehicle charged, but got less energy than its target. |
| Was not plugged in | No session charged for the departure. |

A state of charge target of a vehicle that never reported its state of charge cannot be checked. Such a departure shows **Unknown State of Charge** and is never missed. An ad hoc request has no departure to miss.

## Assign a Vehicle to a Session

The CSMS matches a charging session to a vehicle in this order:

1. The vehicle id the charger reports ([Autocharge](https://www.evtivity.com/docs/csms/autocharge) or a captured VIN, EVCCID or MAC address).
2. An RFID card linked to the vehicle (`vehicleId` of the token in the API).
3. The driver's only vehicle.

A session with a vehicle that has a departure at the site charges for the earliest such departure.

A session without a match shows under **Sessions Without a Vehicle** and takes an equal share of the power, while vehicles with a departure wait. The top of the tab says how many there are. Click **Assign Vehicle** and pick a vehicle. The list holds the vehicles of the session's driver, and those with a departure at this site whose driver shares a fleet with that driver. For a session without a driver, it holds the vehicles with a departure whose driver is in a fleet of the station. Only the vehicle changes, never the driver or the billing. Assigning needs the `sessions:write` permission.

## 3D Layout

In the 3D [layout](https://www.evtivity.com/docs/csms/site-layout) of a Depot, each parked vehicle with a departure carries a label with its departure time and readiness, colored by state. The label shows, for example, the time it is ready, or how many kWh it will be short. The station popup adds the **Departure**, **Target**, **Delivered**, **Predicted Ready** and **Reason** rows. While planning is off, the label shows the departure time only and the popup leaves out **Predicted Ready** and **Reason**.

![Depot in 3D with departure labels](https://www.evtivity.com/screenshots/csms/site-layout-3d-fleet-depot-departures.png)

## Notifications

The **Fleet Departure Alerts** group on the [Notifications](https://www.evtivity.com/docs/csms/notifications) page holds two events:

- **Departure at Risk**: a departure turns At Risk or Cannot Meet. The notice names the departure time in the depot's time zone and the missing energy. Sent once per departure: a departure that returns to On Track and turns at risk again sends no second notice.
- **Departure Missed**: a departure turns **Missed**. Sent once per departure.

They go to active users with the `fleets:read` permission and access to the depot site, except Finance Managers. Edit the email and SMS templates on the Notifications page. These events are always on.
