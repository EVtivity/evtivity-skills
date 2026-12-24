Generated from https://www.evtivity.com/docs/integrations/bus-depot-requests. Do not edit.

# Bus Depot Charging Requests

What a charging request of a bus depot system can hold, how EVtivity plans it and why it refuses one.

## Identifiers

The depot system names depots, stations, points and buses with the identifiers EVtivity uses:

| Item | Identifier | Example |
|------|-----------|---------|
| Depot | The site ID | `sit_northgate01` |
| Charging station | The OCPP ID of the station | `NGF-CS-01` |
| Charging point | `<OCPP ID>/<EVSE ID>`. For an OCPP 1.6 station, the connector ID takes the place of the EVSE ID. | `NGF-CS-01/2` |
| Vehicle | The VIN | `EVTNGF00000000101` |

The depot system page lists the identifiers of its depots, stations, points and buses. **Export CSV** gives the same list as a file for your vendor. A bus without a battery capacity is listed as such, because its requests are refused.

## Charging Requests

### Departures

A request with a departure time becomes a departure of the bus at the depot. It carries:

- **Minimum state of charge**: the bus must reach it by the departure. The planner meets it first.
- **Maximum state of charge**: the bus may charge further up to it when the site has power left that no other departure needs.
- **Expected arrival**: when the bus is expected to plug in, and its expected state of charge. The planner uses the expected state of charge until the bus reports its own.
- **Charging point**: when the request names one, the departure expects the bus there. The bus may still plug in at another point of the depot.
- **Priority**: the depot system's priority, turned into the EVtivity priority of 1 to 10.

A request of the depot system for a departure within 60 minutes of a departure the operators entered for the same bus replaces the operators' departure.

### Ad Hoc Requests

The depot system can mark a request as ad hoc. An ad hoc request has no departure time. The bus charges as soon as it plugs in, earliest first, with no finish buffer. The request ends when its session ends, or 24 hours after it was sent when no bus charged for it.

### Terminate

A Terminate request stops the charging of a bus that already charges. EVtivity holds the session at 0 kW and cancels the departure. The charging session itself stays open until the bus unplugs.

### Preconditioning

A request can ask for preconditioning: heating or cooling the bus while it is still plugged in, so the battery is not used for it.

- Automatic preconditioning starts before the departure. The window is the bus's preconditioning window, or the start the request names.
- Manual preconditioning names the start and the power of the climate system and of the other systems.

The plan reserves the bus's preconditioning power in the window, so the charging power and the preconditioning power together stay inside the site limits. OCPP 2.1 stations with the balancing mode **Separate Limit per EVSE** on the Whole-Station Limit get a preconditioning request in the charging limit of the session for that window. Preconditioning needs per-EVSE balancing: a station on **Station Shares One Limit** or on EVSE Default Limits gets its limit without it (see [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods#what-each-method-supports)). OCPP 2.0.1 and 1.6 stations get their limit without it. The preconditioning status an OCPP 2.1 station reports goes back to the depot system. Set the power and the window on the vehicle. See [Set Vehicle Battery Data](https://www.evtivity.com/docs/csms/route-aware-setup#step-2-set-vehicle-battery-data).

## Refused Requests

EVtivity confirms every message it can read. A request it cannot apply is refused. The other requests of the list still apply. The depot system page lists the refused requests of the last list, with the reason:

| Reason | Meaning |
|--------|---------|
| Vehicle not found at its depots | No bus with this VIN charges at the depots of this system. A bus that exists but belongs to no fleet at these depots shows the same reason. |
| Vehicle is not a bus | The vehicle's body type is not bus. Plan it in the CSMS. |
| Charging point not found | The charging point is not at a depot of this system. |
| Charging session not found | The charging process is not at a depot of this system. |
| State of charge out of range | A state of charge is below 0 or above 100 %. |
| Minimum state of charge above the maximum | The minimum state of charge is above the maximum. |
| No departure time | The request is not ad hoc and has no departure time. |
| Departure time in the past | The departure was more than 5 minutes ago. |
| Departure more than 7 days ahead | The departure is more than 7 days ahead. |
| Arrival after the departure | The expected arrival is after the departure. |
| Vehicle planned by another bus depot system | Another depot system holds an open request for this bus. |
| Bus has no battery capacity set | The bus has no battery capacity, which a state of charge target needs. |
| Preconditioning window not valid | The preconditioning starts after it ends. |
| Request ID used twice in the list | Two requests of the list share one ID. |
| An identifier longer than 255 characters | The request, vehicle, charging point or process ID has more than 255 characters. Only this request is refused. |
| List longer than 2000 requests | The list holds more than 2000 requests. The whole list is refused and nothing changes. |

The active users with the `fleets:read` permission and access to the depot get a notice when requests are refused, at most once an hour per depot system. The depot system page always lists every refused request. Edit its email and SMS templates on the [Notifications](https://www.evtivity.com/docs/csms/notifications) page. A request that applies later leaves the list.

## Departures in the CSMS

Departures of a depot system show on the fleet's **Departures** tab and the depot's **Fleet Readiness** tab with the source **Bus Depot System**. Users who may see the depot systems (`settings.integrations:read` and access to every site) also see its name. While the depot system is enabled, the departures show **Managed by the bus depot system** and the CSMS cannot change or cancel them: the change answers `409 DEPARTURE_MANAGED_BY_DEPOT_SYSTEM`. Change them in the depot system, or disable the depot system first. Deleting a depot system turns its scheduled departures into departures the operators own.
