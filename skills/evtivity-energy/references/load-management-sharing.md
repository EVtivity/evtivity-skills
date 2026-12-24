Generated from https://www.evtivity.com/docs/csms/load-management-sharing. Do not edit.

# How Load Management Shares Power

How load management splits the power between the charging cars, and the floor no charging car goes below.

This page explains how load management decides the limit of each car. [Pausing and Resuming Cars](https://www.evtivity.com/docs/csms/load-management-pausing) explains why a car can be paused, resumed or stopped. The same rules apply to every strategy and every [limit method](https://www.evtivity.com/docs/csms/load-management-limit-methods).

Start with [How Load Management Works](https://www.evtivity.com/docs/csms/load-management-how-it-works) for a plain overview of the limits it protects, the loop it runs and the rules it follows.

Load management checks every circuit, panel, transformer and unit fuse of the site. This page calls each of them a limit point. It recalculates every 10 seconds, and within seconds after a session starts or ends.

## The 6 A Floor

An AC car gets 0 A or at least 6 A per phase, never a limit in between. Below 6 A the pilot signal offers the car no charging current, so the car stops or reports a fault. 6 A is the lowest charging current of IEC 61851-1 and SAE J1772.

| Supply | 6 A on one phase | 6 A on three phases |
|---|---|---|
| 230 V (Europe) | 1.38 kW | 4.14 kW (6 A x 230 V x 3) |
| 240 V (North America) | 1.44 kW | Not used |
| 120 V of a 208Y/120 V panel | 0.72 kW | 2.16 kW (6 A x 120 V x 3) |

A DC car gets 0 W or at least the station's **Min Power (kW)**. Min Power applies to DC EVSEs only (see [Min Power](https://www.evtivity.com/docs/csms/load-management-stations#set-the-priority-and-the-minimum-power)). A DC car on a station without Min Power has no floor: it takes a smaller share instead of a pause.

## Sharing

The site strategy shares the free power among the sessions that charge:

- **Equal Share** gives each station with an active session the same share, up to what the station, its EVSEs and the tariff allow. What a capped session leaves goes to the others.
- **Priority Based** gives every session its floor first, then serves stations by **Priority**, highest first. On one circuit, sessions at stations of the same priority are then served by the **Load Management Priority** of their tariffs. See [Tariff Load Priority](https://www.evtivity.com/docs/csms/load-management-tariffs#tariff-load-priority).
- **Departure Aware** follows the depot plan. See [Route Aware Charging](https://www.evtivity.com/docs/csms/route-aware-charging).

A paused session and an idle charging point take no share.

## Idle Charging Points

An idle EVSE or an idle station gets 0 A (0 W), on every limit method. No current is held for an empty connector. When a car plugs in and the session starts, load management recalculates within seconds and sends the car its share.

> **Note:**
>
> Some OCPP 1.6 firmware keeps a running session at the default limit it started with and ignores later changes. On a station limited with EVSE Default Limits, such a car stays at 0 A for its whole session. Nothing is overloaded, but the car does not charge. Check that the station follows a changed limit before you use EVSE Default Limits. See [Limit Methods](https://www.evtivity.com/docs/csms/load-management-limit-methods).

## One Limit for Each Session

Each limit is the sum of the shares of the sessions it carries. A paused or idle session's share is 0. A load-managed station takes one `TxProfile` per session, the one load management sends. The CSMS refuses every other `TxProfile` to such a station with `CHARGING_PROFILE_LOAD_MANAGED`. See [Interaction with Smart Charging](https://www.evtivity.com/docs/csms/load-management-profiles).

## Next Steps

- [Pausing and Resuming Cars](https://www.evtivity.com/docs/csms/load-management-pausing): Which car load management pauses when the power does not reach every car, and when it resumes.
- [When a Station Does Not Confirm Its Limit](https://www.evtivity.com/docs/csms/load-management-unconfirmed): How load management counts a station whose limit is late, refused or not followed, and when it alerts you.
- [Capacity and Continuous Load](https://www.evtivity.com/docs/csms/load-management-capacity): Which share of a breaker or fuse rating load management uses, by country, and when to change it.
