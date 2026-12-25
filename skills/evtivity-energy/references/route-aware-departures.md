Generated from https://www.evtivity.com/docs/csms/route-aware-departures. Do not edit.

# Enter Departures

Enter weekly schedules and one-off departures, and see the departures a bus depot system sends.

## Before You Start

- You need the `fleets:write` permission to add or change departures.
- The vehicle belongs to a driver of the fleet, and the depot is one of your sites.
- For a target in state of charge, the vehicle has its **Battery Capacity (kWh)**. See [Set Up Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-setup).

## Add a Weekly Schedule

**Weekly Schedules** lists the repeating departures.

1. Open the fleet and select the **Departures** tab.
2. Click **Add Schedule**.
3. Pick the vehicle, the depot, the days, the **Departure Time** in the depot's local time, the target and the priority.
4. Optionally limit the schedule to a date range with **Valid From** and **Valid To**.

![Fleet Departures tab](https://www.evtivity.com/screenshots/csms/fleet-departures-tab.png)

Changing a schedule changes its upcoming departures, except the ones someone changed by hand. **Delete Schedule** cancels its upcoming departures the same way.

## Add a One-Off Departure

1. On the **Departures** tab, click **Add Departure**. The departure can be 5 minutes to 30 days ahead.
2. Set the vehicle, the depot, the departure time, the target and the priority.
3. Optionally set the expected arrival: **Expected Arrival Date**, **Expected Arrival Time** and **State of Charge at Arrival (%)**, 0 to 100. The arrival must be before the departure. Leave the fields empty for none.

The plan counts the vehicle from its arrival and uses that state of charge until the vehicle reports one.

### Two Departures of One Vehicle

A vehicle can leave one depot only once at a time:

- A second departure of the vehicle at the same depot and minute is refused (`409 DEPARTURE_SAME_TIME`). Choose another time, or edit the existing departure.
- For another departure within 10 minutes, the dialog shows the time and the target of the existing one. Save only if the vehicle needs both.

## Targets

Every departure has a target of one of two kinds (**Target Type**):

- **Energy**: 0.1 to 2000 kWh from the charger.
- **State of Charge**: 1 to 100 %. It needs the vehicle's **Battery Capacity (kWh)**. This is the minimum the vehicle must reach. **Up To (%)** optionally sets a maximum between the target and 100 %: the vehicle charges further up to it when the site has power left that no other departure needs.

## The Departures List

**Departures** lists the departures of the next 7 days, each with its **State**, **Delivered** energy of the target, **Predicted Ready** time, **Reason** and **Source**.

The **State** of a departure that is still ahead is its [readiness](https://www.evtivity.com/docs/csms/route-aware-readiness#readiness-states), while the depot plans its charging. After the departure time it is **Completed**, or **Missed** with the reason: **Left without its target** or **Was not plugged in**.

Edit a departure to change its time, target, priority or expected arrival for that day only, or click **Cancel Departure** to cancel it. A completed or cancelled departure cannot change.

The **Status** filter lists **Scheduled**, **Cancelled** or **Completed** departures. Cancelled and completed departures show from the last 30 days. A cancelled departure shows why:

- **Cancelled by a person**
- **Removed by the bus depot system**
- **Ended by the bus depot system**
- **Replaced by a bus depot system request**

The **Source** of a departure is **Manual**, **Schedule**, **Import** or **Bus Depot System**. A user who may see the bus depot systems (`settings.integrations:read` and access to every site) also sees the name of the system. Other users see **Bus Depot System** only.

## Departures From a Bus Depot System

A [bus depot system](https://www.evtivity.com/docs/integrations/bus-depot-systems) sends the departures of its buses itself. They show on the same lists with the source **Bus Depot System**, and carry more data:

- **Expected arrival**: when the bus is expected to plug in and its expected state of charge, as for a departure you enter.
- **Ad hoc**: a request with no departure time. The bus charges as soon as it plugs in, earliest first.
- **Charging point**: the point the depot system expects the bus at. The bus may still plug in at another point.

While the depot system is enabled, its departures show **Managed by the bus depot system** and you cannot change or cancel them in the CSMS (`409 DEPARTURE_MANAGED_BY_DEPOT_SYSTEM`). Change them in the depot system. A departure of the depot system within 60 minutes of a departure you entered for the same bus replaces yours.

## Before You Delete a Vehicle

Deleting a vehicle also deletes its planned departures and weekly schedules. The question names how many there are. The charging sessions of the vehicle stay and keep its year, make and model.

## Next Steps

- [Departures CSV File](https://www.evtivity.com/docs/csms/route-aware-import): The columns, limits and rules of the CSV file that imports departures.
- [Fleet Readiness](https://www.evtivity.com/docs/csms/route-aware-readiness): The Fleet Readiness tab, the readiness states and reasons, and the alerts of a Depot.
- [Bus Depot Systems](https://www.evtivity.com/docs/integrations/bus-depot-systems): Connect a bus depot management system or ITCS to EVtivity. It sends the charging requests of its buses and gets the charging information of its depots back.
