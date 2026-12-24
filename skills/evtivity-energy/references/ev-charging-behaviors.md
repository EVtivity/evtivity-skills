Generated from https://www.evtivity.com/docs/basics/ev-charging-behaviors. Do not edit.

# EV Charging Behaviors

Vehicle-specific quirks that surface in OCPP states. When a station reports SuspendedEV, prolonged EVConnected, or unusual stop reasons, the cause is usually on the vehicle side.

This guide is an operator's reference for the most common vehicle behaviors that show up on the CSMS as unexpected OCPP states. The charging station and the CSMS are passive observers in many of these cases. The EV itself drives the decision (battery temperature, SoC limit, scheduled timers, BMS faults). Knowing how each major brand behaves helps you decide whether a `SuspendedEV` is a real problem or just a sleeping car.

## How EV Behaviors Surface in OCPP

Most vehicle-side decisions show up in one of these forms:

| What the driver sees on the car | What the station reports |
|---|---|
| Scheduled charging timer is waiting | `SuspendedEV` (2.1 chargingState) / `SuspendedEV` connector status (1.6) |
| Battery reached the configured SoC limit (e.g. 80%) | Clean `Ended` with `stoppedReason: SOCLimitReached` or natural taper to zero current then `SuspendedEV` |
| Battery too cold to accept charge | `SuspendedEV` until preconditioning warms the pack |
| Station scaled power below the EV's minimum acceptance | `SuspendedEV` and (some EVs) the EV refuses to resume even when power returns |
| Driver pressed unlock / unplug | `Ended` with `stoppedReason: EVDisconnected` |
| EV reports a fault (12V dead, BMS error, isolation fault) | `SuspendedEV` followed by `Faulted`, or no `Authorize` at all |

The CSMS distinguishes `SuspendedEV` (vehicle declined power) from `SuspendedEVSE` (station declined power, e.g. load management). Almost everything in this guide is `SuspendedEV`, vehicle-driven.

## In This Section

- [Charging Behaviors by Car Brand](https://www.evtivity.com/docs/basics/ev-behaviors-by-brand): How Tesla, Hyundai, Kia, Nissan, Ford, VW, Audi and Porsche cars behave while they charge, and what the station reports.

## Common Scenarios by Symptom

| Symptom | Most likely cause | Operator action |
|---|---|---|
| Connector in `SuspendedEV` for hours, no fault | EV scheduled charging timer is waiting | None. It will start at the scheduled time. Confirm with the driver. |
| Charging stopped within seconds of start, won't resume | Limit below the vehicle's minimum (6 A per phase on AC) | Unplug + replug to restart. |
| Long `Preparing` / `Occupied` with no `Authorize` | EV-side fault (12V battery, BMS, isolation) | Suggest driver check vehicle warning lights. |
| Charging starts at high power then drops repeatedly | Older Leaf rapidgate, or thermal throttling on DC fast charger | Vehicle-side; no CSMS action. |
| `SuspendedEV` only on cold mornings | Battery preconditioning not active | Suggest driver use nav routing to fast charger to trigger preconditioning. |
| Energy delivered tapers off above 80% SoC | The battery takes less power as it fills | Normal, most visible on DC fast chargers. |

## Diagnostic Checklist

When a driver reports a session that "didn't work" but the station logs show `SuspendedEV`, walk through:

1. Is the EV reporting itself as charging or waiting? (Driver checks the in-car charge screen.)
2. Is there a scheduled timer set in the car or the manufacturer's app?
3. What was the offered current/power at the time of the suspend? If it was under 6 A per phase on AC, the vehicle's minimum is the likely cause.
4. What's the ambient temperature? If under 0 °C / 32 °F and the car wasn't preconditioned, the slow start is normal.
5. Is the 12V auxiliary battery healthy? (Leaf-specific; ask if any dashboard warnings.)

## Next Steps

- [Stations](https://www.evtivity.com/docs/csms/stations) for the full connector status enum and `chargingState` mapping.
- [Charging Session Lifecycle](https://www.evtivity.com/docs/basics/station-lifecycle) for the OCPP 1.6 vs 2.1 state machines.
- [Load Management](https://www.evtivity.com/docs/csms/load-management) for how EVtivity shares power between stations.
