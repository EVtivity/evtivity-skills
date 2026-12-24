Generated from https://www.evtivity.com/docs/csms/load-management-tariffs. Do not edit.

# Tariffs and Load Management

How the max current and the priority of a tariff change the power a car gets.

A tariff can limit the current of a car, and it can rank the car against other cars on the same circuit.

## Tariff Current Limits

A tariff can carry a **Max Current (A)** per phase (6 to 500 A, AC only). See [Pricing](https://www.evtivity.com/docs/csms/pricing). At a site with load management on, every AC session on that tariff is held to that current per phase. The limit is taken when the session or its tariff segment starts, so editing the tariff does not change a running session. When split billing moves a session to another tariff, the new tariff's limit applies.

A tariff with a current limit lists the sites where load management is off, because the limit does not apply there.

The **Load Management** card of such a site shows **Tariff Current Limits Not Enforced** with the tariffs whose limit does not apply there. It also names the stations whose AC sessions carry a tariff current limit that load management does not apply.

## Tariff Load Priority

A tariff can carry a **Load Management Priority** (1 to 10, default 5). See [Pricing](https://www.evtivity.com/docs/csms/pricing-availability#load-management-priority). It ranks sessions under the **Priority Based** strategy only:

- Across the stations of one circuit, sessions rank by the station **Priority** first, then by the tariff priority. A higher rank gets power first, up to what its station, EVSE and tariff allow. Lower-ranked sessions drop toward their 6 A floor first.
- Lowered limits at a panel or transformer stay proportional above the floors. Tariff priority ranks sessions within one circuit only.
- A station whose charging sessions have different tariff priorities is balanced per EVSE, so each car gets the share of its rank. On EVSE Default Limits the station keeps its EVSE defaults, filled rank by rank.
- When the floors do not fit, the lowest rank pauses first. See [When Cars Do Not Fit: Pausing](https://www.evtivity.com/docs/csms/load-management-pausing#when-cars-do-not-fit-pausing).

Under **Equal Share** and **Departure Aware** the tariff priority changes nothing. A session without a tariff, and a roaming session, counts at 5. The priority is taken when the session or its tariff segment starts, so editing the tariff does not change a running session. When a time-of-day tariff starts a new segment, the next cycle uses the priority of the new tariff.

For example, two stations of priority 5 share a 32 A circuit. A car on a tariff of priority 8 charges on one, a car on a tariff of priority 5 on the other, and each could take 32 A. The priority 8 car gets 26 A and the priority 5 car keeps its 6 A floor. With both tariffs at priority 5, each car gets 16 A.

## Next Steps

- [Pricing](https://www.evtivity.com/docs/csms/pricing): Configure tariffs with time-of-day restrictions, split billing, holidays, and multi-level assignment.
- [Station Priority, Minimum Power and Balancing](https://www.evtivity.com/docs/csms/load-management-stations): Set which stations keep their power longest, the least power of a DC session, and how a station shares its limit.
- [Pausing and Resuming Cars](https://www.evtivity.com/docs/csms/load-management-pausing): Which car load management pauses when the power does not reach every car, and when it resumes.
