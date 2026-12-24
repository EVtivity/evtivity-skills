Generated from https://www.evtivity.com/docs/csms/smart-charging-schedules. Do not edit.

# How Charging Schedules Take Effect

Choose between scheduling in the car and a charging profile, and know what each does to a session.

Smart charging in EVtivity uses OCPP `SetChargingProfile` to enforce time-of-day power limits on connected stations. Profiles do not start charging on their own. They constrain the energy a station is allowed to deliver during an active session. To make a session honor a profile, either the EV or the operator has to start the session first.

## How a Charging Schedule Actually Takes Effect

A charging profile by itself does nothing. It is a power ceiling that applies during an active session. There are two paths a session uses to honor a schedule, and the right path depends on whether you are running residential or fleet operations.

### Path A: EV-Side Scheduling (Most Common for Residential)

Most modern EVs have a built-in charging scheduler. The driver sets a time window in the car or the OEM app (Tesla, BMW, VW, Ford, etc.).

What happens:

1. Driver plugs in any time of day.
2. Authorization happens immediately (RFID, RemoteStart, or auto-start).
3. The session starts. The car holds back energy until its programmed time.
4. Connector status reads `SuspendedEV` while the car waits.
5. At the scheduled time, the car wakes up and starts drawing power. Status flips to `Charging`.

EVtivity does nothing during the wait beyond keeping the session open. No profile is needed for this path. The schedule lives entirely in the EV.

If you want to nudge drivers toward off-peak charging without forcing it, pair this with **time-of-use pricing** (different `$/kWh` rates per time block). Drivers see the cost difference in their session receipt and adjust their EV scheduler accordingly.

### Path B: Charging Profile Gates the Energy (Operator-Controlled)

This is what the Smart Charging feature does. Use it when the operator decides the schedule, not the driver.

What happens:

1. Operator pushes a `TxDefaultProfile` to the station with a schedule like 0A from 03:00 to 23:00, 32A from 23:00 to 03:00.
2. Driver plugs in any time of day.
3. Authorization happens immediately, the session opens.
4. If it is currently within a 0A window, the station enters `SuspendedEVSE` (paused by the station, not the EV).
5. At 23:00 the schedule allows 32A, the station resumes delivering, status flips to `Charging`.
6. At 03:00 the schedule drops to 0A again, station returns to `SuspendedEVSE`.
7. The session stays open the whole time, even while paused.

Caveats for Path B:

- **Time charges apply, idle fees do not.** The session is open, so a tariff that charges per minute charges the suspended time. Idle fees accrue only while the EV pauses charging itself, never while the station holds it in `SuspendedEVSE`.
- **EV may sleep.** Many cars go to sleep after 10 to 30 minutes of inactivity and stop responding to wake-up signals. Some never restart charging when the limit lifts. Tesla and recent VW MEB platforms handle this fine. Older cars often do not.
- **Station idle timeout.** Some stations have an internal "no energy for N minutes, end transaction" rule. Check the station manual before relying on long suspended windows.

### Path C: CSMS-Driven Scheduled Remote Start (Advanced)

EVtivity itself could start a transaction at a scheduled time without the EV or the driver doing anything. That needs a CSMS-side cron job sending `RequestStartTransaction` at the scheduled time. The cable still has to be physically connected when the command fires; the station ends the start attempt otherwise. This is not built into EVtivity today. Open a request if you need it.

## Choosing the Right Approach

| Scenario | Recommended path |
|---|---|
| Residential / single-driver | Path A (EV scheduler) plus optional time-of-use pricing |
| Fleet site, operator-enforced window | Path B (Smart Charging profile) |
| Demand response, hard cap from utility | Path B with `ChargingStationMaxProfile` at high stack level. Not for stations under load management. |
| Test or emergency block | Push the seeded `Test: Block All Charging (2.1)` / `(1.6)` template (0W constant, stack level 7). Not for stations under load management. |

## Next Steps

- [Charging Profile Templates](https://www.evtivity.com/docs/csms/smart-charging-templates): Create a charging profile template, push it to the matching stations and check the result.
- [Charging Profiles of a Station](https://www.evtivity.com/docs/csms/smart-charging-stations): See, push, clear and refresh the charging profiles of one station.
- [Charging Profile Concepts](https://www.evtivity.com/docs/csms/smart-charging-profiles): What the purposes, schedule kinds and stack levels of a charging profile mean, and how profiles combine on a station.
